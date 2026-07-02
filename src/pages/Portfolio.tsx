import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Portfolio as HomePortfolio } from '@/components/home/Portfolio';

export default function Portfolio() {
  return (
    <>
      <PageHeader 
        title="Our Portfolio" 
        description="Explore our concept projects and enterprise software demos demonstrating our engineering and design capabilities."
      />
      <HomePortfolio />
    </>
  );
}
