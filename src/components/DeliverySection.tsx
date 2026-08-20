import { MapPin, Truck, ShieldCheck, Clock, Check, Sparkles } from 'lucide-react';
import { DELIVERY_ZONES, BRAND_INFO } from '../data/pastryData';

export const DeliverySection = () => {
  return (
    <section id="livraison" className="py-20 sm:py-24 bg-[#FDF5F2]/50 relative border-t border-[#4B2C20]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Truck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Grand Yaoundé & Environs</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Zone & Frais de Livraison
          </h2>

          <p className="text-base sm:text-lg text-[#4B2C20]/80 font-normal leading-relaxed">
            Livraison sécurisée avec emballages isothermes dans tout Yaoundé, facturée dès <strong className="text-[#4B2C20]">1 000 FCFA</strong> selon votre localisation.
          </p>
        </div>

        {/* Zones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {DELIVERY_ZONES.map((zone, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#4B2C20]/10 rounded-3xl p-6 flex flex-col justify-between hover:border-[#D4AF37] hover:shadow-xl transition-all relative"
            >
              <div>
                {/* Zone Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#4B2C20]/10">
                  <span className="font-serif font-bold text-base text-[#4B2C20]">
                    {zone.name.split(':')[0]}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#4B2C20] text-[#F3E5AB] border border-[#D4AF37]/50 font-bold">
                    {zone.fee === 3000 ? '1 000 - 3 000 F' : `${zone.fee.toLocaleString('fr-FR')} FCFA`}
                  </span>
                </div>

                <p className="text-xs text-[#6B4226] font-bold uppercase tracking-wider mb-3">
                  {zone.name.split(':')[1] || 'Secteurs desservis'}
                </p>

                {/* Neighborhoods Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {zone.sectors.map((sec, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-[#FCFAF7] border border-[#4B2C20]/10 text-[#4B2C20] px-2 py-0.5 rounded-lg font-medium"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Delivery Speed */}
              <div className="pt-3 border-t border-[#4B2C20]/10 flex items-center justify-between text-xs text-[#6B4226]">
                <span className="flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Délai moyen :
                </span>
                <span className="font-bold text-[#4B2C20]">{zone.estimatedTime}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Quality & Logistics Promises */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-[#4B2C20]/10 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FCFAF7] border border-[#D4AF37] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-base text-[#4B2C20]">
                Transport Isotherme Spécialisé
              </h4>
              <p className="text-xs text-[#4B2C20]/75 leading-relaxed">
                Nos livreurs utilisent des caissons et sacs isothermes réfrigérés pour protéger le chocolat de la chaleur tropicale de Yaoundé.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FCFAF7] border border-[#D4AF37] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-base text-[#4B2C20]">
                Retrait Gratuit à l'Atelier
              </h4>
              <p className="text-xs text-[#4B2C20]/75 leading-relaxed">
                Vous pouvez également venir récupérer votre commande directement à notre atelier sur rendez-vous sans aucun frais supplémentaire.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FCFAF7] border border-[#D4AF37] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-base text-[#4B2C20]">
                Créneaux Horaires Respectés
              </h4>
              <p className="text-xs text-[#4B2C20]/75 leading-relaxed">
                Nous convenons d'une heure précise de livraison la veille pour que votre buffet soit prêt pile au moment où vos invités arrivent.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
