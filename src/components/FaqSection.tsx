import { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircle, Sparkles } from 'lucide-react';
import { FAQS, BRAND_INFO } from '../data/pastryData';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#FDF5F2]/50 relative border-t border-[#4B2C20]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Foire Aux Questions</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Questions Fréquentes
          </h2>

          <p className="text-base text-[#4B2C20]/80 font-normal leading-relaxed">
            Tout ce que vous devez savoir avant de passer votre commande chez AMF Sweet Pops.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#D4AF37] shadow-md'
                    : 'bg-white border-[#4B2C20]/10 hover:border-[#D4AF37]/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                      {faq.category}
                    </span>
                    <h3 className="font-serif font-bold text-base sm:text-lg text-[#4B2C20]">
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#4B2C20] text-[#FCFAF7] rotate-180'
                        : 'bg-[#FCFAF7] text-[#4B2C20] border border-[#4B2C20]/10'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#4B2C20]/80 leading-relaxed border-t border-[#4B2C20]/10">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra questions note */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-[#4B2C20]/10 text-center space-y-4 shadow-sm">
          <p className="text-xs sm:text-sm text-[#4B2C20] font-bold">
            Vous avez une question spécifique sur vos allergies, un thème particulier ou une livraison hors Yaoundé ?
          </p>
          <a
            href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour Alima, j\'ai une question avant de passer ma commande : ')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FCFAF7] bg-[#4B2C20] hover:bg-[#2C1810] px-6 py-3.5 rounded-full border border-[#D4AF37]/50 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Poser une question sur WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
