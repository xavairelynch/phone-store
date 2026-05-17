import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Phones', href: '/shop' },
    { name: 'Accessories', href: '/accessories' },
    { name: 'Deals', href: '/deals' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav 
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-black/90 py-3 backdrop-blur-lg border-b border-black/5 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-brand-red rounded-sm rotate-45 flex items-center justify-center transition-transform group-hover:rotate-180 duration-500">
            <div className="w-3 h-3 bg-white -rotate-45" />
          </div>
          <span className="text-2xl font-display font-black tracking-tighter uppercase italic text-text-primary">
            RED<span className="text-brand-red">LINE</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link 
                key={link.name} 
                to={link.href}
                className={`text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:text-brand-red ${
                  isActive ? 'text-brand-red border-b-2 border-brand-red pb-1' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Action Icons */}
        <div className="hidden md:flex items-center gap-6">
          <div className="relative flex items-center bg-brand-dark px-4 py-2 rounded-full border border-black/5">
            <Search className="w-3 h-3 text-brand-red mr-2" />
            <span className="text-[10px] text-gray-700 uppercase tracking-widest font-bold">Search...</span>
          </div>
          <button className="relative group" aria-label="Cart">
            <div className="w-6 h-6 border-2 border-brand-red rounded-sm group-hover:bg-brand-red transition-all duration-300" />
            <ShoppingCart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-brand-red group-hover:text-white transition-colors" />
            <span className="absolute -top-2 -right-2 bg-brand-red text-[10px] text-white w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-lg shadow-brand-red/40">3</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-brand-red"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-black border-b border-black/5 md:hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className="text-xl font-black uppercase tracking-widest text-text-primary hover:text-brand-red transition-colors italic"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center gap-6 pt-4 border-t border-black/5">
                <button className="flex items-center gap-2 text-brand-red font-bold">
                  <Search className="w-6 h-6" /> Search
                </button>
                <button className="flex items-center gap-2 text-brand-red font-bold">
                  <ShoppingCart className="w-6 h-6" /> Cart
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
