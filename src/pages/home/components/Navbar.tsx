import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/components/feature/LanguageSwitcher';
import { smoothScrollTo } from '@/utils/scroll';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const prevScrollY = useRef(0);
  const [navHidden, setNavHidden] = useState(false);
  const submenuTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const aboutSubmenu = [
    { labelKey: 'nav_sub_who', descKey: 'nav_sub_who_desc', icon: 'ri-building-2-line', href: '#showroom' },
    { labelKey: 'nav_sub_why', descKey: 'nav_sub_why_desc', icon: 'ri-award-line', href: '#showroom' },
    { labelKey: 'nav_sub_sustainability', descKey: 'nav_sub_sustainability_desc', icon: 'ri-leaf-line', href: '#showroom' },
  ];

  const navLinks = [
    { labelKey: 'nav_about', href: '#showroom', hasSubmenu: true },
    { labelKey: 'nav_services', href: '#solutions' },
    { labelKey: 'nav_store', href: '#ecommerce' },
    { labelKey: 'nav_investors', href: '#portfolio' },
    { labelKey: 'nav_assistance', href: '#beermaxx' },
    { labelKey: 'nav_work', href: '#showroom' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 120) {
        setNavHidden(y > prevScrollY.current + 8);
      } else {
        setNavHidden(false);
      }
      prevScrollY.current = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    setSubmenuOpen(false);
    smoothScrollTo(href);
  };

  const handleMouseEnterAbout = () => {
    if (submenuTimeout.current) clearTimeout(submenuTimeout.current);
    setSubmenuOpen(true);
  };

  const handleMouseLeaveAbout = () => {
    submenuTimeout.current = setTimeout(() => setSubmenuOpen(false), 120);
  };

  const handleMouseEnterSubmenu = () => {
    if (submenuTimeout.current) clearTimeout(submenuTimeout.current);
    setSubmenuOpen(true);
  };

  const handleMouseLeaveSubmenu = () => {
    submenuTimeout.current = setTimeout(() => setSubmenuOpen(false), 120);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      } ${visible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'} ${navHidden ? '-translate-y-full' : ''}`}
      style={{ transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.6s ease, background-color 0.5s ease' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#showroom"
          onClick={(e) => { e.preventDefault(); handleNav('#showroom'); }}
          className="flex items-center cursor-pointer"
        >
          {/* White logo — visible on transparent navbar */}
          <img
            src="https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/520b5874-ffc2-4d03-9a3d-9b4011ed6820_logo-metalfrio_white.png?v=3f9f4cf5ff7d20ad6589bfac6bf80414"
            alt="MetalFrio Logo"
            className="h-10 w-auto object-contain absolute transition-opacity duration-300"
            style={{ opacity: scrolled ? 0 : 1 }}
          />
          {/* Black logo — visible on white navbar */}
          <img
            src="https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/004d2e4f-57ef-4059-a486-a2c3620f6081_logo-metalfrio_black.png?v=2c672b0ff9f9ca5e38d828658a9fd788"
            alt="MetalFrio Logo"
            className="h-10 w-auto object-contain transition-opacity duration-300"
            style={{ opacity: scrolled ? 1 : 0 }}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) =>
            link.hasSubmenu ? (
              <div
                key={link.labelKey}
                className="relative flex items-center h-20"
                onMouseEnter={handleMouseEnterAbout}
                onMouseLeave={handleMouseLeaveAbout}
              >
                <button
                  className={`group/about flex items-center gap-1 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    scrolled ? 'text-neutral-700 hover:text-neutral-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {t(link.labelKey)}
                  <i className={`ri-arrow-down-s-line text-base transition-all duration-200 group-hover/about:text-[#00b5cc] ${submenuOpen ? 'rotate-180 text-[#00b5cc]' : ''}`}></i>
                </button>
                <span className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full transition-all duration-200 ${submenuOpen ? 'bg-[#00b5cc]' : 'bg-transparent'}`}></span>
              </div>
            ) : (
              <a
                key={link.labelKey}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-neutral-700 hover:text-neutral-900' : 'text-white/90 hover:text-white'
                }`}
              >
                {t(link.labelKey)}
              </a>
            )
          )}

          {/* Language Switcher */}
          <LanguageSwitcher scrolled={scrolled} />
        </nav>

        {/* Mobile Hamburger */}
        <button
          className={`md:hidden w-10 h-10 flex items-center justify-center cursor-pointer ${scrolled ? 'text-neutral-900' : 'text-white'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`text-xl ${menuOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
        </button>
      </div>

      {/* About Us Mega Submenu */}
      <div
        className={`absolute left-0 right-0 bg-white border-t border-neutral-100 overflow-hidden transition-all duration-300 ease-out ${
          submenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
        style={{ boxShadow: submenuOpen ? '0 8px 32px 0 rgba(0,0,0,0.08)' : 'none' }}
        onMouseEnter={handleMouseEnterSubmenu}
        onMouseLeave={handleMouseLeaveSubmenu}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex justify-center">
          <div className="flex items-start gap-2">
            {aboutSubmenu.map((item, idx) => (
              <a
                key={item.labelKey}
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleNav(item.href); }}
                className="group flex flex-col items-center gap-3 px-10 py-6 rounded-xl cursor-pointer transition-all duration-200 hover:bg-neutral-50 min-w-[180px]"
                style={{
                  opacity: submenuOpen ? 1 : 0,
                  transform: submenuOpen ? 'translateY(0)' : 'translateY(10px)',
                  transition: `opacity 0.3s ease ${idx * 60}ms, transform 0.3s ease ${idx * 60}ms, background-color 0.2s ease`,
                }}
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-neutral-100 group-hover:bg-[#00b5cc] transition-colors duration-200">
                  <i className={`${item.icon} text-xl text-[#00b5cc] group-hover:text-white transition-colors duration-200`}></i>
                </div>
                <span className="text-sm font-semibold text-neutral-900 group-hover:text-[#00b5cc] tracking-wide whitespace-nowrap transition-colors duration-200">
                  {t(item.labelKey)}
                </span>
                <span className="text-xs text-neutral-400 text-center leading-relaxed">
                  {t(item.descKey)}
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="h-px bg-neutral-100 w-full"></div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-100 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.labelKey}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900 cursor-pointer py-1"
            >
              {t(link.labelKey)}
            </a>
          ))}
          {/* Mobile About submenu items */}
          <div className="pl-4 border-l-2 border-neutral-100 flex flex-col gap-3 mt-1">
            {aboutSubmenu.map((item) => (
              <a
                key={item.labelKey}
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleNav(item.href); }}
                className="flex items-center gap-3 text-sm text-neutral-500 hover:text-neutral-800 cursor-pointer"
              >
                <div className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-100">
                  <i className={`${item.icon} text-xs text-neutral-500`}></i>
                </div>
                {t(item.labelKey)}
              </a>
            ))}
          </div>
          {/* Mobile Language Switcher */}
          <div className="pt-3 border-t border-neutral-100 flex items-center gap-4">
            <i className="ri-global-line text-neutral-400 text-sm"></i>
            {['pt', 'en', 'es'].map((code) => (
              <button
                key={code}
                onClick={() => { i18n.changeLanguage(code); setMenuOpen(false); }}
                className={`text-xs font-bold uppercase cursor-pointer transition-colors duration-150 ${
                  i18n.language === code ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}