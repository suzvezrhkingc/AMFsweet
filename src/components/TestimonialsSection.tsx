import { Star, Heart, Quote, Sparkles, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../data/pastryData';

export const TestimonialsSection = () => {
  return (
    <section id="temoignages" className="py-20 sm:py-24 bg-[#FCFAF7] relative border-t border-[#4B2C20]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#4B2C20]/10 text-[#6B4226] text-xs font-bold uppercase tracking-[0.2em] shadow-2xs">
            <Heart className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Retours d'Expérience</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B2C20]">
            Ce que disent nos clients
          </h2>

          <p className="text-base sm:text-lg text-[#4B2C20]/80 font-normal leading-relaxed">
            La satisfaction de nos gourmands et des familles de Yaoundé est notre plus belle récompense.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border border-[#4B2C20]/10 rounded-3xl p-7 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 relative group"
            >
              <Quote className="w-8 h-8 text-[#E8C1C1]/60 absolute top-6 right-6 pointer-events-none" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-[#4B2C20]/90 leading-relaxed italic">
                  "{testimonial.comment}"
                </p>
              </div>

              {/* Author Details */}
              <div className="pt-6 mt-6 border-t border-[#4B2C20]/10 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#4B2C20] text-[#F3E5AB] font-serif font-bold text-sm flex items-center justify-center border border-[#D4AF37] shrink-0">
                  {testimonial.avatarInitials}
                </div>

                <div className="space-y-0.5">
                  <h4 className="font-serif font-bold text-sm text-[#4B2C20]">
                    {testimonial.name}
                  </h4>
                  <p className="text-[11px] text-[#6B4226] font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D4AF37]" />
                    {testimonial.location}
                  </p>
                  <p className="text-[10px] text-[#4B2C20]/60">
                    {testimonial.occasion}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-14 pt-8 border-t border-[#4B2C20]/10 flex flex-wrap items-center justify-around gap-6 text-center text-xs text-[#4B2C20] font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>+150 Événements & Mariages sublimés</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#D4AF37]" />
            <span>99.8% de Clients Comblés à Yaoundé</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-[#D4AF37]" />
            <span>Note Moyenne 5/5 sur WhatsApp</span>
          </div>
        </div>

      </div>
    </section>
  );
};
