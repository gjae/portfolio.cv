import { Terminal, Menu, X, BookOpen } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Inicio', href: '#inicio', type: 'scroll' },
    { name: 'Sobre mí', href: '#sobre-mi', type: 'scroll' },
    { name: 'Habilidades', href: '#habilidades', type: 'scroll' },
    { name: 'Formación', href: '#formacion', type: 'scroll' },
    { name: 'Proyectos', href: '#proyectos', type: 'scroll' },
    { name: 'Blog', href: '/portfolio.cv/blog', type: 'route' },
    { name: 'Contacto', href: '#contacto', type: 'scroll' },
  ];

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('/blog');
      return;
    }

    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    const observerOptions = {
      root: mainContent,
      rootMargin: '0px',
      threshold: 0.5
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      if (link.type === 'scroll') {
        const element = document.getElementById(link.href.replace('#', ''));
        if (element) observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const avatarUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuDgTjdiSSOLoiw78iccSQ83fCx3hhXhbi33JRvdfWl7rF2rY3l46uYT2MEC2NyvPq_dexrLP5zXq2PgkPfDrk_gunH_rS_UoBYprcfSOw38xERp7ngKsO5WgcMTmSXbPBW77UH4bEWfke2AhI0ZQqEWgI8XSS76Z6DwIgL4TjjWJDdq9J5N6srHRswRqPZC3ftRmp2v2VzTB2JWiBwb9I1jjdoY9SDOv5Ef8GDlKzIC6kjxKmkY0Zok5JDfiRMBeV7S9_x4DLRrb5A";

  const handleNavClick = (e: React.MouseEvent, link: typeof navLinks[0]) => {
    setIsOpen(false);
    
    if (link.type === 'route') {
      return; // Let Link handle it
    }

    e.preventDefault();
    
    if (location.pathname !== '/') {
      navigate('/' + link.href);
      return;
    }

    const targetId = link.href.replace('#', '');
    const element = document.getElementById(targetId);
    const mainContent = document.getElementById('main-content');
    
    if (element && mainContent) {
      const targetPosition = element.offsetTop;
      const startPosition = mainContent.scrollTop;
      const distance = targetPosition - startPosition;
      const duration = 250; 
      let start: number | null = null;

      const animation = (currentTime: number) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = ease(timeElapsed, startPosition, distance, duration);
        mainContent.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
      };

      const ease = (t: number, b: number, c: number, d: number) => {
        t /= d / 2;
        if (t < 1) return (c / 2) * t * t + b;
        t--;
        return (-c / 2) * (t * (t - 2) - 1) + b;
      };

      requestAnimationFrame(animation);
    }
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-2 right-4 z-[60] p-3 bg-black text-white rounded-full shadow-lg border border-white/10"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar / Mobile Menu */}
      <aside className={`
        fixed left-0 top-0 h-screen bg-black text-white flex flex-col justify-between border-r border-white/10 z-50
        transition-all duration-300 ease-in-out
        ${isOpen ? 'w-full translate-x-0 flex items-center text-center' : 'w-[20%] -translate-x-full md:translate-x-0 hidden md:flex md:items-start md:text-left'}
      `}>
        <div className={`p-8 w-full flex flex-col ${isOpen ? 'items-center' : ''}`}>
          <Link to="/" className={`flex items-center gap-3 mb-10 ${isOpen ? 'justify-center' : ''}`}>
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Terminal size={20} />
            </div>
            <h2 className="text-white text-lg font-bold tracking-tight">Giovanny Avila</h2>
          </Link>

          {/* Avatar - Hidden on Desktop, Visible on Mobile */}
          <div className="mb-12 flex flex-col items-center md:hidden">
            <div
              className="size-24 rounded-full bg-cover bg-center ring-2 ring-primary/20 mb-4"
              style={{ backgroundImage: `url("${avatarUrl}")` }}
            />
            <div className="text-center">
              <p className="text-sm font-bold text-white">Giovanny Avila</p>
              <p className="text-xs text-slate-500">Diseñador & Dev</p>
            </div>
          </div>

          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              link.type === 'route' ? (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`text-base font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === link.href
                      ? 'text-white underline underline-offset-8 decoration-primary decoration-2'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.name === 'Blog' && <BookOpen size={16} className="text-primary" />}
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`text-base font-medium transition-all duration-300 ${
                    activeSection === link.href
                      ? 'text-white underline underline-offset-8 decoration-primary decoration-2'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              )
            ))}
          </nav>
        </div>

        <div className="w-full">
          <div className="py-4 bg-black border-t border-white/10">
            <p className="text-slate-500 text-[10px] text-center uppercase tracking-tighter">
              © {new Date().getFullYear()} Giovanny Avila
            </p>
          </div>
          <button className="bg-slate-800 text-white py-6 text-sm font-bold transition-all active:scale-[0.99] hover:bg-slate-700 w-full uppercase tracking-widest">
            Descargar CV
          </button>
        </div>
      </aside>

      {/* Overlay for mobile when menu is open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>
    </>
  );
}
