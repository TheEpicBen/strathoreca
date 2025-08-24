import { useLanguage } from './LanguageProvider';
import { Button } from '@/components/ui/button';
import { Star, Users, TrendingUp } from 'lucide-react';

export default function About() {
  const { t } = useLanguage();

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=700"
              alt="Expert consultant Strathoreca"
              className="rounded-2xl shadow-xl w-full"
              data-testid="img-expert-consultant"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-navy mb-6" data-testid="text-about-title">
              {t.about.title}
            </h2>
            <p className="text-lg text-brand-gray mb-6 leading-relaxed" data-testid="text-about-description">
              {t.about.description}
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start" data-testid="feature-excellence">
                <Star className="text-brand-gold mr-4 mt-1 h-5 w-5" />
                <div>
                  <h4 className="font-semibold text-brand-navy" data-testid="text-excellence-title">
                    {t.about.excellence.title}
                  </h4>
                  <p className="text-brand-gray" data-testid="text-excellence-description">
                    {t.about.excellence.description}
                  </p>
                </div>
              </div>
              <div className="flex items-start" data-testid="feature-team">
                <Users className="text-brand-gold mr-4 mt-1 h-5 w-5" />
                <div>
                  <h4 className="font-semibold text-brand-navy" data-testid="text-team-title">
                    {t.about.team.title}
                  </h4>
                  <p className="text-brand-gray" data-testid="text-team-description">
                    {t.about.team.description}
                  </p>
                </div>
              </div>
              <div className="flex items-start" data-testid="feature-results">
                <TrendingUp className="text-brand-gold mr-4 mt-1 h-5 w-5" />
                <div>
                  <h4 className="font-semibold text-brand-navy" data-testid="text-results-title">
                    {t.about.results.title}
                  </h4>
                  <p className="text-brand-gray" data-testid="text-results-description">
                    {t.about.results.description}
                  </p>
                </div>
              </div>
            </div>
            <Button
              onClick={scrollToContact}
              className="bg-brand-navy text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all"
              data-testid="button-meet-us"
            >
              {t.about.cta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
