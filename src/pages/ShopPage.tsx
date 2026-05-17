import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Section from '../components/Section';
import { PHONES } from '../constants';

export default function ShopPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-24 pt-32"
    >
      <Section title="Phone Catalog" subtitle="Find the perfect device that suits your lifestyle and performance needs.">
        {/* Filter/Search Bar */}
        <div className="flex flex-col md:row items-center justify-between gap-4 mb-12">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-red" />
            <input 
              type="text" 
              placeholder="Search phones..." 
              className="w-full bg-brand-dark border border-black/5 rounded-2xl px-12 py-4 focus:border-brand-red outline-none transition-all text-text-primary"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center gap-2 px-6 py-4 glass rounded-2xl font-bold uppercase text-xs tracking-widest hover:border-brand-red transition-all border border-black/5">
              <Filter className="w-4 h-4 text-brand-red" /> Filter
            </button>
            <select className="flex-1 md:flex-none px-6 py-4 glass rounded-2xl font-bold uppercase text-xs tracking-widest outline-none bg-white appearance-none border border-black/5 text-text-primary">
              <option>Sort by: Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PHONES.map((phone, idx) => (
            <motion.div
              key={phone.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <ProductCard product={phone} />
            </motion.div>
          ))}
        </div>
      </Section>
    </motion.div>
  );
}
