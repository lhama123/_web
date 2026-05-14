import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'pt', label: 'PT', name: 'Português (BR)' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' },
];

interface LanguageSwitcherProps {
  scrolled: boolean;
}

export default function LanguageSwitcher({ scrolled }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = languages.find((l) => l.code === i18n.language) ?? languages[0];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSelect = (code: string) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative flex items-center">
      {/* Divider */}
      <span className={`w-px h-4 mr-5 ${scrolled ? 'bg-neutral-300' : 'bg-white/25'}`}></span>

      {/* Trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap ${
          scrolled ? 'text-neutral-700 hover:text-neutral-900' : 'text-white/90 hover:text-white'
        }`}
      >
        <div className="w-5 h-5 flex items-center justify-center">
          <i className="ri-global-line text-base"></i>
        </div>
        {current.label}
        <i className={`ri-arrow-down-s-line text-base transition-transform duration-200 ${open ? 'rotate-180' : ''}`}></i>
      </button>

      {/* Dropdown */}
      <div
        className={`absolute right-0 top-full mt-3 w-44 bg-white rounded-xl border border-neutral-100 overflow-hidden transition-all duration-200 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
        style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.10)' }}
      >
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleSelect(lang.code)}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-neutral-50 transition-colors duration-150 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-neutral-900 w-6 text-left">{lang.label}</span>
              <span className="text-xs text-neutral-500">{lang.name}</span>
            </div>
            {i18n.language === lang.code && (
              <i className="ri-check-line text-neutral-900 text-sm"></i>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}