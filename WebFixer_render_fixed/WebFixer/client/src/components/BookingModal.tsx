import { useState } from 'react';
import { useLanguage } from './LanguageProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { X } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFormula: string;
}

export default function BookingModal({ isOpen, onClose, selectedFormula }: BookingModalProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [bookingForm, setBookingForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    formula: selectedFormula,
    startDate: '',
    objectives: ''
  });

  const bookingMutation = useMutation({
    mutationFn: (data: typeof bookingForm) => 
      apiRequest('POST', '/api/booking', data),
    onSuccess: () => {
      toast({
        title: language === 'fr' ? 'Réservation envoyée!' : 'Booking sent!',
        description: t.messages.bookingSuccess,
      });
      setBookingForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        formula: selectedFormula,
        startDate: '',
        objectives: ''
      });
      onClose();
    },
    onError: () => {
      toast({
        title: language === 'fr' ? 'Erreur' : 'Error',
        description: t.messages.error,
        variant: 'destructive',
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    bookingMutation.mutate(bookingForm);
  };

  const getFormulaDetails = (formula: string) => {
    switch (formula) {
      case 'standard':
        return {
          name: t.services.formulas.standard.name,
          price: t.services.formulas.standard.price,
          features: t.services.formulas.standard.features
        };
      case 'premium':
        return {
          name: t.services.formulas.premium.name,
          price: t.services.formulas.premium.price,
          features: t.services.formulas.premium.features
        };
      case 'extra':
        return {
          name: t.services.formulas.extra.name,
          price: t.services.formulas.extra.price,
          features: t.services.formulas.extra.features
        };
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  const formulaDetails = getFormulaDetails(selectedFormula);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-testid="booking-modal">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-playfair font-bold text-brand-navy" data-testid="text-booking-title">
              {t.booking.title}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-500 hover:text-brand-navy"
              data-testid="button-close-modal"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
          
          {formulaDetails && (
            <div className="bg-brand-cream p-4 rounded-lg mb-6" data-testid="selected-formula">
              <h4 className="font-semibold text-brand-navy mb-2">
                {t.booking.selected}
              </h4>
              <div className="text-brand-gray">
                <h5 className="font-semibold text-brand-navy" data-testid="text-formula-name">
                  {formulaDetails.name} - {formulaDetails.price}
                </h5>
                <ul className="mt-2 space-y-1">
                  {formulaDetails.features.map((feature, index) => (
                    <li key={index} className="text-sm" data-testid={`feature-${index}`}>
                      • {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.firstName} *
                </Label>
                <Input
                  type="text"
                  required
                  value={bookingForm.firstName}
                  onChange={(e) => setBookingForm({...bookingForm, firstName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                  data-testid="input-booking-first-name"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.lastName} *
                </Label>
                <Input
                  type="text"
                  required
                  value={bookingForm.lastName}
                  onChange={(e) => setBookingForm({...bookingForm, lastName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                  data-testid="input-booking-last-name"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.email} *
                </Label>
                <Input
                  type="email"
                  required
                  value={bookingForm.email}
                  onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                  data-testid="input-booking-email"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-brand-navy mb-2">
                  {t.contact.form.phone} *
                </Label>
                <Input
                  type="tel"
                  required
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                  data-testid="input-booking-phone"
                />
              </div>
            </div>
            <div>
              <Label className="block text-sm font-medium text-brand-navy mb-2">
                {t.contact.form.company} *
              </Label>
              <Input
                type="text"
                required
                value={bookingForm.company}
                onChange={(e) => setBookingForm({...bookingForm, company: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                data-testid="input-booking-company"
              />
            </div>
            <div>
              <Label className="block text-sm font-medium text-brand-navy mb-2">
                {t.booking.startDate}
              </Label>
              <Input
                type="date"
                value={bookingForm.startDate}
                onChange={(e) => setBookingForm({...bookingForm, startDate: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                data-testid="input-booking-start-date"
              />
            </div>
            <div>
              <Label className="block text-sm font-medium text-brand-navy mb-2">
                {t.booking.objectives}
              </Label>
              <Textarea
                rows={4}
                value={bookingForm.objectives}
                onChange={(e) => setBookingForm({...bookingForm, objectives: e.target.value})}
                placeholder={t.booking.objectivesPlaceholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                data-testid="textarea-booking-objectives"
              />
            </div>
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 border-2 border-brand-gold text-brand-gold py-3 rounded-lg font-medium hover:bg-brand-gold hover:text-white transition-all"
                data-testid="button-cancel-booking"
              >
                {t.booking.cancel}
              </Button>
              <Button
                type="submit"
                disabled={bookingMutation.isPending}
                className="flex-1 bg-brand-navy text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all"
                data-testid="button-confirm-booking"
              >
                {bookingMutation.isPending ? (language === 'fr' ? 'Envoi...' : 'Sending...') : t.booking.confirm}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
