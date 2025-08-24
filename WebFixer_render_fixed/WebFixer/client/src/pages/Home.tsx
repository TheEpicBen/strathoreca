import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

export default function Home() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedFormula, setSelectedFormula] = useState('');

  const handleOpenBooking = (formula: string) => {
    setSelectedFormula(formula);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
    setSelectedFormula('');
  };

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services onOpenBooking={handleOpenBooking} />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        selectedFormula={selectedFormula}
      />
    </div>
  );
}
