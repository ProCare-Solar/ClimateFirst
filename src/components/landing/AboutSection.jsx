import React from 'react';
import { CheckCircle2, MapPin, Leaf, Users, Shield } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const highlights = [
  { icon: MapPin, text: 'Melbourne-based, servicing all of Victoria' },
  { icon: Leaf, text: 'Committed to sustainable energy solutions' },
  { icon: Users, text: 'Customer-first approach with 5-star service' },
  { icon: Shield, text: 'Fully licensed & insured technicians' },
];

export default function AboutSection({ aboutImage }) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-2xl" />
              <img
                src={aboutImage}
                alt="Modern Melbourne living room"
                className="relative rounded-2xl w-full object-cover aspect-[4/3] shadow-2xl"
              />
              {/* Stats overlay */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-border">
                <p className="font-heading font-extrabold text-3xl text-primary">10+</p>
                <p className="text-sm text-muted-foreground font-medium">Years of<br />Excellence</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              About Climate First
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
              Melbourne's Premium Climate Comfort Experts
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Climate First was founded with a simple mission: to help Melbourne homeowners and businesses achieve perfect indoor comfort while reducing their environmental impact.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              We combine cutting-edge energy-efficient technology with expert installation to deliver heating and cooling solutions that save you money and protect the planet. As VEU-accredited installers, we ensure every customer benefits from available government rebates.
            </p>

            <div className="mt-8 space-y-4">
              {highlights.map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{item.text}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}