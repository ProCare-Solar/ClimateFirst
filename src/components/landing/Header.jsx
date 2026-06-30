import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Air Conditioning', href: '#services' },
  { label: 'Rebates', href: '#rebates' },
  { label: 'Services', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

function BrandLogo({ className = '' }) {
  return (
    <span className={`font-heading font-bold text-xl tracking-tight ${className}`}>
      Climate <span className="text-secondary">First</span>
    </span>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const linkClass = scrolled
    ? 'text-foreground/70 hover:text-foreground hover:bg-muted'
    : 'text-white/80 hover:text-white hover:bg-white/10';

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <a href="#home" className="flex items-center gap-2 group" aria-label="Climate First home">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <BrandLogo className={scrolled ? 'text-foreground' : 'text-white'} />
            </a>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${linkClass}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:1300123456" className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                scrolled ? 'text-foreground' : 'text-white'
              }`}>
                <Phone className="w-4 h-4" />
                1300 123 456
              </a>
              <Button
                asChild
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white rounded-full px-6 shadow-lg shadow-primary/25"
              >
                <a href="#contact">Get Free Quote</a>
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-foreground' : 'text-white'}`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-20"
          >
            <nav className="px-6 py-4 space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className="block w-full text-left px-4 py-3 rounded-xl text-lg font-medium text-foreground hover:bg-muted transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 space-y-3">
                <a href="tel:1300123456" className="flex items-center gap-2 px-4 py-3 text-lg font-semibold text-primary">
                  <Phone className="w-5 h-5" /> 1300 123 456
                </a>
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-primary to-primary/90 text-white rounded-full py-6 text-lg shadow-lg"
                >
                  <a href="#contact" onClick={closeMobile}>Get Free Quote</a>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
