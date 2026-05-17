import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Search, Filter } from 'lucide-react';
import Section from '../components/Section';
import { ACCESSORIES } from '../constants';

export default function AccessoriesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-24 pt-32"
    >
      <Section title="Premium Accessories" subtitle="Complete your setup with these high-end essentials.">
        <div className="flex flex-col md:row items-center justify-between gap-4 mb-12">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-red" />
            <input 
              type="text" 
              placeholder="Search accessories..." 
              className="w-full bg-brand-dark border border-black/5 rounded-2xl px-12 py-4 focus:border-brand-red outline-none transition-all text-text-primary"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center gap-2 px-6 py-4 glass rounded-2xl font-bold uppercase text-xs tracking-widest hover:border-brand-red transition-all border border-black/5">
              <Filter className="w-4 h-4 text-brand-red" /> Filter
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ACCESSORIES.map((item, idx) => (
            <motion.div 
              key={item.id} 
              whileHover={{ y: -5 }} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass rounded-3xl overflow-hidden border border-black/5"
            >
              <div className="aspect-square overflow-hidden bg-white flex items-center justify-center p-8 border-b border-black/5">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6 bg-white">
                <p className="text-[10px] font-bold text-brand-red uppercase tracking-widest mb-1">{item.category}</p>
                <h4 className="text-lg font-bold uppercase italic tracking-tighter mb-4 text-text-primary">{item.name}</h4>
                <div className="flex justify-between items-center">
                  <p className="text-xl font-black text-text-primary">${item.price}</p>
                  <button className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center red-glow text-white hover:scale-110 transition-transform">
                    <Smartphone className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </motion.div>
  );
}
