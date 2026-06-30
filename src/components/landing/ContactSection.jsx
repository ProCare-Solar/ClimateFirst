import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { toast } from 'sonner';

const serviceAreas = [
  'Melbourne CBD', 'Eastern Suburbs', 'Western Suburbs', 'Northern Suburbs',
  'Southern Suburbs', 'Bayside', 'Mornington Peninsula', 'Geelong Region',
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', postcode: '', message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website: '' }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to send request. Please call us directly.');
        return;
      }
      toast.success('Thank you! We\'ll be in touch within 2 hours.');
      setFormData({ name: '', email: '', phone: '', service: '', postcode: '', message: '' });
    } catch {
      toast.error('Something went wrong. Please call 1300 123 456.');
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }));

  return (
    <section id="contact" className="py-20 lg:py-28 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Get In Touch
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
              Request Your Free Quote
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Fill out the form and our team will contact you within 2 hours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <ScrollReveal className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 lg:p-8 border border-border shadow-lg">
              <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name *</label>
                  <Input
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) => update('name', e.target.value)}
                    required
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
                  <Input
                    type="email"
                    placeholder="john@email.com"
                    value={formData.email}
                    onChange={(e) => update('email', e.target.value)}
                    required
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone *</label>
                  <Input
                    type="tel"
                    placeholder="04XX XXX XXX"
                    value={formData.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    required
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Postcode</label>
                  <Input
                    placeholder="3000"
                    value={formData.postcode}
                    onChange={(e) => update('postcode', e.target.value)}
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-foreground mb-1.5 block">Service Required</label>
                <Select value={formData.service} onValueChange={(v) => update('service', v)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="split">Split System Installation</SelectItem>
                    <SelectItem value="ducted">Ducted Air Conditioning</SelectItem>
                    <SelectItem value="reverse">Reverse Cycle System</SelectItem>
                    <SelectItem value="upgrade">AC Replacement/Upgrade</SelectItem>
                    <SelectItem value="commercial">Commercial HVAC</SelectItem>
                    <SelectItem value="service">Servicing & Maintenance</SelectItem>
                    <SelectItem value="rebate">VEU Rebate Enquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                <Textarea
                  placeholder="Tell us about your requirements..."
                  value={formData.message}
                  onChange={(e) => update('message', e.target.value)}
                  rows={4}
                  className="rounded-xl"
                />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full mt-6 bg-gradient-to-r from-primary to-teal-600 hover:from-primary/90 hover:to-teal-600/90 text-white rounded-xl py-6 text-base font-bold shadow-lg"
              >
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Free Quote Request
                  </>
                )}
              </Button>
            </form>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal className="lg:col-span-2" direction="right">
            <div className="space-y-6">
              {/* Contact Cards */}
              {[
                { icon: Phone, title: 'Call Us', detail: '1300 123 456', sub: 'Mon–Sat, 7am–7pm', href: 'tel:1300123456' },
                { icon: Mail, title: 'Email Us', detail: 'info@climatefirst.com.au', sub: 'We reply within 2 hours', href: 'mailto:info@climatefirst.com.au' },
                { icon: MapPin, title: 'Service Area', detail: 'Greater Melbourne & Victoria', sub: 'All suburbs covered' },
                { icon: Clock, title: 'Business Hours', detail: 'Mon–Sat: 7am–7pm', sub: 'Emergency support available' },
              ].map((item) => (
                <div key={item.title} className="bg-card rounded-2xl p-5 border border-border flex items-start gap-4 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                    {item.href ? (
                      <a href={item.href} className="font-heading font-bold text-foreground hover:text-primary transition-colors">
                        {item.detail}
                      </a>
                    ) : (
                      <p className="font-heading font-bold text-foreground">{item.detail}</p>
                    )}
                    <p className="text-sm text-muted-foreground mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}

              {/* Service Areas */}
              <div className="bg-card rounded-2xl p-5 border border-border">
                <p className="font-heading font-bold text-foreground mb-3">Service Areas</p>
                <div className="flex flex-wrap gap-2">
                  {serviceAreas.map((area) => (
                    <span key={area} className="px-3 py-1 rounded-full bg-muted text-sm text-muted-foreground">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}