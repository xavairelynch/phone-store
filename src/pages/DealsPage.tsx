import React from 'react';
import { motion } from 'motion/react';
import OffersBanner from '../components/OffersBanner';
import Section from '../components/Section';
import ProductCard from '../components/ProductCard';
import { PHONES } from '../constants';

export default function DealsPage() {
  // Mock some deals
  const deals = PHONES.slice(2, 6);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-24 pt-32"
    >
      <div className="mb-12">
         <OffersBanner />
      </div>
      
      <Section title="Active Deals" subtitle="Limited time offers on our most popular devices. Don't miss out.">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {deals.map((phone, idx) => (
            <motion.div
              key={phone.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="relative">
                <div className="absolute -top-4 -right-4 z-10 bg-brand-red text-white py-2 px-4 font-black italic rounded-sm rotate-12 shadow-xl">
                  -20% OFF
                </div>
                <ProductCard product={phone} />
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section title="Why Shop Now?" centered>
        <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-brand-dark border border-black/5 rounded-3xl">
                <h4 className="text-xl font-black uppercase italic mb-4 text-text-primary">Free Accessories</h4>
                <p className="text-gray-600 font-light">Every purchase over $800 comes with a free premium protective case and screen guard.</p>
            </div>
            <div className="p-8 bg-brand-dark border border-black/5 rounded-3xl">
                <h4 className="text-xl font-black uppercase italic mb-4 text-text-primary">Instant Trade-In</h4>
                <p className="text-gray-600 font-light">Get up to $400 for your old device when you upgrade to a flagship RedLine phone.</p>
            </div>
            <div className="p-8 bg-brand-dark border border-black/5 rounded-3xl">
                <h4 className="text-xl font-black uppercase italic mb-4 text-text-primary">Priority Support</h4>
                <p className="text-gray-600 font-light">Deals members get 24/7 priority live chat support and faster fulfillment.</p>
            </div>
        </div>
      </Section>
    </motion.div>
  );
}
