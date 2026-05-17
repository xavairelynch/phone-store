import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionProps {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  centered?: boolean;
}

export default function Section({ id, title, subtitle, children, className = "", dark = true, centered = false }: SectionProps) {
  return (
    <section id={id} className={`py-24 ${dark ? 'bg-brand-black' : 'bg-brand-dark'} ${className}`}>
      <div className="container mx-auto px-6">
        <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-4 flex flex-wrap gap-x-4">
              {title.split(' ').map((word, i) => (
                <motion.span 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={i === title.split(' ').length - 1 ? 'text-brand-red text-glow italic' : 'text-text-primary'}
                >
                  {word}
                </motion.span>
              ))}
            </h2>
            {subtitle && (
              <p className="text-gray-700 text-lg max-w-2xl font-light leading-relaxed mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        </div>
        {children}
      </div>
    </section>
  );
}
