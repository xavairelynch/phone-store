import React from 'react';
import { motion } from 'motion/react';
import ContactSection from '../components/ContactSection';
import Section from '../components/Section';

export default function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-24 pt-32"
    >
      <Section title="Get in Touch" subtitle="Have questions or ready to order? Our team is standing by.">
        <ContactSection />
      </Section>
    </motion.div>
  );
}
