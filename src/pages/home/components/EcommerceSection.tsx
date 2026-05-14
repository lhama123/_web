import { useTranslation } from 'react-i18next';
import { useParallax } from '@/hooks/useParallax';
import { useInView } from '@/hooks/useInView';
import { smoothScrollTo } from '@/utils/scroll';

export default function EcommerceSection() {
  const { t } = useTranslation();
  const bgRef = useParallax<HTMLImageElement>({ speed: 0.2, direction: 'up' });
  const { ref: leftRef, inView: leftIn } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const leftStagger = (i: number) => ({
    opacity: leftIn ? 1 : 0,
    transform: leftIn ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 0.7s ease ${i * 110}ms, transform 0.7s ease ${i * 110}ms`,
  });

  const badges = [
    { icon: 'ri-shield-check-line', labelKey: 'ecommerce_badge_iso' },
    { icon: 'ri-truck-line', labelKey: 'ecommerce_badge_delivery' },
    { icon: 'ri-customer-service-2-line', labelKey: 'ecommerce_badge_support' },
    { icon: 'ri-percent-line', labelKey: 'ecommerce_badge_discount' },
  ];

  return (
    <section id="ecommerce" className="relative w-full overflow-hidden" style={{ minHeight: '600px' }}>
      {/* Full-bleed background with parallax */}
      <img
        ref={bgRef}
        src="https://readdy.ai/api/search-image?query=premium%20commercial%20refrigeration%20showroom%20with%20multiple%20illuminated%20glass%20door%20coolers%20and%20freezers%20displayed%20in%20a%20sleek%20dark%20industrial%20space%20dramatic%20moody%20lighting%20metallic%20reflections%20wide%20angle%20cinematic%20photography%20high%20end%20retail%20environment&width=1920&height=900&seq=800&orientation=landscape"
        alt="MetalFrio B2B Store"
        className="absolute inset-0 w-full h-full object-cover object-center will-change-transform scale-110"
      />

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 flex items-center" style={{ minHeight: '600px' }}>
        <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12 py-24">

          {/* Left — Main copy */}
          <div ref={leftRef} className="max-w-2xl">
            <div style={leftStagger(0)} className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-white/40"></span>
              <span className="text-white/50 text-xs tracking-[0.3em] uppercase">{t('ecommerce_label')}</span>
            </div>

            <h2 style={leftStagger(1)} className="text-5xl md:text-7xl font-black text-white leading-none tracking-tight mb-6">
              {t('ecommerce_title_1')}<br />
              {t('ecommerce_title_2')}<br />
              <span className="text-white/40">{t('ecommerce_title_3')}</span>
            </h2>

            <p style={leftStagger(2)} className="text-white/60 text-base md:text-lg max-w-lg leading-relaxed mb-10">
              {t('ecommerce_description')}
            </p>

            {/* Trust badges */}
            <div style={leftStagger(3)} className="flex flex-wrap gap-4 mb-10">
              {badges.map((badge) => (
                <div key={badge.labelKey} className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full">
                  <i className={`${badge.icon} text-white/70 text-sm`}></i>
                  <span className="text-white/70 text-xs font-medium whitespace-nowrap">{t(badge.labelKey)}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={leftStagger(4)} className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.metalfrio.com.br"
                rel="nofollow noopener noreferrer"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 bg-white text-neutral-900 rounded-full text-sm font-bold hover:bg-white/90 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                {t('ecommerce_cta_store')}
                <i className="ri-external-link-line"></i>
              </a>
              <a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); smoothScrollTo('#portfolio'); }}
                className="inline-flex items-center justify-center gap-2 px-9 py-4 border border-white/30 text-white rounded-full text-sm font-medium hover:bg-white/10 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                {t('ecommerce_cta_catalog')}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}