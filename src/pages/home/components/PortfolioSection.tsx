import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { portfolioSegments } from '@/mocks/products';
import { useInView } from '@/hooks/useInView';
import { useParallax } from '@/hooks/useParallax';

export default function PortfolioSection() {
  const { t } = useTranslation();
  const [activeSegment, setActiveSegment] = useState(portfolioSegments[0].id);
  const [animating, setAnimating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const current = portfolioSegments.find((s) => s.id === activeSegment) ?? portfolioSegments[0];

  const handleSegmentChange = (id: string) => {
    if (id === activeSegment || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveSegment(id);
      setAnimating(false);
    }, 300);
  };

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.style.opacity = animating ? '0' : '1';
      contentRef.current.style.transform = animating ? 'translateY(12px)' : 'translateY(0)';
    }
  }, [animating]);

  const { ref: headerRef, inView: headerIn } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const ambientImgRef = useParallax<HTMLImageElement>({ speed: 0.15, direction: 'up' });
  const tabsRef = useRef<HTMLDivElement>(null);
  const [tabsSticky, setTabsSticky] = useState(false);

  const handleStickyCheck = useCallback(() => {
    if (!tabsRef.current) return;
    const rect = tabsRef.current.getBoundingClientRect();
    // navbar height is 80px (h-20)
    setTabsSticky(rect.top <= 80);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleStickyCheck, { passive: true });
    handleStickyCheck();
    return () => window.removeEventListener('scroll', handleStickyCheck);
  }, [handleStickyCheck]);

  return (
    <section id="portfolio" className="bg-white">
      {/* Section Header */}
      <div
        ref={headerRef}
        className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-12"
        style={{
          opacity: headerIn ? 1 : 0,
          transform: headerIn ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-neutral-400 font-medium">{t('portfolio_label')}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mt-3 leading-tight">
              Segmentos
            </h2>
          </div>
          <p className="text-neutral-500 text-sm max-w-xs leading-relaxed">
            {t('portfolio_subtitle')}
          </p>
        </div>
      </div>

      {/* Segment Tabs */}
      <div ref={tabsRef} className="sticky top-20 z-40">
        <div
          className={`transition-all duration-300 ${
            tabsSticky
              ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200'
              : 'bg-white border-b border-neutral-200'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex items-end gap-0">
              {portfolioSegments.map((seg) => (
                <button
                  key={seg.id}
                  onClick={() => handleSegmentChange(seg.id)}
                  className={`relative flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap border-b-2 -mb-px ${
                    activeSegment === seg.id
                      ? 'border-[#00b5cc] text-neutral-900'
                      : 'border-transparent text-neutral-400 hover:text-neutral-700'
                  }`}
                >
                  <span className={`text-xs font-mono hidden md:inline transition-colors duration-200 ${
                    activeSegment === seg.id ? 'text-[#00b5cc]' : 'text-neutral-300'
                  }`}>{seg.index}</span>
                  {seg.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Showcase Panel */}
      <div
        ref={contentRef}
        className="transition-all duration-300 ease-out"
        style={{ opacity: 1, transform: 'translateY(0)' }}
      >
        {/* Ambient Full-Width Image */}
        <div className="relative w-full h-[55vh] min-h-[400px] overflow-hidden">
          <img
            ref={ambientImgRef}
            src={current.ambientImage}
            alt={`${current.label} ambient`}
            className="w-full h-full object-cover object-center will-change-transform scale-110"
            loading="lazy"
            decoding="async"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>

          {/* Segment info overlay — bottom left */}
          <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 md:px-10 pb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-3 mb-3 bg-[#00b5cc] px-4 py-1.5 rounded-sm">
                  <span className="text-white text-xs font-mono tracking-widest">{current.index}</span>
                  <span className="w-8 h-px bg-white/50"></span>
                  <span className="text-white text-xs tracking-[0.2em] uppercase font-medium">{current.label}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
                  {t(current.tagline)}
                </h3>
                <p className="text-white/60 text-sm max-w-lg leading-relaxed hidden md:block">
                  {t(current.description)}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Products Strip */}
        <div className="bg-[#F7F5F2]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {current.products.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} segmentLabel={current.label} />
              ))}
            </div>

            {/* Description on mobile */}
            <p className="md:hidden text-neutral-500 text-sm leading-relaxed mt-8">
              {t(current.description)}
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pt-8 border-t border-neutral-200">
              <div>
                <p className="text-neutral-900 text-sm font-medium">{t('portfolio_interested', { segment: current.label })}</p>
                <p className="text-neutral-400 text-xs mt-1">{t('portfolio_catalog_hint')}</p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-6 py-3 border border-neutral-300 text-neutral-700 rounded-full text-sm font-medium hover:bg-neutral-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                  <i className="ri-download-line"></i>
                  {t('portfolio_catalog_btn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    capacity: string;
    temp: string;
    image: string;
  };
  index: number;
  segmentLabel: string;
}

function ProductCard({ product, index, segmentLabel }: ProductCardProps) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group flex bg-white rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Image — tall portrait */}
      <div className="relative w-48 flex-shrink-0 bg-neutral-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        {/* Index badge */}
        <div className="absolute top-3 left-3 w-7 h-7 flex items-center justify-center bg-neutral-900/80 rounded-full">
          <span className="text-white text-[10px] font-mono">{String(index + 1).padStart(2, '0')}</span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col justify-between p-6 flex-1">
        <div>
          <span className="text-xs text-neutral-400 uppercase tracking-widest">{segmentLabel}</span>
          <h4 className="text-base font-bold text-neutral-900 mt-1 mb-3">{product.name}</h4>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 flex items-center justify-center bg-[#00b5cc] rounded-md flex-shrink-0">
                <i className="ri-database-2-line text-white text-xs"></i>
              </div>
              <span className="text-xs text-neutral-500">{t('portfolio_capacity')}: <strong className="text-neutral-800">{product.capacity}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 flex items-center justify-center bg-[#00b5cc] rounded-md flex-shrink-0">
                <i className="ri-temp-cold-line text-white text-xs"></i>
              </div>
              <span className="text-xs text-neutral-500">{t('portfolio_temp')}: <strong className="text-neutral-800">{product.temp}</strong></span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-neutral-100">
          <span className="text-xs text-neutral-400">{t('portfolio_view_specs')}</span>
          <div className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 ${hovered ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-500'}`}>
            <i className="ri-arrow-right-line text-xs"></i>
          </div>
        </div>
      </div>
    </div>
  );
}