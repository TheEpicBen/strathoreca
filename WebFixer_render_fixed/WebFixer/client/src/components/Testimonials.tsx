import { useLanguage } from './LanguageProvider';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const { t, language } = useLanguage();

  const testimonials = [
    {
      name: "Marc Dubois",
      title: "Propriétaire, Le Comptoir Moderne",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      text: language === 'fr' 
        ? "Grâce à Strathoreca, notre bar a complètement transformé son image. Les formations ont permis à notre équipe de maîtriser de nouvelles techniques de mixologie."
        : "Thanks to Strathoreca, our bar has completely transformed its image. The training enabled our team to master new mixology techniques."
    },
    {
      name: "Sophie Laurent",
      title: language === 'fr' ? "Directrice, Brasserie des Arts" : "Director, Brasserie des Arts",
      image: "https://pixabay.com/get/gcd014c2a5087b4b4ffd6df48bdadd4eaff5a4374a2555139cf2fe0dccc5e0f7553dc9a86cd42e5342b8bc2d933271d54b0ca6683580ea82e905a3024c179b3c4_1280.jpg",
      text: language === 'fr'
        ? "L'accompagnement marketing nous a permis d'attirer une nouvelle clientèle et d'augmenter notre chiffre d'affaires de 40% en 6 mois."
        : "The marketing support allowed us to attract new customers and increase our revenue by 40% in 6 months."
    },
    {
      name: "Antoine Rousseau",
      title: language === 'fr' ? "Chef propriétaire, L'Atelier Gourmand" : "Chef Owner, L'Atelier Gourmand",
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      text: language === 'fr'
        ? "Une approche professionnelle et des conseils précieux. Strathoreca nous a aidés à optimiser notre carte et nos processus."
        : "A professional approach and valuable advice. Strathoreca helped us optimize our menu and processes."
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-navy mb-4" data-testid="text-testimonials-title">
            {t.testimonials.title}
          </h2>
          <p className="text-lg text-brand-gray" data-testid="text-testimonials-subtitle">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-brand-cream p-6 rounded-xl" data-testid={`testimonial-${index}`}>
              <div className="flex mb-4" data-testid={`rating-${index}`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-brand-gold fill-current h-4 w-4" />
                ))}
              </div>
              <p className="text-brand-gray mb-4 italic" data-testid={`testimonial-text-${index}`}>
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={`Client testimonial ${index + 1}`}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  data-testid={`testimonial-image-${index}`}
                />
                <div>
                  <h4 className="font-semibold text-brand-navy" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-brand-gray" data-testid={`testimonial-title-${index}`}>
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
