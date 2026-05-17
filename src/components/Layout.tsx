import React from 'react';
import Navbar from './Navbar';
import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Smartphone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-brand-dark pt-24 pb-12 border-t border-black/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-red rounded-sm rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-white -rotate-45" />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter uppercase italic text-text-primary">
                RED<span className="text-brand-red">LINE</span>
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed font-light">
              RedLine Mobile is the premier destination for next-generation technology. We bring you the latest global flagships with local reliability.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:text-brand-red hover:border-brand-red transition-all border border-black/5">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:text-brand-red hover:border-brand-red transition-all border border-black/5">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:text-brand-red hover:border-brand-red transition-all border border-black/5">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase italic tracking-tighter mb-8 text-text-primary">Quick Links</h4>
            <ul className="space-y-4 text-gray-600 text-sm font-light">
              <li><Link to="/shop" className="hover:text-brand-red transition-colors">Latest Phones</Link></li>
              <li><Link to="/deals" className="hover:text-brand-red transition-colors">Special Offers</Link></li>
              <li><Link to="/accessories" className="hover:text-brand-red transition-colors">Accessories</Link></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Store Locator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase italic tracking-tighter mb-8 text-text-primary">Support</h4>
            <ul className="space-y-4 text-gray-600 text-sm font-light">
              <li><a href="#" className="hover:text-brand-red transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Warranty Policy</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase italic tracking-tighter mb-8 text-text-primary">Newsletter</h4>
            <p className="text-gray-600 text-sm font-light mb-6">Stay updated with the latest drops and exclusive deals.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="bg-white border border-black/10 rounded-xl px-5 py-3 text-sm focus:border-brand-red outline-none text-text-primary"
              />
              <button className="w-full py-3 bg-brand-red rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-brand-red/80 transition-all red-glow text-white">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-black/5 flex flex-col md:row items-center justify-between gap-4 text-[10px] uppercase font-bold tracking-widest text-gray-600">
          <p>© 2024 RedLine Mobile. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-brand-red cursor-pointer">Terms of Service</span>
            <span className="hover:text-brand-red cursor-pointer">Privacy Policy</span>
            <span className="hover:text-brand-red cursor-pointer">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: 'spring' }}
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 z-50 hover:scale-110 active:scale-95 transition-all animate-bounce"
        aria-label="WhatsApp Chat"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </motion.a>
    </div>
  );
}
