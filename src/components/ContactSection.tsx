import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="glass p-8 md:p-12 rounded-[2.5rem]">
          <h3 className="text-3xl font-display font-black uppercase italic tracking-tighter mb-8">
            Send an <span className="text-brand-red">Inquiry</span>
          </h3>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-700 ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-brand-dark border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-red outline-none transition-colors text-text-primary"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-700 ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-brand-dark border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-red outline-none transition-colors text-text-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-700 ml-1">Device Interested In</label>
              <select className="w-full bg-brand-dark border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-red outline-none transition-colors appearance-none text-text-primary">
                <option className="bg-white text-text-primary">Nova X1 Pro</option>
                <option className="bg-white text-text-primary">RedLine Fold 3</option>
                <option className="bg-white text-text-primary">Zeno S24</option>
                <option className="bg-white text-text-primary">Other / Accessories</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-700 ml-1">Message</label>
              <textarea 
                rows={4} 
                placeholder="Tell us what you're looking for..."
                className="w-full bg-brand-dark border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-red outline-none transition-colors text-text-primary"
              />
            </div>

            <button className="w-full py-5 bg-brand-red text-white font-black uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 red-glow hover:bg-brand-red/80 transition-all shadow-xl shadow-brand-red/20 text-white">
              <Send className="w-5 h-5" /> Send Message
            </button>
          </form>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <div className="space-y-6">
          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 bg-brand-red/10 rounded-2xl flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-brand-red" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-1">Call Us Anywhere</p>
              <h4 className="text-xl font-bold text-text-primary">+1 (234) 567-8900</h4>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 bg-brand-red/10 rounded-2xl flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-brand-red" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-1">Email Support</p>
              <h4 className="text-xl font-bold text-text-primary">hello@redlinemobile.com</h4>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 bg-brand-red/10 rounded-2xl flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-brand-red" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-1">Visit Store</p>
              <h4 className="text-xl font-bold text-text-primary">123 Tech Avenue, Silicon Valley, CA</h4>
            </div>
          </div>
        </div>

        <div className="h-64 glass rounded-[2.5rem] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
           {/* Mock Map Background */}
           <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop" 
            alt="Map"
            className="w-full h-full object-cover opacity-50"
           />
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center red-glow-strong animate-bounce">
               <MapPin className="text-white w-6 h-6" />
             </div>
           </div>
        </div>

        <div className="flex items-center gap-6 p-6 bg-green-500/10 border border-green-500/30 rounded-3xl group cursor-pointer hover:bg-green-500/20 transition-all">
          <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="text-lg font-bold">Chat on WhatsApp</h4>
            <p className="text-sm text-green-500/80 font-medium">Average response time: 5 mins</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
