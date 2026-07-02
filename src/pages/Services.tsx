import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Services as HomeServices } from '@/components/home/Services';

export default function Services() {
  return (
    <>
      <PageHeader 
        title="Our Services" 
        description="Comprehensive digital solutions tailored for enterprise growth. From custom software to AI agents, we build technology that scales."
      />
      <HomeServices />
    </>
  );
}
