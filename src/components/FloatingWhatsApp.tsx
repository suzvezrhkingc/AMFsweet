import { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/pastryData';

export const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    'Bonjour AMF Sweet Pops ! J\'aimerais commander des Cake Pops ou Magnum Cakes à Yaoundé ✨'
  )}`;

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2">
      
      {/* Floating Prompt Bubble on first visit */}
      {showTooltip && (
        <div className="bg-[#FCFAF7] border-2 border-[#D4AF37] p-3.5 rounded-2xl shadow-2xl max-w-[230px] text-xs text-[#4B2C20] relative">
          <button
            onClick={(e) => {
              e.preventDefault();
              setShowTooltip(false);
            }}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#4B2C20] text-white flex items-center justify-center text-[10px] hover:bg-[#2C1810]"
            aria-label="Fermer"
          >
            <X className="w-3 h-3" />
          </button>
          
          <div className="flex items-center gap-1.5 font-bold text-[#4B2C20] mb-0.5">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
            <span className="text-[11px] uppercase tracking-wider">Atelier Yaoundé en ligne</span>
          </div>
          <p className="text-[11px] text-[#4B2C20]/80">
            Envie de douceurs ? Discutons directement sur WhatsApp !
          </p>
        </div>
      )}

      {/* Main Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Commander sur WhatsApp au +237 698 943 107"
        className="group relative flex items-center gap-2.5 bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] px-4 py-3.5 sm:px-5 sm:py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border-2 border-[#D4AF37]"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-[#25D366] group-hover:rotate-12 transition-transform shrink-0" />
        
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-xs font-bold uppercase tracking-wider leading-none">Commander</span>
          <span className="text-[10px] text-[#D4AF37] font-semibold leading-tight">WhatsApp Direct</span>
        </div>
      </a>
    </div>
  );
};
