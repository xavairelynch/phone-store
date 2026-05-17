import { motion } from 'motion/react';
import { Truck, ShieldCheck, BadgeDollarSign, Clock } from 'lucide-react';

const FEATURES = [
  {
    icon: <Truck className="w-10 h-10 text-white" />,
    title: "Fast Delivery",
    desc: "Get your device within 24-48 hours. Nationwide coverage with real-time tracking."
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-white" />,
    title: "Genuine Products",
    desc: "100% authentic devices with original manufacturer packaging and serial verification."
  },
  {
    icon: <BadgeDollarSign className="w-10 h-10 text-white" />,
    title: "Affordable Prices",
    desc: "Competitive market rates and flexible installment plans to fit your budget."
  },
  {
    icon: <Clock className="w-10 h-10 text-white" />,
    title: "Warranty Included",
    desc: "Enjoy peace of mind with our 12-month full warranty on all smartphones."
  }
];

export default function WhyChooseUs() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {FEATURES.map((feature, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="bg-brand-accent p-8 geometric-border group hover:border-brand-red transition-all duration-300"
        >
          <div className="mb-8 w-14 h-14 bg-brand-red rounded-sm rotate-45 flex items-center justify-center group-hover:rotate-[225deg] transition-transform duration-700">
            <div className="rotate-[-45deg] group-hover:rotate-[-225deg] transition-transform duration-700">
              {feature.icon}
            </div>
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight italic mb-4 text-text-primary">{feature.title}</h3>
          <p className="text-gray-700 text-sm font-light leading-relaxed">
            {feature.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
