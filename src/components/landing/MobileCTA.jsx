import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Floating Call Button */}
      <AnimatePresence>
        {visible && (
          <motion.a
            href="tel:1300123456"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="lg:hidden fixed bottom-20 right-4 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center shadow-2xl shadow-primary/40"
            aria-label="Call Climate First"
          >
            <Phone className="w-6 h-6 text-white" />
          </motion.a>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Bar on Mobile */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-border p-3 flex gap-2"
          >
            <a
              href="tel:1300123456"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-foreground text-white font-semibold text-sm"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a
              href="#contact"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-primary to-teal-600 text-white font-semibold text-sm"
            >
              <MessageSquare className="w-4 h-4" /> Free Quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}