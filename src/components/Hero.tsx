import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-full h-full -z-10">
        <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-brand-red/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-red/10 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto px-0 md:px-6">
        <div className="grid lg:grid-cols-12 gap-0 items-center border border-black/5 glass rounded-3xl overflow-hidden shadow-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-black/5"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[1px] w-12 bg-brand-red" />
              <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-xs">Premium Edition 2024</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter uppercase mb-8 text-text-primary">
              NEXT-GEN <br />
              <span className="text-brand-red text-glow">PHONES.</span> <br />
              BEST PRICES.
            </h1>
            
            <p className="text-gray-600 text-lg max-w-md mb-10 leading-relaxed font-light">
              Experience the pinnacle of mobile technology. Unlock the future with the most powerful devices. Elevate your tech game today.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link 
                to="/shop" 
                className="px-10 py-5 bg-brand-red hover:brightness-110 text-white font-black uppercase tracking-widest text-sm transition-all duration-300 red-glow"
              >
                Shop Now
              </Link>
              <Link 
                to="/deals" 
                className="px-10 py-5 border border-brand-red/20 hover:bg-brand-red hover:text-white text-brand-red font-black uppercase tracking-widest text-sm transition-all duration-300"
              >
                View Deals
              </Link>
            </div>

            <div className="mt-20 flex flex-wrap gap-12">
              <div>
                <div className="text-3xl font-black italic tracking-tighter uppercase text-text-primary">15k+</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em] mt-1">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-black italic tracking-tighter uppercase text-text-primary">24h</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em] mt-1">Fast Delivery</div>
              </div>
              <div>
                <div className="text-3xl font-black italic tracking-tighter uppercase text-text-primary">100%</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em] mt-1">Genuine Tech</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 relative bg-brand-dark h-full min-h-[500px] flex items-center justify-center p-12 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-transparent pointer-events-none" />
            <div className="relative z-10 animate-float w-full max-w-xs aspect-[9/19] bg-white border border-black/10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-black/5 rounded-full" />
               <div className="absolute inset-4 rounded-[1.8rem] overflow-hidden">
                 <img 
                  src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop" 
                  alt="Flagship Phone" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
               </div>
               <div className="absolute inset-0 bg-brand-red/5 border border-brand-red/10 pointer-events-none" />
            </div>

            {/* Floating Geometric Elements */}
            <div className="absolute top-10 right-10 w-20 h-20 border border-black/5 rotate-12 -z-10" />
            <div className="absolute bottom-10 left-10 w-32 h-32 border border-brand-red/10 -rotate-12 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
