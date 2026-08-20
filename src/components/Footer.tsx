import { MessageCircle, Phone, Mail, Instagram, MapPin, Heart, Sparkles, Clock } from 'lucide-react';
import { BRAND_INFO } from '../data/pastryData';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-[#4B2C20] text-[#FCFAF7] pt-16 pb-12 border-t-2 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FCFAF7]/10">
          
          {/* Brand & Mission Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#FCFAF7] text-[#4B2C20] flex items-center justify-center font-serif text-lg font-bold border-2 border-[#D4AF37]">
                AMF
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#FCFAF7]">
                  AMF Sweet Pops
                </h3>
                <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.2em] font-bold">
                  Pâtisserie Artisanale Yaoundé
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#FCFAF7]/80 leading-relaxed max-w-sm">
              Créations d'exception sur bâtonnet : Cake Pops et Magnum Cakes faits main par <strong className="text-[#D4AF37] font-bold">{BRAND_INFO.founder}</strong> pour sublimer tous vos instants précieux au Cameroun.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-[#F3E5AB]">
              <span className="flex items-center gap-1 font-medium">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                Yaoundé, Cameroun
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-medium">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                08h30 - 19h00
              </span>
            </div>
          </div>

          {/* Direct Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              Navigation Rapide
            </h4>
            <ul className="space-y-2 text-xs text-[#FCFAF7]/75 font-medium">
              <li>
                <a href="#hero" className="hover:text-[#D4AF37] transition-colors">Accueil</a>
              </li>
              <li>
                <a href="#a-propos" className="hover:text-[#D4AF37] transition-colors">L'Histoire & La Cheffe</a>
              </li>
              <li>
                <a href="#produits" className="hover:text-[#D4AF37] transition-colors">Cake Pops & Magnum Cakes</a>
              </li>
              <li>
                <a href="#packs" className="hover:text-[#D4AF37] transition-colors">Packs Surprise & Buffets</a>
              </li>
              <li>
                <a href="#simulateur" className="hover:text-[#D4AF37] transition-colors">Simulateur de Devis FCFA</a>
              </li>
              <li>
                <a href="#galerie" className="hover:text-[#D4AF37] transition-colors">Galerie Réalisations</a>
              </li>
              <li>
                <a href="#livraison" className="hover:text-[#D4AF37] transition-colors">Zone de Livraison Yaoundé</a>
              </li>
            </ul>
          </div>

          {/* Direct Contacts & WhatsApp (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              Commandes & Contact
            </h4>
            
            <ul className="space-y-3 text-xs sm:text-sm text-[#FCFAF7]/85">
              <li>
                <a
                  href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour AMF Sweet Pops, je souhaite passer une commande !')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#FCFAF7]/10 border border-[#D4AF37]/40 text-[#FCFAF7] hover:bg-[#FCFAF7]/15 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  <div>
                    <p className="font-bold text-[#FCFAF7]">WhatsApp Direct :</p>
                    <p className="text-xs text-[#D4AF37] font-semibold">{BRAND_INFO.phone}</p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>{BRAND_INFO.phone}</span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37]" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </li>

              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors font-medium"
                >
                  <Instagram className="w-4 h-4 text-[#D4AF37]" />
                  <span>Instagram : {BRAND_INFO.instagram}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-1.5 rounded-full bg-black/20 text-[#FCFAF7] border border-[#D4AF37]/40">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
                Atelier ouvert · Prise de commandes 7j/7
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FCFAF7]/60">
          <p>© {new Date().getFullYear()} AMF Sweet Pops · Tous droits réservés.</p>
          <p className="flex items-center gap-1.5 text-xs">
            <span>Fait avec amour à Yaoundé</span>
            <Heart className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>par Alima Mballa Françoise</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
