import { useState } from 'react';
import { useLanguage } from './LanguageProvider';
import { Button } from '@/components/ui/button';
import { Globe, Menu, X } from 'lucide-react';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-playfair font-bold text-brand-navy" data-testid="logo">
              Strathoreca
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-brand-navy hover:text-brand-gold transition-colors font-medium"
                data-testid="nav-home"
              >
                {t.nav.home}
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-brand-navy hover:text-brand-gold transition-colors font-medium"
                data-testid="nav-services"
              >
                {t.nav.services}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-brand-navy hover:text-brand-gold transition-colors font-medium"
                data-testid="nav-about"
              >
                {t.nav.about}
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-brand-navy hover:text-brand-gold transition-colors font-medium"
                data-testid="nav-testimonials"
              >
                {t.nav.testimonials}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-brand-navy hover:text-brand-gold transition-colors font-medium"
                data-testid="nav-contact"
              >
                {t.nav.contact}
              </button>
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
                  className="text-brand-navy hover:text-brand-gold transition-colors font-medium flex items-center"
                  data-testid="language-toggle"
                >
                  <Globe className="mr-2 h-4 w-4" />
                  {language.toUpperCase()}
                </Button>
                {languageDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-24 bg-white rounded-md shadow-lg border">
                    <button
                      onClick={() => {
                        setLanguage('fr');
                        setLanguageDropdownOpen(false);
                      }}
                      className="block w-full px-4 py-2 text-sm text-brand-navy hover:bg-brand-cream text-left"
                      data-testid="lang-fr"
                    >
                      FR
                    </button>
                    <button
                      onClick={() => {
                        setLanguage('en');
                        setLanguageDropdownOpen(false);
                      }}
                      className="block w-full px-4 py-2 text-sm text-brand-navy hover:bg-brand-cream text-left"
                      data-testid="lang-en"
                    >
                      EN
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-navy hover:text-brand-gold"
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden" data-testid="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <button
                onClick={() => scrollToSection('home')}
                className="block px-3 py-2 text-brand-navy hover:text-brand-gold transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-home"
              >
                {t.nav.home}
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block px-3 py-2 text-brand-navy hover:text-brand-gold transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-services"
              >
                {t.nav.services}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block px-3 py-2 text-brand-navy hover:text-brand-gold transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-about"
              >
                {t.nav.about}
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="block px-3 py-2 text-brand-navy hover:text-brand-gold transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-testimonials"
              >
                {t.nav.testimonials}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block px-3 py-2 text-brand-navy hover:text-brand-gold transition-colors font-medium w-full text-left"
                data-testid="mobile-nav-contact"
              >
                {t.nav.contact}
              </button>
              <div className="px-3 py-2">
                <div className="flex space-x-2">
                  <Button
                    variant={language === 'fr' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLanguage('fr')}
                    className="text-xs"
                    data-testid="mobile-lang-fr"
                  >
                    FR
                  </Button>
                  <Button
                    variant={language === 'en' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLanguage('en')}
                    className="text-xs"
                    data-testid="mobile-lang-en"
                  >
                    EN
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
