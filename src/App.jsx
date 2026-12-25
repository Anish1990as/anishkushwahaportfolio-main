import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from './components/Router';
import { useRoute } from './components/routeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import BlogPreview from './components/BlogPreview';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ServicePage from './pages/ServicePage';
import ProjectPage from './pages/ProjectPage';
import BlogIndexPage from './pages/BlogIndexPage';
import BlogPostPage from './pages/BlogPostPage';

function NotFoundView() {
  return (
    <div className="page-shell">
      <div className="container">
        <div className="page-hero">
          <span className="section-eyebrow">404 · Not Found</span>
          <h1 className="page-title">This page doesn&apos;t exist.</h1>
          <p className="page-lead">
            The link may have moved or been mistyped. Explore Anish Kushwaha&apos;s portfolio,
            services, case studies, or blog below.
          </p>
          <div className="page-hero-actions">
            <AppLink to="/" className="btn btn-primary">
              <span>Back to Home</span>
              <ArrowRight size={16} aria-hidden="true" />
            </AppLink>
            <AppLink to="/blog/" className="btn btn-secondary">
              Browse Blog
            </AppLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const { route } = useRoute();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateProgress();

    const handlePointerMove = (e) => {
      const card = e.target.closest?.('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  // Re-run reveal observer whenever route switches back to home
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('reveal-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
    );
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [route.path]);

  const renderMain = () => {
    switch (route.type) {
      case 'service':
        return <ServicePage service={route.data} />;
      case 'project':
        return <ProjectPage project={route.data} />;
      case 'blog-index':
        return <BlogIndexPage />;
      case 'blog-post':
        return <BlogPostPage post={route.data} />;
      case 'not-found':
        return <NotFoundView />;
      default:
        return (
          <>
            <Hero />
            <About />
            <Services />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <BlogPreview />
            <FAQ />
            <Contact />
          </>
        );
    }
  };

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-radial" />
        <div className="ambient-grid" />
      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Navbar />
      <main>{renderMain()}</main>
      <Footer />
    </>
  );
}

export default App;
