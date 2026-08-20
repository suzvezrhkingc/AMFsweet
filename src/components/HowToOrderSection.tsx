import { MessageCircle, FileText, CheckCircle2, Truck, CreditCard, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/pastryData';

export const HowToOrderSection = () => {
  const steps = [
    {
      num: '01',
      icon: MessageCircle,
      title: 'Contactez-nous sur WhatsApp',
      desc: 'Envoyez-nous un message au +237 698 943 107 avec vos envies, le nombre de pièces, vos couleurs et la date de votre fête.',
      sub: 'Réponse rapide garantie',
    },
    {
      num: '02',
      icon: FileText,
      title: 'Devis & Conseils d\'Alima',
      desc: 'Nous affinons ensemble la sélection des saveurs, le thème visuel, et nous vous transmettons une proposition détaillée.',
      sub: 'Conseils personnalisés offerts',
    },
    {
      num: '03',
      icon: CreditCard,
      title: 'Validation & Acompte (OM/MoMo)',
      desc: 'Un acompte de 50% via Orange Money, MTN Mobile Money ou virement réserve définitivement votre créneau dans notre planning.',
      sub: 'Paiement simple & sécurisé',
    },
    {
      num: '04',
      icon: Truck,
      title: 'Fabrication & Livraison Yaoundé',
      desc: 'Nos créations sont préparées la veille ou le jour J pour une fraîcheur absolue, puis livrées dans un sac isotherme sécurisé.',
      sub: 'Livraison dès 1 000 FCFA ou retrait atelier',
    },
  ];

  return (
    <section id="comment-commander" className="py-20 sm:py-24 bg-[#FCFAF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Processus Simple & Rapide</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Comment Commander ?
          </h2>

          <p className="text-base sm:text-lg text-[#4B2C20]/80 font-normal leading-relaxed">
            De votre idée gourmande jusqu'à la livraison à Yaoundé, commandez vos délices en 4 étapes fluides.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#4B2C20]/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative group"
              >
                {/* Step Number */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-serif font-extrabold text-2xl sm:text-3xl text-[#D4AF37] group-hover:scale-105 transition-transform">
                    {step.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#FCFAF7] border border-[#4B2C20]/10 flex items-center justify-center text-[#4B2C20] group-hover:bg-[#FDF5F2] transition-colors">
                    <Icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                </div>

                {/* Step Content */}
                <div className="space-y-2 flex-1">
                  <h3 className="font-serif text-lg font-bold text-[#4B2C20]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B2C20]/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Subtag */}
                <div className="pt-4 mt-4 border-t border-[#4B2C20]/10 text-[11px] font-bold text-[#6B4226] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{step.sub}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick WhatsApp Banner CTA */}
        <div className="mt-12 text-center">
          <a
            href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour AMF Sweet Pops, je souhaite passer une commande pour mon événement à Yaoundé !')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] border border-[#D4AF37]/50 text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transition-all hover:scale-102"
          >
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <span>Lancer ma commande sur WhatsApp (+237 698 943 107)</span>
          </a>
        </div>

      </div>
    </section>
  );
};
