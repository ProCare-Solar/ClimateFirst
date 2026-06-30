import React from 'react';
import ScrollReveal from './ScrollReveal';

const brands = ['Daikin', 'Mitsubishi Electric', 'Fujitsu', 'Panasonic', 'LG', 'Samsung', 'ActronAir'];

function BrandLogo({ name }) {
  return (
    <div className="flex items-center justify-center px-8 lg:px-12 py-4 grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-500 cursor-default select-none shrink-0">
      <span className="font-heading font-bold text-xl lg:text-2xl text-foreground whitespace-nowrap tracking-tight">
        {name}
      </span>
    </div>
  );
}

export default function BrandsMarquee() {
  return (
    <section className="py-16 lg:py-20 bg-muted/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-10">
            Premium Brands We Install
          </p>
        </ScrollReveal>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-muted/50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-muted/50 to-transparent z-10" />
        
        <div className="flex animate-marquee">
          {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
            <BrandLogo key={`${brand}-${i}`} name={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}