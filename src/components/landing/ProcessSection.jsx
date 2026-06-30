import React from 'react';
import { Phone, ClipboardCheck, Hammer, HeartHandshake } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const steps = [
  {
    icon: Phone,
    title: 'Free Consultation',
    description: 'Tell us about your space and comfort needs. We provide expert advice and transparent quotes.',
    gradient: 'from-sky-400 to-blue-500',
  },
  {
    icon: ClipboardCheck,
    title: 'Site Assessment',
    description: 'Our technician visits your property to design the perfect system for your home or business.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Hammer,
    title: 'Professional Installation',
    description: 'Licensed installers complete your setup with meticulous attention to detail and cleanliness.',
    gradient: 'from-teal-500 to-emerald-600',
  },
  {
    icon: HeartHandshake,
    title: 'Ongoing Support',
    description: 'Enjoy peace of mind with our warranty, maintenance plans, and responsive customer support.',
    gradient: 'from-amber-400 to-orange-500',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              How It Works
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
              Simple 4-Step Process
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              From first contact to ongoing comfort, we make it seamless.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />

          {steps.map((step, i) => (
            <ScrollReveal key={step.title} delay={i * 0.12}>
              <div className="relative text-center group">
                <div className="relative z-10 mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-background to-muted border-2 border-border group-hover:border-primary/30 flex items-center justify-center mb-6 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-primary/10">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                    <step.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <span className="text-xs font-bold text-primary/50 uppercase tracking-widest">
                  Step {i + 1}
                </span>
                <h3 className="font-heading font-bold text-lg text-foreground mt-2 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}