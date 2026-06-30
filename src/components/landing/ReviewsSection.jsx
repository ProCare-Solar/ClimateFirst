import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from './ScrollReveal';

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Toorak, Melbourne',
    rating: 5,
    text: 'Climate First installed a Daikin split system in our home. The team was professional, punctual, and incredibly clean. We saved over $1,200 with the VEU rebate. Highly recommend!',
  },
  {
    name: 'James P.',
    location: 'Brighton, Melbourne',
    rating: 5,
    text: 'We had ducted air conditioning installed throughout our 4-bedroom home. The quality of workmanship was outstanding. The team handled all the rebate paperwork too.',
  },
  {
    name: 'Lisa & Tom K.',
    location: 'South Yarra, Melbourne',
    rating: 5,
    text: 'Best decision we made this summer. The Mitsubishi reverse cycle system keeps our home comfortable year-round. The installation was fast and the price was very competitive.',
  },
  {
    name: 'David W.',
    location: 'Hawthorn, Melbourne',
    rating: 5,
    text: 'Fantastic service from start to finish. The consultation was thorough, the installation was quick, and the follow-up support has been excellent. 5 stars!',
  },
  {
    name: 'Maria C.',
    location: 'Camberwell, Melbourne',
    rating: 5,
    text: 'We upgraded our old unit through Climate First and the difference is incredible. Our energy bills have dropped significantly. The team was so helpful with the government rebate process.',
  },
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const next = () => {
    setAutoPlay(false);
    setCurrent((prev) => (prev + 1) % reviews.length);
  };
  const prev = () => {
    setAutoPlay(false);
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Customer Reviews
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
              Trusted by Melbourne Homeowners
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-muted-foreground font-medium">4.9/5 from 200+ reviews</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative max-w-3xl mx-auto">
            <div className="bg-card rounded-3xl p-8 lg:p-12 border border-border shadow-lg relative overflow-hidden">
              <Quote className="absolute top-6 right-6 w-16 h-16 text-primary/5" />

              <div className="flex mb-4">
                {[...Array(reviews[current].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-lg lg:text-xl text-foreground leading-relaxed font-body min-h-[100px]">
                "{reviews[current].text}"
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center text-white font-bold text-lg">
                  {reviews[current].name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">{reviews[current].name}</p>
                  <p className="text-sm text-muted-foreground">{reviews[current].location}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button onClick={prev} variant="outline" size="icon" className="rounded-full">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setAutoPlay(false); setCurrent(i); }}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === current ? 'bg-primary w-8' : 'bg-border'
                    }`}
                  />
                ))}
              </div>
              <Button onClick={next} variant="outline" size="icon" className="rounded-full">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}