import { useState } from 'react';
import { useLanguage } from './LanguageProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    formula: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const contactMutation = useMutation({
    mutationFn: (data: typeof contactForm) => 
      apiRequest('POST', '/api/contact', data),
    onSuccess: () => {
      toast({
        title: language === 'fr' ? 'Message envoyé!' : 'Message sent!',
        description: t.messages.contactSuccess,
      });
      setContactForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        formula: '',
        message: ''
      });
    },
    onError: () => {
      toast({
        title: language === 'fr' ? 'Erreur' : 'Error',
        description: t.messages.error,
        variant: 'destructive',
      });
    }
  });

  const newsletterMutation = useMutation({
    mutationFn: (email: string) => 
      apiRequest('POST', '/api/newsletter', { email }),
    onSuccess: () => {
      toast({
        title: language === 'fr' ? 'Inscription réussie!' : 'Subscription successful!',
        description: t.messages.newsletterSuccess,
      });
      setNewsletterEmail('');
    },
    onError: () => {
      toast({
        title: language === 'fr' ? 'Erreur' : 'Error',
        description: t.messages.error,
        variant: 'destructive',
      });
    }
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(contactForm);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      newsletterMutation.mutate(newsletterEmail);
    }
  };

  return (
    <section id="contact" className="py-20 bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4" data-testid="text-contact-title">
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-300" data-testid="text-contact-subtitle">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl" data-testid="contact-form-container">
            <h3 className="text-2xl font-playfair font-bold text-brand-navy mb-6" data-testid="text-contact-form-title">
              {t.contact.form.title}
            </h3>
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="block text-sm font-medium text-brand-navy mb-2">
                    {t.contact.form.firstName} *
                  </Label>
                  <Input
                    type="text"
                    required
                    value={contactForm.firstName}
                    onChange={(e) => setContactForm({...contactForm, firstName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent text-brand-navy"
                    data-testid="input-first-name"
                  />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-brand-navy mb-2">
                    {t.contact.form.lastName} *
                  </Label>
                  <Input
                    type="text"
                    required
                    value={contactForm.lastName}
                    onChange={(e) => setContactForm({...contactForm, lastName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent text-brand-navy"
                    data-testid="input-last-name"
                  />
                </div>
              </div>
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.email} *
                </Label>
                <Input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent text-brand-navy"
                  data-testid="input-email"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.phone}
                </Label>
                <Input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent text-brand-navy"
                  data-testid="input-phone"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.company}
                </Label>
                <Input
                  type="text"
                  value={contactForm.company}
                  onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent text-brand-navy"
                  data-testid="input-company"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.formula}
                </Label>
                <Select value={contactForm.formula} onValueChange={(value) => setContactForm({...contactForm, formula: value})}>
                  <SelectTrigger className="w-full" data-testid="select-formula">
                    <SelectValue placeholder={t.contact.form.formulaOptions.select} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">{t.contact.form.formulaOptions.standard}</SelectItem>
                    <SelectItem value="premium">{t.contact.form.formulaOptions.premium}</SelectItem>
                    <SelectItem value="extra">{t.contact.form.formulaOptions.extra}</SelectItem>
                    <SelectItem value="custom">{t.contact.form.formulaOptions.custom}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.message}
                </Label>
                <Textarea
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent text-brand-navy"
                  data-testid="textarea-message"
                />
              </div>
              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full bg-brand-gold text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all transform hover:scale-105"
                data-testid="button-submit-contact"
              >
                {contactMutation.isPending ? (language === 'fr' ? 'Envoi...' : 'Sending...') : t.contact.form.submit}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-playfair font-bold mb-6" data-testid="text-contact-info-title">
                {t.contact.info.title}
              </h3>
              <div className="space-y-4">
                <div className="flex items-start" data-testid="contact-email">
                  <Mail className="text-brand-gold mr-4 mt-1 h-5 w-5" />
                  <div>
                    <h4 className="font-semibold mb-1">{t.contact.info.email}</h4>
                    <a href="mailto:contact@strathoreca.be" className="text-gray-300 hover:text-brand-gold transition-colors">
                      contact@strathoreca.be
                    </a>
                  </div>
                </div>
                <div className="flex items-start" data-testid="contact-phone">
                  <Phone className="text-brand-gold mr-4 mt-1 h-5 w-5" />
                  <div>
                    <h4 className="font-semibold mb-1">{t.contact.info.phone}</h4>
                    <a href="tel:+32123456789" className="text-gray-300 hover:text-brand-gold transition-colors">
                      +32 1 23 45 67 89
                    </a>
                  </div>
                </div>
                <div className="flex items-start" data-testid="contact-address">
                  <MapPin className="text-brand-gold mr-4 mt-1 h-5 w-5" />
                  <div>
                    <h4 className="font-semibold mb-1">{t.contact.info.address}</h4>
                    <p className="text-gray-300 whitespace-pre-line">{t.contact.info.addressText}</p>
                  </div>
                </div>
                <div className="flex items-start" data-testid="contact-hours">
                  <Clock className="text-brand-gold mr-4 mt-1 h-5 w-5" />
                  <div>
                    <h4 className="font-semibold mb-1">{t.contact.info.hours}</h4>
                    <p className="text-gray-300 whitespace-pre-line">{t.contact.info.hoursText}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-brand-gold p-6 rounded-xl" data-testid="newsletter-container">
              <h4 className="font-playfair font-bold text-white mb-3" data-testid="text-newsletter-title">
                {t.contact.newsletter.title}
              </h4>
              <p className="text-white text-sm mb-4" data-testid="text-newsletter-description">
                {t.contact.newsletter.description}
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t.contact.newsletter.placeholder}
                  className="flex-1 px-4 py-2 rounded-lg border-none focus:ring-2 focus:ring-brand-navy text-brand-navy"
                  data-testid="input-newsletter-email"
                />
                <Button
                  type="submit"
                  disabled={newsletterMutation.isPending}
                  className="bg-brand-navy text-white px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all"
                  data-testid="button-subscribe-newsletter"
                >
                  {newsletterMutation.isPending ? (language === 'fr' ? 'Envoi...' : 'Sending...') : t.contact.newsletter.subscribe}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
