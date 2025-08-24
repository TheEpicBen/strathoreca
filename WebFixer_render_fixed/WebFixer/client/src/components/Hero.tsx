import { useLanguage } from './LanguageProvider';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const { t, language } = useLanguage();

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-brand-cream py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-brand-navy mb-6">
              {t.hero.title.split(' ').slice(0, 2).join(' ')}{' '}
              <span className="text-brand-gold">
                {t.hero.title.split(' ').slice(2).join(' ')}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-brand-gray mb-8 leading-relaxed" data-testid="hero-subtitle">
              {t.hero.subtitle}
            </p>
            <p className="text-lg md:text-xl text-brand-gray mb-8 leading-relaxed">
              <strong>{t.hero.description.split(',')[0]}</strong>
              {t.hero.description.substring(t.hero.description.indexOf(','))}
            </p>
            <p className="text-lg text-brand-gray mb-8" data-testid="hero-description">
              {t.hero.paragraph2}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={scrollToServices}
                className="bg-brand-navy text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all transform hover:scale-105"
                data-testid="button-discover-services"
              >
                {t.hero.ctaDiscover}
              </Button>
              <Button
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-brand-gold text-brand-gold px-8 py-3 rounded-lg font-medium hover:bg-brand-gold hover:text-white transition-all"
                data-testid="button-contact"
              >
                {t.hero.ctaContact}
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Professional mixologist at work"
              className="rounded-2xl shadow-2xl w-full"
              data-testid="img-hero-mixologist"
            />
            <div className="absolute -bottom-4 -left-4 bg-brand-gold text-white p-4 rounded-lg shadow-lg">
              <div className="text-2xl font-bold" data-testid="text-experience-years">10+</div>
              <div className="text-sm" data-testid="text-experience-label">
                {language === 'fr' ? 'Années d\'expérience' : 'Years of experience'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
