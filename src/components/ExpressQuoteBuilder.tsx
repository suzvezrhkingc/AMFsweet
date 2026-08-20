import { useState, useMemo } from 'react';
import { Sparkles, MessageCircle, Calculator, Check, AlertCircle, Calendar, MapPin, Gift, Tag } from 'lucide-react';
import { BRAND_INFO, FLAVORS, DELIVERY_ZONES, PRODUCTS, PACKS } from '../data/pastryData';
import { Product, Pack } from '../types';

interface ExpressQuoteBuilderProps {
  initialProduct?: Product | null;
  initialPack?: Pack | null;
  onClose?: () => void;
  isModal?: boolean;
}

export const ExpressQuoteBuilder = ({
  initialProduct,
  initialPack,
  onClose,
  isModal = false,
}: ExpressQuoteBuilderProps) => {
  // Order Configuration State
  const [orderType, setOrderType] = useState<'item' | 'pack'>(initialPack ? 'pack' : 'item');
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProduct?.id || 'cake-pops-prestige');
  const [selectedVariantIndex, setSelectedVariantIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(initialProduct ? initialProduct.minOrder : 12);
  
  const [selectedPackId, setSelectedPackId] = useState<string>(initialPack?.id || 'pack-surprise-classic');
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>(['Chocolat Noir', 'Vanille Bourbon']);
  const [selectedZoneIndex, setSelectedZoneIndex] = useState<number>(0);
  const [customOccasion, setCustomOccasion] = useState<string>('Anniversaire');
  const [customTheme, setCustomTheme] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('');
  const [wantsGiftBox, setWantsGiftBox] = useState<boolean>(true);

  const currentProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const currentPack = PACKS.find((p) => p.id === selectedPackId) || PACKS[1];
  const currentZone = DELIVERY_ZONES[selectedZoneIndex] || DELIVERY_ZONES[0];

  // Flavor toggle
  const toggleFlavor = (flavorName: string) => {
    if (selectedFlavors.includes(flavorName)) {
      if (selectedFlavors.length > 1) {
        setSelectedFlavors(selectedFlavors.filter((f) => f !== flavorName));
      }
    } else {
      if (selectedFlavors.length < 3) {
        setSelectedFlavors([...selectedFlavors, flavorName]);
      }
    }
  };

  // Price Calculation Math
  const calculation = useMemo(() => {
    let subtotal = 0;

    if (orderType === 'pack') {
      subtotal = currentPack.price;
    } else {
      const variant = currentProduct.variants[selectedVariantIndex] || currentProduct.variants[0];
      const unitPrice = variant.price;
      subtotal = unitPrice * Math.max(quantity, currentProduct.minOrder);
    }

    const deliveryFee = currentZone.fee;
    const giftBoxFee = wantsGiftBox && orderType === 'item' ? 1000 : 0;
    const total = subtotal + deliveryFee + giftBoxFee;

    return {
      subtotal,
      deliveryFee,
      giftBoxFee,
      total,
    };
  }, [orderType, currentPack, currentProduct, selectedVariantIndex, quantity, currentZone, wantsGiftBox]);

  // Generate the formatted WhatsApp message
  const handleSendWhatsApp = () => {
    const itemDetails =
      orderType === 'pack'
        ? `🎁 Formule Pack : ${currentPack.title} (${currentPack.pieces}) - ${currentPack.price.toLocaleString('fr-FR')} FCFA`
        : `🧁 Création : ${currentProduct.name} - Finition: ${currentProduct.variants[selectedVariantIndex]?.name} (${quantity} pièces)`;

    const lines = [
      '✨ *NOUVELLE DEMANDE DE COMMANDE AMF SWEET POPS* ✨',
      '────────────────────────────',
      itemDetails,
      `🍓 *Saveurs* : ${selectedFlavors.join(', ')}`,
      `🎉 *Occasion / Thème* : ${customOccasion} ${customTheme ? `(${customTheme})` : ''}`,
      `📅 *Date de livraison souhaitée* : ${eventDate || 'À convenir'}`,
      `📍 *Quartier / Livraison* : ${currentZone.name} (+${currentZone.fee.toLocaleString('fr-FR')} FCFA)`,
      orderType === 'item' && wantsGiftBox ? '🎀 *Option* : Coffret cadeau rubané (+1 000 FCFA)' : '',
      '────────────────────────────',
      `💰 *Montant estimé total* : ~${calculation.total.toLocaleString('fr-FR')} FCFA`,
      '────────────────────────────',
      'Bonjour Alima, pouvez-vous me confirmer la disponibilité pour cette commande à Yaoundé ? Merci !',
    ].filter(Boolean);

    const fullUrl = `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(fullUrl, '_blank');
  };

  return (
    <section id="simulateur" className="py-20 sm:py-24 bg-[#FCFAF7] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Estimation Instantanée en FCFA</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Simulateur de Devis & Commande Express
          </h2>

          <p className="text-base text-[#4B2C20]/80 font-normal leading-relaxed">
            Configurez vos douceurs selon vos goûts, découvrez le montant estimé et transmettez votre commande en 1 clic sur WhatsApp.
          </p>
        </div>

        {/* Main Interactive Calculator Card */}
        <div className="bg-white rounded-3xl border border-[#4B2C20]/10 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left / Form Configuration (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#4B2C20]/10">
            
            {/* Step 1: Mode Selection (À la pièce ou Pack) */}
            <div className="space-y-3">
              <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em]">
                1. Type de Commande
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setOrderType('item')}
                  className={`py-3 px-4 rounded-2xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-center gap-2 ${
                    orderType === 'item'
                      ? 'bg-[#4B2C20] text-[#FCFAF7] border-[#D4AF37]/50 shadow-sm'
                      : 'bg-[#FCFAF7] text-[#4B2C20] border-[#4B2C20]/10 hover:border-[#D4AF37]'
                  }`}
                >
                  <span>À la Pièce (Sur-mesure)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('pack')}
                  className={`py-3 px-4 rounded-2xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-center gap-2 ${
                    orderType === 'pack'
                      ? 'bg-[#4B2C20] text-[#FCFAF7] border-[#D4AF37]/50 shadow-sm'
                      : 'bg-[#FCFAF7] text-[#4B2C20] border-[#4B2C20]/10 hover:border-[#D4AF37]'
                  }`}
                >
                  <Gift className="w-4 h-4 text-[#D4AF37]" />
                  <span>Formule Pack Clé-en-main</span>
                </button>
              </div>
            </div>

            {/* Step 2: Item or Pack Selection */}
            {orderType === 'item' ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em]">
                    2. Choix du Produit
                  </label>
                  <select
                    value={selectedProductId}
                    onChange={(e) => {
                      setSelectedProductId(e.target.value);
                      setSelectedVariantIndex(0);
                    }}
                    className="w-full bg-[#FCFAF7] border border-[#4B2C20]/15 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#4B2C20] font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    {PRODUCTS.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.name} ({prod.priceRange})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Variant Selection */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em]">
                    Finition & Décoration :
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentProduct.variants.map((variant, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedVariantIndex(idx)}
                        className={`p-3 rounded-xl text-left border transition-all text-xs ${
                          selectedVariantIndex === idx
                            ? 'bg-[#FDF5F2] border-[#4B2C20] text-[#4B2C20] font-bold'
                            : 'bg-[#FCFAF7] border-[#4B2C20]/10 text-[#4B2C20]/80 hover:bg-[#FDF5F2]'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-[#4B2C20]">{variant.name}</span>
                          <span className="text-[#D4AF37] font-bold">{variant.price.toLocaleString('fr-FR')} F</span>
                        </div>
                        <p className="text-[10px] text-[#6B4226] line-clamp-1">{variant.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity input */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em]">
                    <span>Quantité : {quantity} pièces</span>
                    <span className="text-[11px] text-[#4B2C20]/70 font-normal">
                      Min. {currentProduct.minOrder} pièces
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min={currentProduct.minOrder}
                      max={100}
                      step={2}
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="flex-1 accent-[#4B2C20] cursor-pointer"
                    />
                    <input
                      type="number"
                      min={currentProduct.minOrder}
                      max={300}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(currentProduct.minOrder, Number(e.target.value)))}
                      className="w-20 bg-[#FCFAF7] border border-[#4B2C20]/20 rounded-xl px-2.5 py-1.5 text-center text-sm font-bold text-[#4B2C20]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em]">
                  2. Sélection du Pack
                </label>
                <div className="space-y-2">
                  {PACKS.map((pk) => (
                    <button
                      key={pk.id}
                      type="button"
                      onClick={() => setSelectedPackId(pk.id)}
                      className={`w-full p-3.5 rounded-2xl text-left border transition-all flex items-center justify-between gap-3 text-xs sm:text-sm ${
                        selectedPackId === pk.id
                          ? 'bg-[#FDF5F2] border-[#4B2C20] text-[#4B2C20] shadow-xs'
                          : 'bg-[#FCFAF7] border-[#4B2C20]/10 text-[#4B2C20]/80 hover:bg-[#FDF5F2]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#4B2C20]">{pk.title}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-[#6B4226] border border-[#4B2C20]/10">
                            {pk.pieces}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#6B4226] mt-0.5 line-clamp-1">{pk.description}</p>
                      </div>
                      <span className="font-serif font-bold text-sm text-[#4B2C20] shrink-0">
                        {pk.price.toLocaleString('fr-FR')} FCFA
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Flavors selection */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em]">
                  3. Saveurs (jusqu'à 3 choix)
                </label>
                <span className="text-[11px] text-[#6B4226]">
                  Sélectionné : {selectedFlavors.length}/3
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {FLAVORS.map((flavor) => {
                  const isSelected = selectedFlavors.includes(flavor.name);
                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={() => toggleFlavor(flavor.name)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#4B2C20] text-[#FCFAF7] border-[#D4AF37]/50'
                          : 'bg-[#FCFAF7] text-[#4B2C20] border-[#4B2C20]/15 hover:border-[#D4AF37]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-[#D4AF37]" />}
                      <span>{flavor.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Event Date & Theme */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em] mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Date Souhaitée
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-[#FCFAF7] border border-[#4B2C20]/20 rounded-xl px-3 py-2 text-xs text-[#4B2C20] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em] mb-1">
                  Occasion & Thème (Optionnel)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Anniversaire 5 ans Rose & Or"
                  value={customTheme}
                  onChange={(e) => setCustomTheme(e.target.value)}
                  className="w-full bg-[#FCFAF7] border border-[#4B2C20]/20 rounded-xl px-3 py-2 text-xs text-[#4B2C20] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>
            </div>

            {/* Step 5: Delivery Zone in Yaoundé */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-[#6B4226] uppercase tracking-[0.2em] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                Quartier de Livraison à Yaoundé
              </label>
              <select
                value={selectedZoneIndex}
                onChange={(e) => setSelectedZoneIndex(Number(e.target.value))}
                className="w-full bg-[#FCFAF7] border border-[#4B2C20]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#4B2C20] font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                {DELIVERY_ZONES.map((zone, idx) => (
                  <option key={idx} value={idx}>
                    {zone.name} (+{zone.fee.toLocaleString('fr-FR')} FCFA) — {zone.sectors.slice(0, 3).join(', ')}...
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Right / Live Order Summary & WhatsApp Push (5 cols) */}
          <div className="lg:col-span-5 bg-[#FCFAF7] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#4B2C20]/10 pb-3">
                <span className="font-serif font-bold text-lg text-[#4B2C20]">
                  Récapitulatif Estimatif
                </span>
                <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-white text-[#6B4226] border border-[#4B2C20]/10 font-bold">
                  Yaoundé
                </span>
              </div>

              {/* Item Summary line */}
              <div className="space-y-3 text-xs text-[#4B2C20]">
                <div className="flex justify-between items-start">
                  <span className="font-medium text-[#4B2C20]/80">
                    {orderType === 'pack'
                      ? currentPack.title
                      : `${currentProduct.name} (${quantity} pcs)`}
                  </span>
                  <span className="font-bold text-[#4B2C20]">
                    {calculation.subtotal.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>

                {orderType === 'item' && (
                  <div className="text-[11px] text-[#6B4226] pl-2 border-l-2 border-[#D4AF37]">
                    Finition : {currentProduct.variants[selectedVariantIndex]?.name}
                  </div>
                )}

                <div className="flex justify-between items-center text-[#4B2C20]/80">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D4AF37]" />
                    Livraison ({currentZone.name.split(':')[0]})
                  </span>
                  <span className="font-bold text-[#4B2C20]">
                    {calculation.deliveryFee.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>

                <div className="pt-2 border-t border-[#4B2C20]/10">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#6B4226] mb-1">Saveurs sélectionnées :</p>
                  <p className="text-xs text-[#4B2C20]">{selectedFlavors.join(' • ')}</p>
                </div>
              </div>

              {/* Total Calculation Display Box */}
              <div className="bg-white border-2 border-[#D4AF37] rounded-2xl p-5 shadow-sm text-center space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B4226]">
                  Total Estimé de la Commande
                </span>
                <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#4B2C20]">
                  {calculation.total.toLocaleString('fr-FR')}{' '}
                  <span className="text-base font-bold text-[#D4AF37]">FCFA</span>
                </div>
                <p className="text-[10px] text-[#6B4226]">
                  Acompte de réservation : {(calculation.total * 0.5).toLocaleString('fr-FR')} FCFA (OM / MoMo)
                </p>
              </div>

              <div className="flex items-start gap-2 text-[11px] text-[#6B4226] bg-white/70 p-3 rounded-xl border border-[#4B2C20]/10">
                <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  Ce montant est une estimation indicative. Alima vérifiera les détails thématiques spécifiques sur WhatsApp avant validation finale.
                </span>
              </div>
            </div>

            {/* Main Action Button to send on WhatsApp */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="w-full py-4 px-6 rounded-full bg-[#4B2C20] hover:bg-[#2C1810] text-[#FCFAF7] border border-[#D4AF37]/50 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-md hover:shadow-xl transition-all hover:scale-102 active:scale-98"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>Transmettre sur WhatsApp</span>
              </button>

              <p className="text-center text-[10px] uppercase font-bold tracking-wider text-[#6B4226]">
                Lien direct sécurisé vers <strong>+237 698 943 107</strong>
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
