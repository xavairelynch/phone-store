import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Timer } from 'lucide-react';

export default function OffersBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (num: number) => num.toString().padStart(2, '0');

  return (
    <div id="deals" className="h-20 bg-brand-red flex items-center justify-between px-6 md:px-12 z-20 overflow-hidden shadow-lg shadow-brand-red/20">
      <div className="flex items-center gap-4 md:gap-8 grow">
        <div className="flex items-center gap-4">
          <span className="text-white font-black text-lg md:text-2xl uppercase italic tracking-tighter">Flash Deal</span>
          <span className="bg-white text-brand-red px-3 py-1 font-mono text-xs md:text-sm tracking-widest font-black shadow-sm">
            {format(timeLeft.hours)} : {format(timeLeft.minutes)} : {format(timeLeft.seconds)}
          </span>
        </div>
        <div className="hidden lg:flex text-white font-black uppercase tracking-[0.2em] gap-8 text-[10px]">
          <span>Up to 40% Off Accessories</span>
          <span className="opacity-60">•</span>
          <span>Free Shipping Over $500</span>
        </div>
      </div>
      
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-white text-brand-red px-6 py-2 font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-gray-100 transition-all font-black"
      >
        Claim Offer
      </motion.button>
    </div>
  );
}
