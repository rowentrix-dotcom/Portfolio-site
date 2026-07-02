import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactCTA } from '@/components/home/ContactCTA';

export default function Consultation() {
  return (
    <>
      <PageHeader 
        title="Book a Free Consultation" 
        description="Schedule a 30-minute discovery call with our solutions architects to discuss your technical needs."
      />
      <div className="-mt-24 relative z-20">
         <ContactCTA />
      </div>
    </>
  );
}
