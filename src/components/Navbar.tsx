import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Sparkles, Instagram } from 'lucide-react';
import { BRAND_INFO } from '../data/pastryData';

interface NavbarProps {
  onOpenQuoteBuilder: () => void;
}

export const Navbar = ({ onOpenQuoteBuilder }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'À propos', href: '#a-propos' },
    { label: 'Créations', href: '#produits' },
    { label: 'Packs & Buffets', href: '#packs' },
    { label: 'Devis Express', href: '#simulateur' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Commander', href: '#comment-commander' },
    { label: 'Livraison', href: '#livraison' },
    { label: 'Avis', href: '#temoignages' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FCFAF7]/95 backdrop-blur-md shadow-xs border-b border-[#4B2C20]/10 py-3.5'
          : 'bg-[#FCFAF7]/85 backdrop-blur-xs py-4 border-b border-[#4B2C20]/5'
      }`}
    >
      {/* Top Banner on Mobile & Desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#4B2C20] text-[#FCFAF7] flex items-center justify-center font-serif text-lg font-bold border border-[#D4AF37] shadow-sm group-hover:scale-105 transition-transform">
              AMF
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#4B2C20] flex items-center gap-1.5">
                AMF <span className="text-[#D4AF37]">Sweet Pops</span>
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.2em] text-[#6B4226] uppercase font-semibold">
                Yaoundé · Cameroun
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.2em] font-semibold text-[#4B2C20]/80">
            {navLinks.slice(1, 8).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#D4AF37] transition-colors relative py-1 hover:opacity-100 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenQuoteBuilder}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-full border border-[#4B2C20]/30 text-[#4B2C20] bg-white hover:bg-[#FDF5F2] transition-colors shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              Devis en ligne
            </button>

            <a
              href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour AMF Sweet Pops, je souhaite passer une commande !')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all hover:scale-102 active:scale-98 border border-[#D4AF37]/50"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Commander</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour AMF Sweet Pops !')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#25D366] text-white shadow-xs"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#4B2C20] hover:bg-[#FDF5F2] transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FCFAF7] border-b border-[#4B2C20]/10 px-5 pt-3 pb-6 shadow-xl animate-fadeIn">
          <div className="flex flex-col gap-2 text-sm font-medium text-[#4B2C20]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl hover:bg-[#FDF5F2] hover:text-[#2C1810] transition-colors border-b border-[#4B2C20]/5 font-serif text-base"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteBuilder();
                }}
                className="w-full py-3 px-4 rounded-full border border-[#D4AF37] text-[#4B2C20] bg-white font-serif font-bold flex items-center justify-center gap-2 shadow-xs text-sm"
              >
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                Simulateur de Devis en FCFA
              </button>

              <a
                href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour AMF Sweet Pops, je souhaite commander pour mon événement à Yaoundé !')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-full bg-[#4B2C20] text-[#FCFAF7] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm border border-[#D4AF37]"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                Commander sur WhatsApp
              </a>

              <div className="flex items-center justify-center gap-4 text-xs text-[#6B4226] pt-2">
                <a href={`tel:${BRAND_INFO.phone}`} className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {BRAND_INFO.phone}
                </a>
                <span>•</span>
                <a href={BRAND_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5" />
                  {BRAND_INFO.instagram}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
