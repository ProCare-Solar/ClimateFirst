import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Shield, Award, Clock, Star, Zap, BadgeCheck, Users } from 'lucide-react';

const trustBadges = [
  { icon: BadgeCheck, label: 'VEU Approved' },
  { icon: Shield, label: 'Licensed Installers' },
  { icon: Clock, label: 'Fast Installation' },
  { icon: Star, label: '5-Star Service' },
];

const floatingCards = [
  { icon: Zap, text: 'Save on energy bills', color: 'from-emerald-500 to-teal-600' },
  { icon: Award, text: 'Government rebates available', color: 'from-sky-400 to-blue-500' },
  { icon: Users, text: 'Installed by professionals', color: 'from-teal-500 to-emerald-600' },
];

export default function HeroSection({ heroImage }) {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Modern Melbourne home with air conditioning" className="w-full h-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Melbourne's Trusted HVAC Experts
              </div>

              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight tracking-tight">
                Energy Efficient{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-emerald-300">
                  Heating & Cooling
                </span>{' '}
                for Melbourne Homes
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-lg font-body leading-relaxed">
                Premium air conditioning installations with VEU rebates available. Save money while staying comfortable all year round.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Button
                onClick={() => scrollTo('#contact')}
                size="lg"
                className="bg-gradient-to-r from-primary to-teal-600 hover:from-primary/90 hover:to-teal-600/90 text-white rounded-full px-8 py-6 text-base font-semibold shadow-2xl shadow-primary/30"
              >
                Get Free Quote
              </Button>
              <Button
                onClick={() => scrollTo('#rebates')}
                size="lg"
                variant="outline"
                className="border-white/30 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:text-white rounded-full px-8 py-6 text-base font-semibold"
              >
                Check Rebate
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              className="flex flex-wrap gap-4 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2 text-white/70">
                  <badge.icon className="w-4 h-4 text-secondary" />
                  <span className="text-sm font-medium">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Floating Cards */}
          <div className="hidden lg:flex flex-col gap-4 items-end">
            {floatingCards.map((card, i) => (
              <motion.div
                key={card.text}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 flex items-center gap-4 max-w-xs hover:bg-white/15 transition-all duration-300 group cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">{card.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}