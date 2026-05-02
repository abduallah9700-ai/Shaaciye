import { motion } from 'motion/react';

export default function PromoBanner() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-64 sm:h-56 bg-brand-green rounded-3xl overflow-hidden shadow-emerald"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark/60 to-transparent z-10" />
          
          <div className="relative z-20 h-full flex items-center px-10 sm:px-16">
            <div className="max-w-md">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight mb-2">
                Fresh groceries delivered <br /> to your door
              </h2>
              <p className="text-emerald-50 text-sm sm:text-base mb-6 opacity-90">
                Order your daily essentials quickly and easily. <br className="hidden sm:block" /> Up to 30% off vegetables today!
              </p>
              <button className="bg-white text-brand-green px-8 py-2.5 rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-all">
                Start Shopping
              </button>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 h-full w-2/3 hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1597362871122-3ad112ae3022?auto=format&fit=crop&q=80&w=800" 
              alt="Promo"
              className="w-full h-full object-cover transform scale-110 -rotate-2"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="absolute -right-8 -top-8 h-64 w-64 rotate-12 rounded-full bg-white/10 z-0" />
        </motion.div>
      </div>
    </section>
  );
}
