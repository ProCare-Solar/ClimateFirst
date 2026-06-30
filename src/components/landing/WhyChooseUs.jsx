import React from 'react';
import { Leaf, Award, Wrench, Zap } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const features = [
  {
    icon: Leaf,
    title: 'Energy Efficient Solutions',
    description: 'Reduce your carbon footprint and energy bills with our high-efficiency systems rated for Australian conditions.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Award,
    title: 'Government Rebate Assistance',
    description: 'We handle the entire VEU rebate process for you, ensuring you get maximum savings on your installation.',
    gradient: 'from-sky-400 to-blue-500',
  },
  {
    icon: Wrench,
    title: 'Premium Brands Installed',
    description: 'We exclusively install top-tier brands like Daikin, Mitsubishi, and Fujitsu for lasting performance.',
    gradient: 'from-teal-500 to-emerald-600',
  },
  {
    icon: Zap,
    title: 'Fast & Reliable Service',
    description: 'From consultation to installation in as little as 48 hours. We value your time and comfort.',
    gradient: 'from-amber-400 to-orange-500',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Why Climate First
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
              Why Choose Climate First
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Melbourne's most trusted air conditioning specialists delivering premium comfort solutions.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.1}>
              <div className="group relative bg-card rounded-2xl p-7 border border-border hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 h-full">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}