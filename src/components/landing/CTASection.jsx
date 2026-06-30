import React from 'react';
import { Button } from '@/components/ui/button';
import { Phone, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function CTASection() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-foreground via-gray-900 to-gray-800" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-6xl text-white tracking-tight leading-tight">
            Ready to Upgrade Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-emerald-300">
              Home Comfort?
            </span>
          </h2>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
            Join thousands of Melbourne homeowners who trust Climate First for their heating and cooling needs. Get a free, no-obligation quote today.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Button
              onClick={() => scrollTo('#contact')}
              size="lg"
              className="bg-gradient-to-r from-primary to-teal-600 hover:from-primary/90 hover:to-teal-600/90 text-white rounded-full px-10 py-7 text-lg font-bold shadow-2xl shadow-primary/30"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/20 text-white bg-white/5 hover:bg-white/10 hover:text-white rounded-full px-10 py-7 text-lg font-bold"
            >
              <a href="tel:1300001817">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}