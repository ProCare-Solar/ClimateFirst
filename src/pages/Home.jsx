import React from 'react';
import Header from '../components/landing/Header';
import HeroSection from '../components/landing/HeroSection';
import WhyChooseUs from '../components/landing/WhyChooseUs';
import ServicesSection from '../components/landing/ServicesSection';
import RebateSection from '../components/landing/RebateSection';
import BrandsMarquee from '../components/landing/BrandsMarquee';
import ProcessSection from '../components/landing/ProcessSection';
import AboutSection from '../components/landing/AboutSection';
import ReviewsSection from '../components/landing/ReviewsSection';
import CTASection from '../components/landing/CTASection';
import ContactSection from '../components/landing/ContactSection';
import Footer from '../components/landing/Footer';
import MobileCTA from '../components/landing/MobileCTA';

const HERO_IMAGE = 'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/d9915528a_generated_d2f75a1c.png';
const ABOUT_IMAGE = 'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/a418539bf_generated_4fcfc8fc.png';

const SERVICE_IMAGES = [
  'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/2a21c2c01_generated_75d973b5.png',
  'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/31fff9367_generated_35ec2f9f.png',
  'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/b9078ba82_generated_c370dcb4.png',
  'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/48be2de4f_generated_a2d52aaa.png',
  'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/4d8da1c81_generated_416cecec.png',
  'https://media.base44.com/images/public/6a15e718d5fe3bc1038073d9/26da33f83_generated_950c68ab.png',
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Header />
      <main>
        <HeroSection heroImage={HERO_IMAGE} />
        <WhyChooseUs />
        <ServicesSection serviceImages={SERVICE_IMAGES} />
        <RebateSection />
        <BrandsMarquee />
        <ProcessSection />
        <AboutSection aboutImage={ABOUT_IMAGE} />
        <ReviewsSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}