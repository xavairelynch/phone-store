import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Section from '../components/Section';
import WhyChooseUs from '../components/WhyChooseUs';
import OffersBanner from '../components/OffersBanner';
import { PHONES, REVIEWS, FAQS, ACCESSORIES } from '../constants';

function ReviewCard({ review }: { review: typeof REVIEWS[0], key?: React.Key }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass p-8 rounded-3xl border border-black/5"
    >
      <div className="flex gap-1 text-brand-red mb-6">
        {[...Array(review.rating)].map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>
      <p className="text-lg font-light leading-relaxed mb-8 text-text-primary italic">"{review.text}"</p>
      <div className="flex items-center gap-4">
        <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border-2 border-brand-red" />
        <div>
          <h4 className="font-bold uppercase tracking-tight italic text-text-primary">{review.name}</h4>
          <p className="text-xs text-gray-600 uppercase tracking-widest">Verified Customer</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      
      <motion.div
         initial={{ opacity: 0, y: 40 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, margin: "-100px" }}
         transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Section title="Why Choose Us" subtitle="We don't just sell phones; we provide the ultimate mobile experience with unrivaled support." centered id="why-us">
          <WhyChooseUs />
        </Section>
      </motion.div>

      <Section title="Featured Phones" subtitle="Explore the most powerful devices in the world, handpicked for you." id="phones">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PHONES.slice(0, 4).map((phone, idx) => (
            <motion.div
              key={phone.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProductCard product={phone} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Link 
            to="/shop" 
            className="px-12 py-5 bg-brand-dark hover:bg-brand-accent text-brand-red font-bold uppercase tracking-widest rounded-full border border-brand-red/20 transition-all flex items-center gap-3 w-fit mx-auto"
          >
            View All Phones <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </Section>

      <OffersBanner />

      <Section title="Premium Accessories" subtitle="Level up your tech game with our precision-engineered gear.">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[ACCESSORIES[0], ACCESSORIES[1], ACCESSORIES[2], ACCESSORIES[3]].map((item, idx) => (
            <motion.div 
              key={item.id} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-3xl overflow-hidden border border-black/5"
            >
              <div className="aspect-square bg-white flex items-center justify-center p-8">
                 <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
              </div>
              <div className="p-6 bg-white border-t border-black/5">
                <h4 className="text-sm font-bold uppercase italic text-text-primary">{item.name}</h4>
                <p className="text-brand-red font-black mt-2">${item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Link to="/accessories" className="text-brand-red font-black uppercase tracking-widest text-xs hover:gap-4 transition-all flex items-center justify-center gap-2">
                Browse All Accessories <ChevronRight className="w-4 h-4" />
            </Link>
        </div>
      </Section>

      <Section title="What They Say" subtitle="Don't just take our word for it. Join thousands of satisfied customers." centered id="reviews">
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </Section>

      <Section title="Quick F.A.Q" subtitle="Everything you need to know about shopping with us." centered id="faq" dark={false}>
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, i) => (
            <motion.details 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl group overflow-hidden"
            >
              <summary className="p-6 cursor-pointer flex justify-between items-center list-none">
                <span className="text-lg font-bold uppercase italic tracking-tight">{faq.question}</span>
                <div className="w-8 h-8 rounded-full bg-brand-red/10 flex items-center justify-center group-open:rotate-180 transition-transform">
                  <ChevronRight className="w-5 h-5 text-brand-red rotate-90 group-open:-rotate-90" />
                </div>
              </summary>
              <div className="p-6 pt-0 text-gray-700 font-light border-t border-black/5">
                {faq.answer}
              </div>
            </motion.details>
          ))}
        </div>
      </Section>
    </motion.div>
  );
}
