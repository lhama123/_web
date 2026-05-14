import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import { smoothScrollTo } from '@/utils/scroll';

export default function Footer() {
  const { t } = useTranslation();
  const { ref: footerRef, inView: footerIn } = useInView<HTMLElement>({ threshold: 0.05 });

  const productLinks = [
    'footer_freezers', 'footer_beverage', 'footer_icecream',
    'footer_beer', 'footer_beermaxx', 'footer_custom',
  ];

  const companyLinks = [
    'footer_about', 'footer_manufacturing', 'footer_sustainability',
    'footer_careers', 'footer_press', 'footer_contact',
  ];

  return (
    <footer
      ref={footerRef}
      className="bg-[#1A1A1A] text-white"
      style={{
        opacity: footerIn ? 1 : 0,
        transform: footerIn ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/520b5874-ffc2-4d03-9a3d-9b4011ed6820_logo-metalfrio_white.png?v=3f9f4cf5ff7d20ad6589bfac6bf80414"
              alt="MetalFrio"
              className="h-10 w-auto object-contain mb-5"
            />
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {t('footer_description')}
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: 'ri-facebook-fill', href: 'https://www.facebook.com/metalfrio' },
                { icon: 'ri-youtube-line', href: 'https://www.youtube.com/metalfrio' },
                { icon: 'ri-instagram-line', href: 'https://www.instagram.com/metalfrio' },
                { icon: 'ri-linkedin-fill', href: 'https://www.linkedin.com/company/metalfrio' },
              ].map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  rel="nofollow noopener noreferrer"
                  target="_blank"
                  className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition-all duration-200 cursor-pointer"
                >
                  <i className={`${s.icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white">{t('footer_products_title')}</h4>
            <ul className="space-y-3">
              {productLinks.map((key) => (
                <li key={key}>
                  <a
                    href="#portfolio"
                    onClick={(e) => { e.preventDefault(); smoothScrollTo('#portfolio'); }}
                    className="text-white/50 text-sm hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white">{t('footer_company_title')}</h4>
            <ul className="space-y-3">
              {companyLinks.map((key) => (
                <li key={key}>
                  <a href="#" rel="nofollow" className="text-white/50 text-sm hover:text-white transition-colors duration-200 cursor-pointer">
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white">Endereços &amp; Contato</h4>

            {/* Matriz */}
            <div className="mb-5">
              <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mb-1">Matriz e Escritório Comercial</p>
              <p className="text-white/60 text-xs leading-relaxed">
                Av. Abrahão Gonçalves Braga, 412<br />
                Vila Liviero · 04186-220<br />
                São Paulo, SP · Brasil
              </p>
            </div>

            {/* Fábrica */}
            <div className="mb-5">
              <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mb-1">Fábrica — Brasil</p>
              <p className="text-white/60 text-xs leading-relaxed">
                Av. Youssef Ahmad el Jarouche, s/n°<br />
                Distrito Industrial 2 · 79613-001<br />
                Três Lagoas, MS · Brasil
              </p>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <div className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full flex-shrink-0">
                <i className="ri-phone-line text-white/60 text-sm"></i>
              </div>
              <div>
                <p className="text-white/30 text-[10px] tracking-[0.15em] uppercase mb-0.5">Atendimento Telefônico</p>
                <p className="text-white text-sm font-semibold tracking-wide">0800 702 0052</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            {t('footer_copyright')}
          </p>
          <div className="flex items-center gap-6">
            {(['footer_privacy', 'footer_terms', 'footer_cookies'] as const).map((key) => (
              <a key={key} href="#" rel="nofollow" className="text-white/30 text-xs hover:text-white/60 transition-colors duration-200 cursor-pointer whitespace-nowrap">
                {t(key)}
              </a>
            ))}
          </div>
        </div>
      </div>


    </footer>
  );
}