import { motion } from 'motion/react';
import { Plus, Heart } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface ProductGridProps {
  title?: string;
  limit?: number;
  categoryId?: string;
}

export default function ProductGrid({ title = "Best Selling Products", limit, categoryId }: ProductGridProps) {
  let displayedProducts = categoryId 
    ? PRODUCTS.filter(p => p.category === categoryId)
    : PRODUCTS;
    
  if (limit) {
    displayedProducts = displayedProducts.slice(0, limit);
  }

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900">{title}</h2>
            <p className="text-gray-500 mt-1">Popular items from your neighborhood</p>
          </div>
          <button className="text-brand-green font-bold hover:underline">See More</button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-3xl p-4 shadow-sm ring-1 ring-gray-100 group transition-all hover:shadow-md relative"
            >
              <button className="absolute top-5 right-5 z-10 text-gray-200 hover:text-red-500 transition-colors">
                <Heart size={20} />
              </button>
              
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-gray-50 flex items-center justify-center p-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="px-1">
                <h3 className="font-bold text-gray-800 text-base mb-1 group-hover:text-brand-green transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-4">
                  {product.unit}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-brand-green">${product.price.toFixed(2)}</span>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    className="bg-brand-green text-white w-9 h-9 rounded-xl flex items-center justify-center shadow-md shadow-emerald-50 hover:bg-brand-green-dark transition-colors"
                  >
                    <Plus size={20} strokeWidth={3} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
