import { useState } from 'react';
import { Sparkles, Camera, X, ExternalLink, MessageCircle } from 'lucide-react';
import { GALLERY_ITEMS, BRAND_INFO } from '../data/pastryData';
import { GalleryItem } from '../types';

export const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'Toutes les photos' },
    { id: 'mariage', label: 'Mariages & Dots' },
    { id: 'anniversaire', label: 'Anniversaires' },
    { id: 'babyshower', label: 'Baby Showers' },
    { id: 'cadeaux', label: 'Coffrets Cadeaux' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="galerie" className="py-20 sm:py-24 bg-[#FDF5F2]/50 relative border-t border-[#4B2C20]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Portfolio & Réalisations</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Galerie de Nos Créations
          </h2>

          <p className="text-base sm:text-lg text-[#4B2C20]/80 font-normal leading-relaxed">
            Découvrez quelques-unes de nos réalisations pour des réceptions prestigieuses et des moments d'émotion à Yaoundé.
          </p>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-sm border border-[#D4AF37]/50'
                    : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:border-[#D4AF37]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white border border-[#4B2C20]/10 shadow-sm hover:shadow-2xl transition-all duration-300 h-80"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#4B2C20]/95 via-[#4B2C20]/45 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F3E5AB]">
                  {item.categoryLabel}
                </span>
                <h4 className="font-serif text-lg font-bold mt-0.5 text-[#FCFAF7]">
                  {item.title}
                </h4>
                <p className="text-xs text-white/85 line-clamp-2 mt-1 font-light">
                  {item.description}
                </p>
                <div className="pt-2 flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold">
                  <span>Agrandir</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Follow Callout */}
        <div className="mt-12 text-center">
          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4B2C20] bg-white border border-[#4B2C20]/15 hover:bg-[#FDF5F2] px-6 py-3.5 rounded-full transition-colors shadow-2xs"
          >
            <span>Voir plus de photos & vidéos exclusives sur Instagram <strong>{BRAND_INFO.instagram}</strong></span>
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
          </a>
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#4B2C20]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FCFAF7] max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37] relative"
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#4B2C20]/75 text-white flex items-center justify-center hover:bg-[#4B2C20] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-80 sm:h-96 w-full bg-[#4B2C20]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
                  {lightboxItem.categoryLabel}
                </span>
                <span className="text-xs text-[#6B4226]">Yaoundé, Cameroun</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#4B2C20]">
                {lightboxItem.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#4B2C20]/80">
                {lightboxItem.description}
              </p>

              <div className="pt-3 flex items-center justify-between border-t border-[#4B2C20]/10">
                <a
                  href={`${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(`Bonjour Alima, j'ai vu la création "${lightboxItem.title}" dans votre galerie et j'aimerais le même style pour mon événement !`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] border border-[#D4AF37]/50 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Commander ce style sur WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
