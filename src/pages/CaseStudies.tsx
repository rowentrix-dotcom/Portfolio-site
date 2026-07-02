import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Portfolio } from '@/components/home/Portfolio';

export default function CaseStudies() {
  return (
    <>
      <PageHeader 
        title="Case Studies" 
        description="Deep dives into our concept projects and architectural solutions."
      />
      <Portfolio />
    </>
  );
}
