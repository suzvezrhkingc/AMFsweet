import { useState } from 'react';
import { Sparkles, Check, MessageCircle, Gift, Cake, Briefcase, ChevronRight } from 'lucide-react';
import { PACKS, BRAND_INFO, createWhatsAppOrderLink } from '../data/pastryData';
import { Pack } from '../types';

interface PacksSectionProps {
  onSelectPackForQuote: (pack: Pack) => void;
}

export const PacksSection = ({ onSelectPackForQuote }: PacksSectionProps) => {
  const [packCategory, setPackCategory] = useState<'surprise' | 'buffet' | 'corporate'>('surprise');

  const filteredPacks = PACKS.filter((p) => p.category === packCategory);

  return (
    <section id="packs" className="py-20 sm:py-24 bg-[#FDF5F2]/40 relative border-t border-[#4B2C20]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Gift className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Formules Clé-en-Main</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Packs & Offres Spéciales
          </h2>

          <p className="text-base sm:text-lg text-[#4B2C20]/80 font-normal leading-relaxed">
            Profitez de formules optimisées avec coffrets cadeaux inclus, tarifs dégressifs et personnalisation thématique complète.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setPackCategory('surprise')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                packCategory === 'surprise'
                  ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-md border border-[#D4AF37]/50 scale-102'
                  : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:bg-[#FDF5F2]'
              }`}
            >
              <Gift className="w-4 h-4 text-[#D4AF37]" />
              <span>Packs Surprise & Cadeaux (6 à 24 pcs)</span>
            </button>

            <button
              onClick={() => setPackCategory('buffet')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                packCategory === 'buffet'
                  ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-md border border-[#D4AF37]/50 scale-102'
                  : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:bg-[#FDF5F2]'
              }`}
            >
              <Cake className="w-4 h-4 text-[#D4AF37]" />
              <span>Buffets & Sweet Tables (30 à 150+ pcs)</span>
            </button>

            <button
              onClick={() => setPackCategory('corporate')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                packCategory === 'corporate'
                  ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-md border border-[#D4AF37]/50 scale-102'
                  : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:bg-[#FDF5F2]'
              }`}
            >
              <Briefcase className="w-4 h-4 text-[#D4AF37]" />
              <span>Pack Corporate Entreprises</span>
            </button>
          </div>
        </div>

        {/* Packs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredPacks.map((pack) => (
            <div
              key={pack.id}
              className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                pack.popular
                  ? 'bg-[#FCFAF7] border-2 border-[#D4AF37] shadow-2xl md:-translate-y-2'
                  : 'bg-white border border-[#4B2C20]/10 hover:shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {pack.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#2C1810] px-4 py-1 rounded-full text-[10px] font-serif font-bold tracking-widest uppercase shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{pack.badge}</span>
                </div>
              )}

              {/* Pack Details Header */}
              <div className="space-y-4">
                
                <div className="flex items-start justify-between gap-2 pt-1">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4B2C20]">
                      {pack.title}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6B4226] mt-0.5">
                      Volume : {pack.pieces}
                    </p>
                  </div>

                  <span className="p-2.5 rounded-2xl bg-[#FCFAF7] border border-[#4B2C20]/10 text-[#D4AF37]">
                    {pack.category === 'surprise' && <Gift className="w-5 h-5" />}
                    {pack.category === 'buffet' && <Cake className="w-5 h-5" />}
                    {pack.category === 'corporate' && <Briefcase className="w-5 h-5" />}
                  </span>
                </div>

                {/* Price Display */}
                <div className="py-2 flex items-baseline gap-2.5">
                  <span className="font-serif text-3xl sm:text-4xl font-extrabold text-[#4B2C20]">
                    {pack.price.toLocaleString('fr-FR')}
                  </span>
                  <span className="text-sm font-bold text-[#D4AF37]">FCFA</span>

                  {pack.originalPrice && (
                    <span className="text-xs line-through text-[#4B2C20]/40 ml-auto">
                      {pack.originalPrice.toLocaleString('fr-FR')} FCFA
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#4B2C20]/75 leading-relaxed">
                  {pack.description}
                </p>

                {/* Included Features */}
                <div className="space-y-2.5 pt-3 border-t border-[#4B2C20]/10">
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6B4226]">
                    Ce qui est inclus :
                  </p>
                  <ul className="space-y-2 text-xs text-[#4B2C20]">
                    {pack.includes.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended For note */}
                <div className="pt-2 text-xs text-[#6B4226] bg-[#FCFAF7] p-3 rounded-2xl border border-[#4B2C20]/5">
                  <strong>Idéal pour :</strong> {pack.recommendedFor}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-6 space-y-2.5">
                <a
                  href={createWhatsAppOrderLink({
                    productName: `${pack.title} (${pack.pieces})`,
                    customNote: `Formule pack à ${pack.price.toLocaleString('fr-FR')} FCFA`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xs bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] border border-[#D4AF37]/50"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Commander sur WhatsApp</span>
                </a>

                <button
                  onClick={() => onSelectPackForQuote(pack)}
                  className="w-full py-2.5 px-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#4B2C20] hover:bg-[#FDF5F2] border border-transparent hover:border-[#4B2C20]/20 transition-all flex items-center justify-center gap-1"
                >
                  <span>Ajouter au simulateur de devis</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Event Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#4B2C20] text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#D4AF37]/40">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              Sur-Mesure & Grands Événements
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FCFAF7]">
              Besoin de plus de 200 pièces ou d'une Sweet Table complète ?
            </h3>
            <p className="text-xs sm:text-sm text-[#FCFAF7]/85 max-w-xl font-light">
              Cheffe Alima Mballa Françoise vous accompagne personnellement pour concevoir une scénographie sucrée exclusive lors de vos mariages, dots et galas à Yaoundé.
            </p>
          </div>

          <a
            href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour Alima, j\'aimerais un devis sur-mesure pour un grand événement / mariage à Yaoundé !')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#D4AF37] hover:bg-[#e0bc45] text-[#2C1810] font-bold text-xs uppercase tracking-widest px-7 py-4 rounded-full shadow-lg transition-transform hover:scale-105"
          >
            Demander un Devis Sur-Mesure
          </a>
        </div>

      </div>
    </section>
  );
};
