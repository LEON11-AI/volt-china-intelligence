import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC<{ forceDark?: boolean }> = ({ forceDark = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'YouTube', href: 'https://www.youtube.com/@VOLTCHINA' },
    { name: 'EV Checker', href: '/checker' },
    { name: 'Free Brief', href: '/#brief' },
    { name: 'Sponsorships', href: '/media' },
    { name: 'Intelligence', href: '/intelligence' },
    { name: 'Robotics Access', href: '/robotics' },
    { name: 'About', href: '/#about' },
  ];

  const getHashFromHref = (href: string) => {
    const index = href.indexOf('#');
    return index >= 0 ? href.slice(index) : null;
  };
  const handleScrollTo = (href: string) => {
    if (!href.startsWith('#')) return false;
    const el = document.querySelector(href) as HTMLElement | null;
    if (!el) {
      window.location.href = `/${href}`;
      return false;
    }
    const header = document.querySelector('nav') as HTMLElement | null;
    const offset = header ? header.getBoundingClientRect().height : 80;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
    return true;
  };

  const navTone = scrolled || forceDark
    ? 'border-white/10 bg-slate-950/70 backdrop-blur-xl shadow-lg shadow-black/20'
    : 'border-white/10 bg-slate-950/35 backdrop-blur-lg';

  return (
    <nav className={`fixed w-full z-50 border-b border-white/5 py-4 transition-colors duration-200 ${navTone}`}>
      <div className="mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex shrink-0 items-center">
            <Link to="/" className="flex items-center gap-2 whitespace-nowrap group">
              <img src="/VC.png" alt="Volt China Logo" className="h-11 w-11 shrink-0 rounded-xl object-cover sm:h-14 sm:w-14" />
              <span className="text-base font-bold tracking-tight text-white sm:text-xl">
                VOLT CHINA <span className="hidden font-light text-slate-400 2xl:inline">| EV &amp; Physical AI</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { const hash = getHashFromHref(link.href); if (hash) { e.preventDefault(); handleScrollTo(hash); } }}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-volt focus-visible:outline-none focus-visible:text-volt"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://voltchina.substack.com/subscribe" 
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap shrink-0 px-4 py-2.5 xl:px-5 bg-volt hover:bg-volt-hover text-white text-sm font-semibold rounded transition-all shadow-lg shadow-volt/20 hover:shadow-volt/40"
            >
              Subscribe Free
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 transition-colors hover:text-volt"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 z-50 w-full border-b border-white/10 bg-slate-950/75 shadow-2xl shadow-black/30 backdrop-blur-xl animate-fade-in-up">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <div className="flex items-center mb-4 pb-4 border-b border-slate-800">
              <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileMenuOpen(false)}>
                <img src="/VC.png" alt="Volt China Logo" className="w-12 h-12 rounded-xl object-cover" />
                <span className="text-xl font-bold tracking-tight text-white">
                  VOLT CHINA <span className="font-light text-slate-400">| EV &amp; Physical AI</span>
                </span>
              </Link>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block rounded-md px-3 py-3 text-base font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-volt"
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={(e) => { const hash = getHashFromHref(link.href); if (hash) { e.preventDefault(); handleScrollTo(hash); } setMobileMenuOpen(false); }}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <a 
                href="https://voltchina.substack.com/subscribe"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-5 py-3 bg-volt hover:bg-volt-hover text-white text-base font-semibold rounded"
                onClick={() => setMobileMenuOpen(false)}
              >
                Subscribe Free
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
