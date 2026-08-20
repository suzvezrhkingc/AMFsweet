import { MessageCircle, Sparkles, Heart, ShieldCheck, Clock, MapPin, ChevronDown } from 'lucide-react';
import { BRAND_INFO, IMAGES } from '../data/pastryData';

interface HeroProps {
  onOpenQuoteBuilder: () => void;
}

export const Hero = ({ onOpenQuoteBuilder }: HeroProps) => {
  const whatsappUrl = `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    'Bonjour AMF Sweet Pops ! Je découvre votre site vitrine et j\'aimerais commander des Cake Pops & Magnum Cakes à Yaoundé.'
  )}`;

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] sm:min-h-screen pt-28 pb-16 sm:pb-20 flex items-center justify-center bg-[#FCFAF7] overflow-hidden"
    >
      {/* Decorative Organic Cultural Flourishes */}
      <div className="absolute top-10 left-10 text-[120px] sm:text-[160px] font-serif italic text-[#E8C1C1]/15 leading-none select-none pointer-events-none -z-10">
        Amf
      </div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#FDF5F2] rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-[#E8C1C1]/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Emotional & Gourmet Copywriting */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-6">
            
            {/* Top Subhead */}
            <div className="space-y-1">
              <h4 className="text-[#D4AF37] font-serif italic text-lg sm:text-xl font-medium tracking-wide flex items-center gap-2">
                <span>Par Alima Mballa Françoise</span>
                <span className="w-8 h-[1px] bg-[#D4AF37]/60 inline-block"></span>
              </h4>
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-[0.2em] text-[#6B4226] opacity-75">
                Atelier Haute Pâtisserie · Yaoundé
              </span>
            </div>

            {/* Main Display Headline */}
            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#4B2C20] tracking-tight leading-[1.12]">
                L'Art de la <br />
                <span className="font-bold text-[#2C1810]">Pâtisserie sur Bâtonnet.</span>
              </h1>

              {/* Strict Tagline from Design System */}
              <div className="py-1">
                <p className="text-base sm:text-lg font-serif italic text-[#D4AF37] font-semibold tracking-wide">
                  Surprises · Cadeaux · Buffets Desserts · Événements
                </p>
              </div>

              {/* Supporting Subtitle */}
              <p className="text-base sm:text-lg text-[#4B2C20]/80 max-w-xl font-normal leading-relaxed">
                Une expérience gourmande et esthétique au cœur de Yaoundé. Des <strong className="text-[#4B2C20] font-semibold">Cake Pops</strong> soyeux et <strong className="text-[#4B2C20] font-semibold">Magnum Cakes</strong> joaillerie confectionnés à la main pour sublimer vos plus beaux moments.
              </p>
            </div>

            {/* Quick Benefits Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-[#4B2C20]">
              <div className="flex items-center gap-2 bg-[#FDF5F2] border border-[#4B2C20]/10 rounded-2xl p-2.5 shadow-2xs">
                <Heart className="w-4 h-4 text-[#D48C95] shrink-0" />
                <span className="font-medium">100% Fait Main</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FDF5F2] border border-[#4B2C20]/10 rounded-2xl p-2.5 shadow-2xs">
                <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="font-medium">Dès 500 FCFA</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FDF5F2] border border-[#4B2C20]/10 rounded-2xl p-2.5 shadow-2xs col-span-2 sm:col-span-1">
                <ShieldCheck className="w-4 h-4 text-[#4B2C20] shrink-0" />
                <span className="font-medium">Livraison Yaoundé</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              
              {/* Primary WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest shadow-md hover:shadow-lg transition-all hover:scale-102 active:scale-98 border border-[#D4AF37]/60 group"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:rotate-12 transition-transform" />
                <span>Commander sur WhatsApp</span>
              </a>

              {/* Secondary Interactive Quote Builder */}
              <button
                onClick={onOpenQuoteBuilder}
                className="inline-flex items-center justify-center gap-2.5 border border-[#4B2C20] text-[#4B2C20] bg-white/60 hover:bg-[#FDF5F2] px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest transition-colors shadow-2xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Voir nos Packs</span>
              </button>
            </div>

            {/* Social Proof Avatars */}
            <div className="pt-4 flex gap-4 items-center">
              <div className="flex -space-x-3">
                <div className="w-9 h-9 rounded-full bg-[#E8C1C1] border-2 border-[#FCFAF7] flex items-center justify-center text-[11px] font-serif font-bold text-[#4B2C20]">A</div>
                <div className="w-9 h-9 rounded-full bg-[#4B2C20] border-2 border-[#FCFAF7] flex items-center justify-center text-[11px] font-serif font-bold text-[#FCFAF7]">M</div>
                <div className="w-9 h-9 rounded-full bg-[#D4AF37] border-2 border-[#FCFAF7] flex items-center justify-center text-[11px] font-serif font-bold text-[#2C1810]">F</div>
              </div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#4B2C20]/70">
                Recommandé par 200+ clients à Yaoundé
              </p>
            </div>

          </div>

          {/* Right Column: Visual Staging of Cake Pops & Magnum Cakes */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-[#FDF5F2]">
                <img
                  src={IMAGES.hero}
                  alt="Assortiment de Cake Pops et Magnum Cakes artisanaux AMF Sweet Pops Yaoundé"
                  referrerPolicy="no-referrer"
                  className="w-full h-[380px] sm:h-[460px] object-cover hover:scale-103 transition-transform duration-700"
                />

                {/* Gradient overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2C20]/90 via-[#4B2C20]/30 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                  <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#D4AF37] text-[#2C1810] text-[10px] font-bold uppercase tracking-widest mb-1.5">
                    Signature AMF
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#FCFAF7]">
                    Dorures 24k & Finitions Couture
                  </h3>
                  <p className="text-xs text-[#FCFAF7]/90 font-light mt-0.5">
                    Chocolat grand cru · Ganaches fondantes · Décors d'exception
                  </p>
                </div>
              </div>

              {/* Floating Mini Highlight Badge */}
              <div className="absolute -bottom-5 -left-3 sm:-left-6 bg-white border border-[#4B2C20]/10 p-3.5 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3.5 max-w-[240px]">
                <div className="w-10 h-10 rounded-full bg-[#FDF5F2] border border-[#E8C1C1] flex items-center justify-center shrink-0 text-[#4B2C20]">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs font-serif font-bold text-[#4B2C20]">
                    Packs Événements
                  </p>
                  <p className="text-[11px] text-[#6B4226] font-medium">
                    Buffets & Sweet Tables dès 30 pcs
                  </p>
                </div>
              </div>

              {/* Floating Origin Seal */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-[#4B2C20] text-[#FCFAF7] border-2 border-[#D4AF37] px-4 py-1.5 rounded-full shadow-lg text-xs font-serif font-bold tracking-wider flex items-center gap-1.5">
                <span>Yaoundé, CM</span>
                <span className="text-sm">🇨🇲</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Smooth Indicator */}
        <div className="pt-12 sm:pt-16 flex justify-center">
          <a
            href="#a-propos"
            className="flex flex-col items-center text-xs uppercase tracking-widest text-[#4B2C20]/60 hover:text-[#4B2C20] transition-colors gap-1.5 group"
          >
            <span>Découvrir l'Atelier</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#D4AF37]" />
          </a>
        </div>

      </div>
    </section>
  );
};
