import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactCTA } from '@/components/home/ContactCTA';

export default function Contact() {
  return (
    <>
      <PageHeader 
        title="Contact Us" 
        description="Our technical team is ready to discuss your next big project."
      />
      <ContactCTA />
    </>
  );
}
