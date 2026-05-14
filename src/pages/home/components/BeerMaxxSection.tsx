import { useTranslation } from 'react-i18next';
import { useParallax } from '@/hooks/useParallax';
import { useInView } from '@/hooks/useInView';
import { smoothScrollTo } from '@/utils/scroll';

export default function BeerMaxxSection() {
  const { t } = useTranslation();
  const imgRef = useParallax<HTMLImageElement>({ speed: 0.18, direction: 'up' });
  const { ref: contentRef, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  const stagger = (i: number) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(32px)',
    transition: `opacity 0.7s ease ${i * 100}ms, transform 0.7s ease ${i * 100}ms`,
  });

  const features = [
    { icon: 'ri-temp-cold-line', labelKey: 'beermaxx_feat_rapid', descKey: 'beermaxx_feat_rapid_desc' },
    { icon: 'ri-eye-line', labelKey: 'beermaxx_feat_panoramic', descKey: 'beermaxx_feat_panoramic_desc' },
    { icon: 'ri-paint-brush-line', labelKey: 'beermaxx_feat_branding', descKey: 'beermaxx_feat_branding_desc' },
    { icon: 'ri-leaf-line', labelKey: 'beermaxx_feat_eco', descKey: 'beermaxx_feat_eco_desc' },
  ];

  const specs = [
    { value: '400L', labelKey: 'beermaxx_spec_capacity' },
    { value: '2°C', labelKey: 'beermaxx_spec_temp' },
    { value: 'A+', labelKey: 'beermaxx_spec_energy' },
  ];

  return (
    <section id="beermaxx" className="w-full min-h-screen flex flex-col lg:flex-row">
      {/* Left — Product Visual */}
      <div className="relative w-full lg:w-1/2 min-h-[500px] lg:min-h-screen overflow-hidden">
        <img
          ref={imgRef}
          src="https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/b498831b-6a06-4492-8838-1dca779429e7_beer-maxx.jpg?v=41d0dbdf467f48a96d2403075db8279e"
          alt="BeerMaxx Commercial Beer Cooler"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top will-change-transform scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        {/* Cold smoke effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="smoke-wisp" style={{ left: '10%', bottom: '18%', width: '180px', height: '180px', animationDuration: '9s', animationDelay: '0s' }} />
          <div className="smoke-wisp" style={{ left: '30%', bottom: '12%', width: '220px', height: '220px', animationDuration: '12s', animationDelay: '2.5s' }} />
          <div className="smoke-wisp" style={{ left: '55%', bottom: '20%', width: '160px', height: '160px', animationDuration: '10s', animationDelay: '5s' }} />
          <div className="smoke-wisp" style={{ left: '70%', bottom: '10%', width: '200px', height: '200px', animationDuration: '14s', animationDelay: '1s' }} />
          <div className="smoke-wisp" style={{ left: '42%', bottom: '8%', width: '240px', height: '240px', animationDuration: '11s', animationDelay: '3.5s' }} />
        </div>

        {/* Label top-left */}
        <div className="absolute top-8 left-8">
          <span className="text-white/50 text-xs tracking-[0.3em] uppercase">{t('beermaxx_featured')}</span>
        </div>

        {/* Bottom text overlay */}
        <div className="absolute bottom-10 left-8 right-8">
          <div className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">{t('beermaxx_exclusive')}</div>
          <h2 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tight">
            BEER<br />MAXX
          </h2>
        </div>
      </div>

      {/* Right — Content */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center px-8 md:px-16 py-20">
        <div ref={contentRef} className="max-w-lg w-full">
          {/* Tag */}
          <div style={stagger(0)} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-amber-500"></div>
            <span className="text-amber-600 text-xs tracking-[0.3em] uppercase font-semibold">{t('beermaxx_tag')}</span>
          </div>

          {/* Title */}
          <h3 style={stagger(1)} className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight mb-6">
            {t('beermaxx_title_1')}<br />{t('beermaxx_title_2')}<br />{t('beermaxx_title_3')}
          </h3>

          {/* Description */}
          <p style={stagger(2)} className="text-neutral-500 text-base leading-relaxed mb-8">
            {t('beermaxx_description')}
          </p>

          {/* Features */}
          <div style={stagger(3)} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {features.map((feat) => (
              <div key={feat.labelKey} className="flex items-start gap-3 p-4 bg-neutral-50 rounded-xl">
                <div className="w-8 h-8 flex items-center justify-center bg-amber-100 rounded-lg flex-shrink-0">
                  <i className={`${feat.icon} text-amber-600 text-sm`}></i>
                </div>
                <div>
                  <div className="text-xs font-semibold text-neutral-800">{t(feat.labelKey)}</div>
                  <div className="text-xs text-neutral-500 mt-0.5">{t(feat.descKey)}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Specs */}
          <div style={stagger(4)} className="border-t border-neutral-100 pt-8 mb-10">
            <div className="grid grid-cols-3 gap-4">
              {specs.map((spec) => (
                <div key={spec.labelKey} className="text-center">
                  <div className="text-2xl font-bold text-neutral-900">{spec.value}</div>
                  <div className="text-xs text-neutral-400 mt-1">{t(spec.labelKey)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={stagger(5)} className="flex flex-col sm:flex-row gap-3">

            <a
              href="#portfolio"
              onClick={(e) => { e.preventDefault(); smoothScrollTo('#portfolio'); }}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-neutral-200 text-neutral-700 rounded-full text-sm font-medium hover:bg-neutral-50 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              {t('beermaxx_cta_models')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}