import { useEffect, useState, useCallback } from 'react';
import { RouteContext, useRoute } from './routeContext.js';
import { matchRoute, getRouteMeta } from '../data/seo.js';

function setMetaTag(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function syncHead(route) {
  const meta = getRouteMeta(route);
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', meta.canonical);
  setMetaTag('property', 'og:type', meta.ogType);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);

  let canon = document.head.querySelector('link[rel="canonical"]');
  if (!canon) {
    canon = document.createElement('link');
    canon.setAttribute('rel', 'canonical');
    document.head.appendChild(canon);
  }
  canon.setAttribute('href', meta.canonical);

  let ld = document.head.querySelector('script[type="application/ld+json"]');
  if (meta.jsonLd) {
    if (!ld) {
      ld = document.createElement('script');
      ld.setAttribute('type', 'application/ld+json');
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(meta.jsonLd);
  } else if (ld) {
    ld.remove();
  }
}

export function RouteProvider({ children }) {
  const [locationPath, setLocationPath] = useState(() => window.location.pathname || '/');
  const route = matchRoute(locationPath);

  useEffect(() => {
    const onPopState = () => {
      setLocationPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    syncHead(matchRoute(locationPath));
  }, [locationPath]);

  const navigate = useCallback((to) => {
    if (!to) return;
    if (/^(https?:|mailto:|tel:)/.test(to)) {
      window.location.href = to;
      return;
    }

    const [pathPart, hashPart] = to.split('#');
    const targetPath = pathPart || '/';
    const currentPath = window.location.pathname || '/';

    if (targetPath !== currentPath) {
      window.history.pushState({}, '', hashPart ? `${targetPath}#${hashPart}` : targetPath);
      setLocationPath(targetPath);
    } else if (hashPart) {
      window.history.replaceState({}, '', `${targetPath}#${hashPart}`);
    }

    if (hashPart) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hashPart);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouteContext.Provider value={{ route, navigate, pathname: locationPath }}>
      {children}
    </RouteContext.Provider>
  );
}

export function AppLink({ to, onClick, children, ...props }) {
  const ctx = useRoute();
  const isExternal = !to || /^(https?:|mailto:|tel:)/.test(to);

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || isExternal) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    ctx.navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
