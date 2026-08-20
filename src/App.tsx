import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { PacksSection } from './components/PacksSection';
import { ExpressQuoteBuilder } from './components/ExpressQuoteBuilder';
import { GallerySection } from './components/GallerySection';
import { HowToOrderSection } from './components/HowToOrderSection';
import { DeliverySection } from './components/DeliverySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BRAND_INFO } from './data/pastryData';
import { Product, Pack } from './types';
import { Sparkles, MessageCircle, Phone, Heart } from 'lucide-react';

export default function App() {
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<Product | null>(null);
  const [selectedPackForQuote, setSelectedPackForQuote] = useState<Pack | null>(null);

  const scrollToQuoteBuilder = () => {
    const el = document.getElementById('simulateur');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductForQuote(product);
    setSelectedPackForQuote(null);
    scrollToQuoteBuilder();
  };

  const handleSelectPack = (pack: Pack) => {
    setSelectedPackForQuote(pack);
    setSelectedProductForQuote(null);
    scrollToQuoteBuilder();
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#4B2C20] flex flex-col selection:bg-[#E8C1C1]/50 selection:text-[#4B2C20]">
      
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#4B2C20] text-[#F3E5AB] text-[11px] sm:text-xs py-2.5 px-4 text-center font-medium border-b border-[#D4AF37]/30 flex items-center justify-center gap-2 sm:gap-4 flex-wrap tracking-wide">
        <span className="flex items-center gap-1.5 font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <strong>AMF Sweet Pops Yaoundé</strong> : L'Art de la Pâtisserie sur Bâtonnet
        </span>
        <span className="hidden md:inline text-[#D4AF37]">•</span>
        <span className="hidden md:inline text-xs opacity-90">
          Livraison Grand Yaoundé dès 1 000 FCFA & Retrait Atelier
        </span>
        <span className="hidden md:inline text-[#D4AF37]">•</span>
        <a
          href={`tel:${BRAND_INFO.phone}`}
          className="underline hover:text-white transition-colors flex items-center gap-1 font-bold text-xs uppercase tracking-wider"
        >
          <Phone className="w-3 h-3 text-[#25D366]" />
          {BRAND_INFO.phone}
        </a>
      </div>

      {/* Main Sticky Header */}
      <Navbar onOpenQuoteBuilder={scrollToQuoteBuilder} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenQuoteBuilder={scrollToQuoteBuilder} />

        {/* About & Founder Section */}
        <AboutSection />

        {/* Products Catalogue */}
        <ProductsSection onSelectProductForQuote={handleSelectProduct} />

        {/* Packs & Special Offers */}
        <PacksSection onSelectPackForQuote={handleSelectPack} />

        {/* Interactive Express Quote & Order Builder */}
        <ExpressQuoteBuilder
          initialProduct={selectedProductForQuote}
          initialPack={selectedPackForQuote}
        />

        {/* Gallery / Portfolio */}
        <GallerySection />

        {/* How to Order (4 steps) */}
        <HowToOrderSection />

        {/* Delivery Zones in Yaoundé */}
        <DeliverySection />

        {/* Client Testimonials */}
        <TestimonialsSection />

        {/* FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed Floating WhatsApp CTA Button */}
      <FloatingWhatsApp />

    </div>
  );
}
