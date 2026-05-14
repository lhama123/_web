import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { smoothScrollTo } from '@/utils/scroll';

export default function HeroSection() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const handleScroll = (href: string) => smoothScrollTo(href);

  const fadeUp = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
  });

  return (
    <section id="showroom" className="relative w-full h-screen min-h-[700px] overflow-hidden flex items-center justify-center bg-black">
      {/* Background Image — Ken Burns zoom effect */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/76beb5c4-ab36-40e9-95db-7c10c8881b38_mainbanner.jpg?v=cedb24d776fa52292314985bc129d419"
          alt="MetalFrio Showroom"
          className="w-full h-full object-cover object-center"
          style={{
            animation: 'kenburns 14s ease-out forwards',
          }}
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-6">
        {/* Label */}
        <div style={fadeUp(100)} className="flex items-center gap-2 mb-8">
          <span className="w-8 h-px bg-white/60"></span>
          <span className="text-white/70 text-xs tracking-[0.3em] uppercase font-light">{t('hero_label')}</span>
          <span className="w-8 h-px bg-white/60"></span>
        </div>

        {/* Main Title */}
        <h1 style={fadeUp(250)} className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-none tracking-tight mb-4">
          METALFRIO
        </h1>
        {/* Subtitle */}
        <p style={fadeUp(500)} className="max-w-xl text-white/70 text-base md:text-lg font-light leading-relaxed mb-12">
          {t('hero_description')}
        </p>

        {/* CTAs */}
        <div style={fadeUp(650)} className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            onClick={() => handleScroll('#portfolio')}
            className="px-8 py-4 bg-white text-neutral-900 rounded-full text-sm font-semibold tracking-wide hover:bg-white/90 transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            {t('hero_cta_portfolio')}
          </button>
        </div>
      </div>

      {/* Scroll Indicator — direct child of section for reliable bottom-center placement */}
      <div
        style={fadeUp(850)}
        className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2 animate-bounce z-10"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">{t('hero_scroll')}</span>
        <i className="ri-arrow-down-line text-white/40 text-lg"></i>
      </div>
    </section>
  );
}