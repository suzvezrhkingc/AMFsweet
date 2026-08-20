import { Heart, Sparkles, Award, Palette, ChefHat, CheckCircle2 } from 'lucide-react';
import { BRAND_INFO, IMAGES } from '../data/pastryData';

export const AboutSection = () => {
  const values = [
    {
      icon: ChefHat,
      title: "Artisanat Pur & Fraîcheur",
      description: "Chaque cake pop et magnum cake est façonné à la main dans notre atelier à Yaoundé, garantissant une fraîcheur irréprochable et des textures ultra-moelleuses.",
    },
    {
      icon: Palette,
      title: "Esthétique Haute Couture",
      description: "Nous transformons le gâteau en bijou gourmand : feuille d'or comestible 24k, fleurs en sucre façonnées pétale par pétale, rubans satin et marbrures délicates.",
    },
    {
      icon: Sparkles,
      title: "Personnalisation Sans Limite",
      description: "Vos couleurs, votre thème, vos prénoms ou votre logo d'entreprise. Nous donnons vie à vos inspirations pour que votre événement ne ressemble à aucun autre.",
    },
  ];

  return (
    <section id="a-propos" className="py-20 sm:py-24 bg-[#FDF5F2]/60 relative border-y border-[#4B2C20]/10">
      
      {/* Subtle Background Flourish */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Heart className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>L'Atelier & La Passion</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            L'Histoire d'AMF Sweet Pops
          </h2>
          
          <p className="text-base sm:text-lg text-[#4B2C20]/80 font-normal leading-relaxed">
            Quand la haute gourmandise rencontre l'art du design et la culture du partage à Yaoundé.
          </p>
        </div>

        {/* Two-Column Story & Founder Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Chef Portrait & Atelier Staging */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Outer Decorative Ring */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-[#FCFAF7]">
                <img
                  src={IMAGES.founder}
                  alt="Alima Mballa Françoise - Fondatrice de AMF Sweet Pops Yaoundé"
                  referrerPolicy="no-referrer"
                  className="w-full h-[420px] sm:h-[480px] object-cover"
                />
                
                {/* Founder Info Overlay */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#4B2C20] via-[#4B2C20]/75 to-transparent p-6 sm:p-7 text-white">
                  <p className="font-serif text-xl sm:text-2xl font-bold text-[#F3E5AB]">
                    {BRAND_INFO.founder}
                  </p>
                  <p className="text-xs sm:text-sm text-[#E8C1C1] font-medium">
                    {BRAND_INFO.role}
                  </p>
                  <p className="text-[11px] text-white/85 font-light mt-1 flex items-center gap-1">
                    <span>🇨🇲 Passionnée par l'art sucré au Cameroun</span>
                  </p>
                </div>
              </div>

              {/* Floating Quote Stamp */}
              <div className="absolute -top-4 -left-4 bg-white border border-[#D4AF37] p-4 rounded-2xl shadow-xl max-w-[210px] hidden sm:block">
                <p className="font-serif italic text-xs text-[#4B2C20] leading-snug">
                  "Chaque bouchée doit être un souvenir précieux et inoubliable."
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Narrative and Brand Philosophy */}
          <div className="lg:col-span-7 space-y-6 text-[#4B2C20]">
            
            <div className="space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4B2C20] leading-snug">
                Un savoir-faire artisanal dédié à la célébration de vos instants précieux
              </h3>
              
              <p className="text-base text-[#4B2C20]/80 leading-relaxed">
                Née d'un amour profond pour la pâtisserie d'art et le souci du détail, 
                <strong className="text-[#4B2C20] font-semibold"> AMF Sweet Pops</strong> est 
                fondée à Yaoundé par <strong className="text-[#4B2C20] font-semibold">Alima Mballa Françoise</strong>. 
                Constatant que les réceptions et moments de fête méritaient des douceurs à la fois spectaculaires, 
                pratiques à déguster et délicieusement raffinées, elle a fait du gâteau sur bâtonnet sa signature exclusive.
              </p>

              <p className="text-base text-[#4B2C20]/80 leading-relaxed">
                Qu'il s'agisse d'un <strong className="text-[#4B2C20]">anniversaire d'enfant</strong> festif, d'un 
                <strong className="text-[#4B2C20]"> mariage somptueux</strong> à Bastos ou d'une surprise romantique livrée à domicile, 
                chaque création est pensée comme une œuvre éphémère. Aucun compromis n'est fait sur la texture : génoises ultra-moelleuses, 
                ganaches onctueuses au vrai chocolat et coques croustillantes qui éclatent sous le palais.
              </p>
            </div>

            {/* Core Commitments Checklist */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2.5 bg-white/70 p-2 rounded-xl border border-[#4B2C20]/5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Ingrédients sélectionnés avec soin</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/70 p-2 rounded-xl border border-[#4B2C20]/5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Design personnalisé selon votre thème</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/70 p-2 rounded-xl border border-[#4B2C20]/5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Emballages cadeaux & coffrets soignés</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/70 p-2 rounded-xl border border-[#4B2C20]/5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Livraison sécurisée partout à Yaoundé</span>
              </div>
            </div>

            {/* Direct WhatsApp Action in About */}
            <div className="pt-4 flex items-center gap-4">
              <a
                href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Bonjour Alima, j\'aimerais discuter d\'un projet de gâteaux personnalisés pour mon événement !')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#4B2C20] border-b-2 border-[#D4AF37] pb-1 hover:text-[#D4AF37] transition-colors"
              >
                <span>Échanger directement avec la créatrice sur WhatsApp</span>
                <span className="text-base">→</span>
              </a>
            </div>

          </div>

        </div>

        {/* 3 Pillars / Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#4B2C20]/10 rounded-2xl p-7 hover:shadow-lg transition-all duration-300 relative group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FDF5F2] border border-[#E8C1C1]/60 flex items-center justify-center text-[#4B2C20] mb-5 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#4B2C20] mb-2">
                  {v.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#4B2C20]/75 leading-relaxed">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
