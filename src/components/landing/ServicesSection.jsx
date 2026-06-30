import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from './ScrollReveal';

const services = [
  {
    title: 'Split System Installation',
    description: 'Premium wall-mounted split systems for efficient room-by-room comfort. Perfect for bedrooms, living areas, and offices.',
    imageIndex: 0,
  },
  {
    title: 'Ducted Air Conditioning',
    description: 'Whole-home comfort with concealed ducted systems. Zone control for ultimate flexibility and energy savings.',
    imageIndex: 1,
  },
  {
    title: 'Reverse Cycle Heating & Cooling',
    description: 'Year-round comfort with energy-efficient reverse cycle technology. Heat in winter, cool in summer.',
    imageIndex: 2,
  },
  {
    title: 'Air Conditioning Upgrades',
    description: 'Replace your old, inefficient system with a modern unit and save up to 40% on energy bills.',
    imageIndex: 3,
  },
  {
    title: 'Commercial HVAC',
    description: 'Complete climate solutions for offices, retail, and commercial spaces. Custom designed for your business.',
    imageIndex: 4,
  },
  {
    title: 'Servicing & Maintenance',
    description: 'Keep your system running at peak performance with regular professional maintenance and servicing.',
    imageIndex: 5,
  },
];

export default function ServicesSection({ serviceImages }) {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Our Services
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
              Complete Heating & Cooling Solutions
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              From installation to maintenance, we deliver premium comfort for every space.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.08}>
              <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={serviceImages[service.imageIndex]}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <Button
                    onClick={() => scrollTo('#contact')}
                    variant="ghost"
                    className="mt-4 w-fit p-0 h-auto text-primary font-semibold hover:bg-transparent group/btn"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}