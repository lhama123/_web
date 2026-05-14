import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import { useParallax } from '@/hooks/useParallax';
import { solutions } from '@/mocks/products';
import { smoothScrollTo } from '@/utils/scroll';

const blockImages = [
  'https://readdy.ai/api/search-image?query=modern%20supermarket%20interior%20with%20bright%20refrigerated%20aisles%20and%20shoppers%20browsing%20frozen%20food%20section%20clean%20retail%20environment%20wide%20angle%20architectural%20photography%20premium%20grocery%20store%20dramatic%20overhead%20lighting&width=800&height=600&seq=601&orientation=landscape',
  'https://readdy.ai/api/search-image?query=busy%20restaurant%20kitchen%20with%20chefs%20working%20around%20commercial%20refrigeration%20equipment%20stainless%20steel%20surfaces%20dramatic%20warm%20lighting%20professional%20food%20service%20environment%20wide%20angle%20photography&width=800&height=600&seq=602&orientation=landscape',
  'https://readdy.ai/api/search-image?query=large%20cold%20storage%20distribution%20warehouse%20with%20rows%20of%20industrial%20refrigeration%20units%20forklift%20workers%20dramatic%20overhead%20lighting%20wide%20angle%20industrial%20photography%20logistics%20center&width=800&height=600&seq=603&orientation=landscape',
  'https://readdy.ai/api/search-image?query=premium%20beverage%20brand%20point%20of%20sale%20display%20with%20illuminated%20glass%20door%20coolers%20filled%20with%20branded%20drinks%20modern%20retail%20environment%20dramatic%20lighting%20wide%20angle%20photography&width=800&height=600&seq=604&orientation=landscape',
  'https://readdy.ai/api/search-image?query=colorful%20ice%20cream%20parlor%20gelato%20shop%20interior%20with%20display%20cases%20and%20customers%20warm%20pastel%20lighting%20modern%20minimalist%20design%20premium%20dessert%20shop%20wide%20angle%20photography&width=800&height=600&seq=605&orientation=landscape',
  'https://readdy.ai/api/search-image?query=corporate%20B2B%20meeting%20room%20with%20engineers%20reviewing%20industrial%20refrigeration%20blueprints%20and%20technical%20drawings%20modern%20office%20environment%20professional%20photography%20dramatic%20lighting&width=800&height=600&seq=606&orientation=landscape',
];

function SolutionCard({ sol, idx }: { sol: typeof solutions[0]; idx: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const { t } = useTranslation();
  return (
    <div
      ref={ref}
      key={sol.title}
      className="group relative overflow-hidden bg-neutral-950 cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.65s ease ${(idx % 3) * 120}ms, transform 0.65s ease ${(idx % 3) * 120}ms`,
      }}
    >
      {/* Ambient image */}
      <div className="relative w-full h-56 overflow-hidden">
        <img
          src={blockImages[idx]}
          alt={sol.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="px-7 pb-8 pt-2">
        <div className="flex items-end gap-2 mb-4">
          <span className="text-4xl font-black text-white leading-none">{sol.stat}</span>
          <span className="text-white/30 text-xs mb-1 leading-tight">{t(sol.statLabelKey)}</span>
        </div>
        <div className="w-8 h-px bg-white/20 mb-4 transition-all duration-300 group-hover:w-16 group-hover:bg-white/50"></div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-white font-semibold text-base leading-snug">{t(sol.titleKey)}</h3>
          <div className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-lg flex-shrink-0 group-hover:bg-white/20 transition-all duration-200">
            <i className={`${sol.icon} text-white/70 text-sm`}></i>
          </div>
        </div>
        <p className="text-white/40 text-xs leading-relaxed">{t(sol.descKey)}</p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/0 group-hover:bg-[#00b5cc] transition-all duration-300"></div>
    </div>
  );
}

export default function SolutionsSection() {
  const { t } = useTranslation();
  const { ref: headerRef, inView: headerIn } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const bannerBgRef = useParallax<HTMLImageElement>({ speed: 0.2, direction: 'up' });
  const { ref: bannerContentRef, inView: bannerIn } = useInView<HTMLDivElement>({ threshold: 0.15 });

  const bannerStagger = (i: number) => ({
    opacity: bannerIn ? 1 : 0,
    transform: bannerIn ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 0.7s ease ${i * 120}ms, transform 0.7s ease ${i * 120}ms`,
  });

  return (
    <section id="solutions" className="bg-neutral-950">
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
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-white/20"></span>
              <span className="text-white/40 text-xs tracking-[0.3em] uppercase">{t('solutions_label')}</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              {t('solutions_title_1')}&nbsp;<span className="text-white/40">{t('solutions_title_2')}</span>
            </h2>
          </div>
          <p className="text-white/40 text-sm max-w-xs leading-relaxed md:text-right">
            {t('solutions_subtitle')}
          </p>
        </div>
      </div>

      {/* Block Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {solutions.map((sol, idx) => (
            <SolutionCard key={sol.title} sol={sol} idx={idx} />
          ))}
        </div>
      </div>

      {/* Full-Width Banner */}
      <div className="relative w-full mt-px overflow-hidden" style={{ minHeight: '600px' }}>
        <img
          ref={bannerBgRef}
          src="https://readdy.ai/api/search-image?query=aerial%20view%20of%20large%20modern%20industrial%20manufacturing%20plant%20in%20Brazil%20with%20production%20lines%20and%20assembly%20workers%20dramatic%20wide%20angle%20photography%20cinematic%20lighting%20factory%20floor%20scale%20and%20precision%20industrial%20photography&width=1920&height=700&seq=700&orientation=landscape"
          alt="MetalFrio Manufacturing Plant"
          className="w-full h-full object-cover object-center will-change-transform scale-110"
          style={{ minHeight: '600px' }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-black/50 to-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div ref={bannerContentRef} className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 w-full">
            <div className="max-w-2xl ml-auto text-right">
              <div style={bannerStagger(0)} className="flex items-center justify-end gap-3 mb-6">
                <span className="text-white/50 text-xs tracking-[0.3em] uppercase">{t('solutions_banner_tag')}</span>
                <span className="w-6 h-px bg-white/40"></span>
              </div>
              <h3 style={bannerStagger(1)} className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
                {t('solutions_banner_title_1')}<br />{t('solutions_banner_title_2')}<br />{t('solutions_banner_title_3')}
              </h3>
              <p style={bannerStagger(2)} className="text-white/60 text-base max-w-md leading-relaxed mb-10 ml-auto">
                {t('solutions_banner_description')}
              </p>

              {/* Stats row */}
              <div style={bannerStagger(3)} className="flex flex-wrap justify-end gap-10 mb-10">
                {[
                  { value: '1M+', labelKey: 'solutions_stat_units' },
                  { value: '50+', labelKey: 'solutions_stat_countries' },
                  { value: '3', labelKey: 'solutions_stat_plants' },
                  { value: 'ISO 9001', labelKey: 'solutions_stat_iso' },
                ].map((s) => (
                  <div key={s.labelKey}>
                    <div className="text-2xl font-bold text-white">{s.value}</div>
                    <div className="text-white/40 text-xs mt-1">{t(s.labelKey)}</div>
                  </div>
                ))}
              </div>

              <div style={bannerStagger(4)} className="flex flex-col sm:flex-row justify-end gap-3">
                <a
                  href="#ecommerce"
                  onClick={(e) => { e.preventDefault(); smoothScrollTo('#ecommerce'); }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-neutral-900 rounded-full text-sm font-semibold hover:bg-white/90 transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  {t('solutions_cta_partner')}
                  <i className="ri-arrow-right-line"></i>
                </a>
                <a
                  href="#portfolio"
                  onClick={(e) => { e.preventDefault(); smoothScrollTo('#portfolio'); }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/30 text-white rounded-full text-sm font-medium hover:bg-white/10 transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  {t('solutions_cta_products')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}