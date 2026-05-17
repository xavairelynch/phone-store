import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  key?: React.Key;
  product: {
    id: number;
    name: string;
    price: number;
    rating: number;
    image: string;
    brand: string;
    description: string;
    specs?: string[];
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-brand-accent group geometric-border flex flex-col justify-between transition-all duration-500 hover:border-brand-red"
    >
      <div className="relative aspect-[4/5] overflow-hidden p-8 border-b border-black/5">
        <div className="flex justify-between items-start mb-6">
          <span className="bg-brand-red text-[10px] font-black px-2 py-1 uppercase tracking-widest shadow-lg text-white">New</span>
          <span className="text-gray-600 font-mono text-[10px] tracking-widest italic uppercase">Model #{product.id.toString().padStart(3, '0')}</span>
        </div>
        
        <div className="relative h-full flex items-center justify-center">
          <div className="w-48 h-full bg-gradient-to-t from-black/40 to-transparent border border-black/10 rounded-2xl relative shadow-2xl overflow-hidden animate-float">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-10 h-1 bg-white/20 rounded-full" />
            <div className="absolute inset-0 bg-brand-red/5 border border-brand-red/10" />
          </div>
        </div>
      </div>

      <div className="p-8 bg-white">
        <div className="mb-4">
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em] mb-1">{product.brand}</p>
          <h3 className="text-xl font-display font-black uppercase italic tracking-tighter leading-tight text-text-primary">
            {product.name}
          </h3>
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <span className="text-brand-red font-black text-2xl font-display italic tracking-tight">${product.price.toLocaleString()}</span>
            <div className="flex items-center gap-1 text-[10px] font-bold text-gray-600 mt-1 uppercase tracking-widest">
              <Star className="w-3 h-3 fill-brand-red text-brand-red" />
              <span>{product.rating} Rating</span>
            </div>
          </div>
          
          <button className="w-10 h-10 rounded-full border border-brand-red/20 flex items-center justify-center hover:bg-brand-red hover:border-brand-red transition-all group/btn">
            <ShoppingCart className="w-4 h-4 group-hover/btn:scale-125 transition-transform text-brand-red group-hover/btn:text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
