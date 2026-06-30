import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2, DollarSign, FileCheck, Home, Thermometer, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const steps = [
  { step: '01', title: 'Check Eligibility', description: 'Confirm your Victorian home qualifies for VEU rebates.', icon: FileCheck },
  { step: '02', title: 'Choose Your System', description: 'Select from our range of energy-efficient air conditioners.', icon: Thermometer },
  { step: '03', title: 'We Handle Paperwork', description: 'Our team processes all rebate documentation for you.', icon: Home },
  { step: '04', title: 'Save Thousands', description: 'Enjoy your new system with significant savings applied.', icon: DollarSign },
];

const eligibility = [
  'Victorian residential property',
  'Existing dwelling (not new build)',
  'Replacing an inefficient system',
  'System must meet energy ratings',
  'Installation by VEU-accredited installer',
  'Valid electricity account',
];

export default function RebateSection() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="rebates" className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4">
              VEU Rebates
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
              Claim Available Victorian Energy Rebates
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Save thousands on your new air conditioning system through the Victorian Energy Upgrades program.
            </p>
          </div>
        </ScrollReveal>

        {/* Savings Cards */}
        <ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {[
              { amount: '$1,000+', label: 'Average Rebate Value', sub: 'Per eligible system' },
              { amount: '40%', label: 'Energy Savings', sub: 'Compared to old units' },
              { amount: '5,000+', label: 'Melbourne Installs', sub: 'Happy customers' },
            ].map((card) => (
              <div key={card.label} className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 text-center border border-primary/10">
                <p className="font-heading font-extrabold text-4xl text-primary">{card.amount}</p>
                <p className="font-heading font-bold text-foreground mt-2">{card.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{card.sub}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, i) => (
            <ScrollReveal key={step.step} delay={i * 0.1}>
              <div className="relative bg-card rounded-2xl p-6 border border-border hover:border-primary/20 hover:shadow-lg transition-all duration-500 h-full">
                <span className="text-5xl font-heading font-extrabold text-primary/10 absolute top-4 right-4">
                  {step.step}
                </span>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Eligibility Checklist */}
        <ScrollReveal>
          <div className="bg-gradient-to-br from-primary to-teal-700 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="font-heading font-extrabold text-2xl lg:text-3xl text-white mb-4">
                Am I Eligible?
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {eligibility.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                    <span className="text-white/90 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <Button
                onClick={() => scrollTo('#contact')}
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-6 text-base font-bold shadow-2xl"
              >
                Check My Eligibility
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}