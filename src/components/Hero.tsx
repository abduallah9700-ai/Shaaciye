import { motion } from 'motion/react';
import { ArrowRight, ShoppingBasket } from 'lucide-react';

export default function Hero({ onStartShopping }: { onStartShopping: () => void }) {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-green px-4 py-2 rounded-full text-sm font-bold mb-6">
            <ShoppingBasket size={18} />
            <span>Fastest Delivery in Mogadishu</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-gray-900 leading-[1.1] mb-6">
            Fresh groceries <br /> delivered to <br />
            <span className="text-brand-green">your door.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
            Order your daily essentials quickly and easily. High-quality products from local farms to your kitchen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onStartShopping}
              className="bg-brand-green text-white px-8 py-3.5 rounded-full font-bold text-base flex items-center justify-center gap-2 shadow-emerald hover:bg-brand-green-dark transition-all"
            >
              Start Shopping
              <ArrowRight size={20} />
            </button>
            <button className="bg-white text-gray-800 border border-gray-200 px-8 py-3.5 rounded-full font-bold text-base flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
              View Offers
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 border-t border-gray-100 pt-8">
            <div>
              <p className="text-2xl font-display font-bold text-gray-900">10k+</p>
              <p className="text-sm text-gray-500">Happy Users</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-gray-900">200+</p>
              <p className="text-sm text-gray-500">Daily Orders</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-gray-900">15 min</p>
              <p className="text-sm text-gray-500">Avg. Delivery</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-card rotate-1 lg:rotate-3 scale-95 lg:scale-100 transition-transform">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200" 
              alt="Grocery Selection" 
              className="w-full h-[400px] lg:h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-green/5 rounded-full blur-3xl -z-1" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-orange/5 rounded-full blur-3xl -z-1" />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 -left-6 z-20 bg-white p-4 rounded-2xl shadow-card flex items-center gap-3 border border-gray-50"
          >
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <ShoppingBasket size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Order Status</p>
              <p className="text-sm font-bold text-gray-900">Out for delivery</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
