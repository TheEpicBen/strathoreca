import { useLanguage } from './LanguageProvider';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface ServicesProps {
  onOpenBooking: (formula: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-navy mb-4" data-testid="text-services-title">
            {t.services.title}
          </h2>
          <p className="text-lg text-brand-gray max-w-2xl mx-auto" data-testid="text-services-subtitle">
            <em>{t.services.subtitle.split('...')[0]}...</em>
            {t.services.subtitle.split('...').slice(1).join('...')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Formule Standard */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2" data-testid="card-formula-standard">
            <div className="text-center">
              <h3 className="text-2xl font-playfair font-bold text-brand-navy mb-4" data-testid="text-standard-title">
                {t.services.formulas.standard.name}
              </h3>
              <div className="text-4xl font-bold text-brand-gold mb-6" data-testid="text-standard-price">
                {t.services.formulas.standard.price}
              </div>
              <ul className="text-left space-y-3 mb-8">
                {t.services.formulas.standard.features.map((feature, index) => (
                  <li key={index} className="flex items-start" data-testid={`feature-standard-${index}`}>
                    <Check className="text-brand-gold mr-3 mt-1 h-4 w-4" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => onOpenBooking('standard')}
                className="w-full bg-brand-navy text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all"
                data-testid="button-choose-standard"
              >
                {t.services.choose}
              </Button>
            </div>
          </div>

          {/* Formule Premium */}
          <div className="bg-brand-gold text-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 relative" data-testid="card-formula-premium">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-brand-navy text-white px-6 py-2 rounded-full text-sm font-medium">
              {t.services.popular}
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-playfair font-bold mb-4" data-testid="text-premium-title">
                {t.services.formulas.premium.name}
              </h3>
              <div className="text-4xl font-bold mb-6" data-testid="text-premium-price">
                {t.services.formulas.premium.price}
              </div>
              <ul className="text-left space-y-3 mb-8">
                {t.services.formulas.premium.features.map((feature, index) => (
                  <li key={index} className="flex items-start" data-testid={`feature-premium-${index}`}>
                    <Check className="mr-3 mt-1 h-4 w-4" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => onOpenBooking('premium')}
                className="w-full bg-white text-brand-gold py-3 rounded-lg font-medium hover:bg-gray-100 transition-all"
                data-testid="button-choose-premium"
              >
                {t.services.choose}
              </Button>
            </div>
          </div>

          {/* Formule Extra */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2" data-testid="card-formula-extra">
            <div className="text-center">
              <h3 className="text-2xl font-playfair font-bold text-brand-navy mb-4" data-testid="text-extra-title">
                {t.services.formulas.extra.name}
              </h3>
              <div className="text-4xl font-bold text-brand-gold mb-6" data-testid="text-extra-price">
                {t.services.formulas.extra.price}
              </div>
              <ul className="text-left space-y-3 mb-8">
                {t.services.formulas.extra.features.map((feature, index) => (
                  <li key={index} className="flex items-start" data-testid={`feature-extra-${index}`}>
                    <Check className="text-brand-gold mr-3 mt-1 h-4 w-4" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => onOpenBooking('extra')}
                className="w-full bg-brand-navy text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all"
                data-testid="button-choose-extra"
              >
                {t.services.choose}
              </Button>
            </div>
          </div>
        </div>

        {/* Service Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center" data-testid="feature-mixology">
            <img
              src="https://pixabay.com/get/g76702c9fb4f260ae88f4cf9a58a93530feca99a3692bad759512a11a1fe159dcd514c0e3b8eba01ec7794492f050c8cae3a3503c7367f45d3b44946587894a55_1280.jpg"
              alt="Mixology training session"
              className="rounded-xl mb-4 w-full h-48 object-cover"
              data-testid="img-mixology-training"
            />
            <h4 className="font-playfair font-bold text-brand-navy mb-2" data-testid="text-mixology-title">
              {t.services.serviceFeatures.mixology.title}
            </h4>
            <p className="text-brand-gray text-sm" data-testid="text-mixology-description">
              {t.services.serviceFeatures.mixology.description}
            </p>
          </div>
          <div className="text-center" data-testid="feature-design">
            <img
              src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Modern bar interior design"
              className="rounded-xl mb-4 w-full h-48 object-cover"
              data-testid="img-bar-interior"
            />
            <h4 className="font-playfair font-bold text-brand-navy mb-2" data-testid="text-design-title">
              {t.services.serviceFeatures.design.title}
            </h4>
            <p className="text-brand-gray text-sm" data-testid="text-design-description">
              {t.services.serviceFeatures.design.description}
            </p>
          </div>
          <div className="text-center" data-testid="feature-strategy">
            <img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Team consulting meeting"
              className="rounded-xl mb-4 w-full h-48 object-cover"
              data-testid="img-consulting-meeting"
            />
            <h4 className="font-playfair font-bold text-brand-navy mb-2" data-testid="text-strategy-title">
              {t.services.serviceFeatures.strategy.title}
            </h4>
            <p className="text-brand-gray text-sm" data-testid="text-strategy-description">
              {t.services.serviceFeatures.strategy.description}
            </p>
          </div>
          <div className="text-center" data-testid="feature-analysis">
            <img
              src="https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Professional bar consulting"
              className="rounded-xl mb-4 w-full h-48 object-cover"
              data-testid="img-bar-consulting"
            />
            <h4 className="font-playfair font-bold text-brand-navy mb-2" data-testid="text-analysis-title">
              {t.services.serviceFeatures.analysis.title}
            </h4>
            <p className="text-brand-gray text-sm" data-testid="text-analysis-description">
              {t.services.serviceFeatures.analysis.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
