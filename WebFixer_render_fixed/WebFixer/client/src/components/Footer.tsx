import { useLanguage } from './LanguageProvider';
import { Facebook, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-navy text-white py-12 border-t border-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-2xl font-playfair font-bold text-brand-gold mb-4" data-testid="footer-logo">
              Strathoreca
            </h3>
            <p className="text-gray-300 mb-6" data-testid="footer-description">
              {t.footer.description}
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <a href="#" className="text-brand-gold hover:text-white transition-colors" data-testid="link-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-gold hover:text-white transition-colors" data-testid="link-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-gold hover:text-white transition-colors" data-testid="link-instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-services-title">{t.footer.services}</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-brand-gold transition-colors text-left" data-testid="footer-link-standard">
                  {t.services.formulas.standard.name}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-brand-gold transition-colors text-left" data-testid="footer-link-premium">
                  {t.services.formulas.premium.name}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-brand-gold transition-colors text-left" data-testid="footer-link-extra">
                  {t.services.formulas.extra.name}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-brand-gold transition-colors text-left" data-testid="footer-link-custom">
                  {t.contact.form.formulaOptions.custom}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-company-title">{t.footer.company}</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-brand-gold transition-colors text-left" data-testid="footer-link-about">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('testimonials')} className="hover:text-brand-gold transition-colors text-left" data-testid="footer-link-testimonials">
                  {t.nav.testimonials}
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors" data-testid="footer-link-blog">
                  {t.footer.blog}
                </a>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-brand-gold transition-colors text-left" data-testid="footer-link-contact">
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-legal-title">{t.footer.legal}</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors" data-testid="footer-link-privacy">
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors" data-testid="footer-link-terms">
                  {t.footer.terms}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors" data-testid="footer-link-conditions">
                  {t.footer.conditions}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p data-testid="footer-copyright">
            &copy; 2024 Strathoreca. {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
