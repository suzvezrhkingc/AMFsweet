import { useState } from 'react';
import { Sparkles, MessageCircle, Info, ChevronRight, Check } from 'lucide-react';
import { PRODUCTS, BRAND_INFO, FLAVORS, createWhatsAppOrderLink } from '../data/pastryData';
import { Product } from '../types';

interface ProductsSectionProps {
  onSelectProductForQuote: (product: Product) => void;
}

export const ProductsSection = ({ onSelectProductForQuote }: ProductsSectionProps) => {
  const [activeTab, setActiveTab] = useState<'all' | 'cakepops' | 'magnumcakes' | 'signature'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = activeTab === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section id="produits" className="py-20 sm:py-24 bg-[#FCFAF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Nos Spécialités Gourmandes</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Cake Pops & Magnum Cakes
          </h2>

          <p className="text-base sm:text-lg text-[#4B2C20]/80 font-normal leading-relaxed">
            Des recettes fondantes, un chocolat de couverture d'exception et une finition joaillerie adaptée à toutes vos réceptions à Yaoundé.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'all'
                  ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-sm border border-[#D4AF37]/50'
                  : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:border-[#D4AF37]'
              }`}
            >
              Toutes les créations
            </button>
            <button
              onClick={() => setActiveTab('cakepops')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'cakepops'
                  ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-sm border border-[#D4AF37]/50'
                  : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:border-[#D4AF37]'
              }`}
            >
              Cake Pops (500 - 2 000 F)
            </button>
            <button
              onClick={() => setActiveTab('magnumcakes')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'magnumcakes'
                  ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-sm border border-[#D4AF37]/50'
                  : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:border-[#D4AF37]'
              }`}
            >
              Magnum Cakes (800 - 3 000 F)
            </button>
            <button
              onClick={() => setActiveTab('signature')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'signature'
                  ? 'bg-[#4B2C20] text-[#FCFAF7] shadow-sm border border-[#D4AF37]/50'
                  : 'bg-white text-[#4B2C20] border border-[#4B2C20]/15 hover:border-[#D4AF37]'
              }`}
            >
              Coffrets Duos & Écrins
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl border border-[#4B2C20]/10 overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Product Image Stage */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#FDF5F2]">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                  {product.badge && (
                    <span className="px-3.5 py-1 rounded-full bg-[#4B2C20] text-[#F3E5AB] text-[10px] font-serif font-bold uppercase tracking-widest shadow-sm border border-[#D4AF37]/50">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Price Pill */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xs border border-[#4B2C20]/15 px-3.5 py-1.5 rounded-full shadow-md">
                  <span className="font-serif font-bold text-sm text-[#4B2C20]">
                    {product.priceRange}
                  </span>
                </div>
              </div>

              {/* Product Content Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                
                <div className="space-y-3">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4B2C20] group-hover:text-[#2C1810] transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4B2C20]/75 leading-relaxed">
                    {product.description}
                  </p>

                  {/* 4 Variant Price Tiers */}
                  <div className="pt-2 space-y-2 border-t border-[#4B2C20]/10">
                    <p className="text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em]">
                      Variantes & Tarifs unitaires :
                    </p>
                    <div className="space-y-1.5 text-xs text-[#4B2C20]">
                      {product.variants.map((v, idx) => (
                        <div key={idx} className="flex items-center justify-between py-1.5 px-3 rounded-xl bg-[#FCFAF7] border border-[#4B2C20]/5 hover:bg-[#FDF5F2] transition-colors">
                          <span className="font-medium">{v.name}</span>
                          <span className="font-bold text-[#D4AF37]">{v.price.toLocaleString('fr-FR')} FCFA</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons Container */}
                <div className="pt-3 border-t border-[#4B2C20]/10 flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={() => onSelectProductForQuote(product)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-full border border-[#4B2C20]/30 text-xs font-bold uppercase tracking-wider text-[#4B2C20] bg-white hover:bg-[#FDF5F2] transition-colors shadow-2xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Personnaliser</span>
                  </button>

                  <a
                    href={createWhatsAppOrderLink({
                      productName: product.name,
                      quantity: `${product.minOrder} pièces (minimum)`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] text-xs font-bold uppercase tracking-wider transition-all shadow-xs border border-[#D4AF37]/50"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Flavors Banner Bar */}
        <div className="mt-14 bg-white border border-[#4B2C20]/10 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-md space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-[0.2em]">
                Palette de Saveurs Artisanales
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4B2C20]">
                Nos parfums faits maison
              </h3>
              <p className="text-xs sm:text-sm text-[#4B2C20]/75">
                Des génoises fraîches et ganaches montées au vrai chocolat et arômes purs.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 w-full lg:w-auto">
              {FLAVORS.slice(0, 6).map((f) => (
                <div key={f.id} className="bg-[#FCFAF7] p-3 rounded-2xl border border-[#4B2C20]/5 text-xs">
                  <p className="font-bold text-[#4B2C20]">{f.name}</p>
                  <p className="text-[10px] text-[#6B4226] line-clamp-1">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
