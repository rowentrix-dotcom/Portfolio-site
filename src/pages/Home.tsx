import React from 'react';
import { Hero } from '@/components/home/Hero';
import { Services } from '@/components/home/Services';
import { TechStack } from '@/components/home/TechStack';
import { Portfolio } from '@/components/home/Portfolio';
import { Process } from '@/components/home/Process';
import { Testimonials } from '@/components/home/Testimonials';
import { ContactCTA } from '@/components/home/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
