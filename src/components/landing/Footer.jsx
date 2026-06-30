import React from 'react';
import { Leaf, Phone, Mail, MapPin } from 'lucide-react';

const footerNav = {
  Services: [
    { label: 'Split System Installation', href: '#services' },
    { label: 'Ducted Air Conditioning', href: '#services' },
    { label: 'Reverse Cycle Systems', href: '#services' },
    { label: 'AC Upgrades', href: '#services' },
    { label: 'Commercial HVAC', href: '#services' },
    { label: 'Servicing & Maintenance', href: '#services' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Process', href: '#process' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Service Areas', href: '#contact' },
  ],
  Support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Get a Quote', href: '#contact' },
    { label: 'VEU Rebates', href: '#rebates' },
    { label: 'Emergency Service', href: 'tel:1300001817' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Climate <span className="text-secondary">First</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Melbourne&apos;s trusted experts in energy-efficient air conditioning solutions. VEU-accredited installers delivering premium comfort.
            </p>
            <div className="space-y-2">
              <a href="tel:1300001817" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm">
                <Phone className="w-4 h-4" /> 1300 001 817
              </a>
              <a href="mailto:info@climatefirst.com.au" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm">
                <Mail className="w-4 h-4" /> info@climatefirst.com.au
              </a>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4 shrink-0" /> Melbourne, Victoria, Australia
              </div>
            </div>
          </div>

          {Object.entries(footerNav).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-bold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/50 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Climate First. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="mailto:info@climatefirst.com.au" className="text-white/40 hover:text-white/70 text-sm transition-colors">
              Privacy Enquiries
            </a>
            <a href="#contact" className="text-white/40 hover:text-white/70 text-sm transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
