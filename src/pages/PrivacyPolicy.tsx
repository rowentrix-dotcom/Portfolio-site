import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader 
        title="Privacy Policy" 
        description="How we handle and protect your data."
      />
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-text-secondary space-y-6">
           <p>Last updated: {new Date().toLocaleDateString()}</p>
           <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
           <p>We collect information you provide directly to us when you request a consultation, fill out a contact form, or apply for a job.</p>
           <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">2. How We Use Information</h2>
           <p>We use the information we collect to provide, maintain, and improve our services, and to communicate with you.</p>
           <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">3. Contact Us</h2>
           <p>If you have any questions about this Privacy Policy, please contact us at privacy@rowentrix.com.</p>
        </div>
      </section>
    </>
  );
}
