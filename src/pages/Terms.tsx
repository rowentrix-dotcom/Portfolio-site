import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';

export default function Terms() {
  return (
    <>
      <PageHeader 
        title="Terms & Conditions" 
        description="Legal guidelines and terms for using our services."
      />
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-text-secondary space-y-6">
           <p>Last updated: {new Date().toLocaleDateString()}</p>
           <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">1. Acceptance of Terms</h2>
           <p>By accessing our website and utilizing our services, you agree to be bound by these Terms and Conditions.</p>
           <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">2. Services</h2>
           <p>Rowentrix Technologies provides custom software development, AI solutions, and related digital services.</p>
           <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">3. Intellectual Property</h2>
           <p>All content on this website is the exclusive property of Rowentrix Technologies.</p>
        </div>
      </section>
    </>
  );
}
