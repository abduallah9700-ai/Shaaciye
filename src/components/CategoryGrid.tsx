import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { CATEGORIES } from '../constants';

interface CategoryGridProps {
  onCategorySelect: (categoryId: string) => void;
  showTitle?: boolean;
}

export default function CategoryGrid({ onCategorySelect, showTitle = true }: CategoryGridProps) {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {showTitle && (
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900">Browse Categories</h2>
              <p className="text-gray-500 mt-1">Discover fresh essentials by category</p>
            </div>
            <button className="text-brand-green font-bold hover:underline">View All</button>
          </div>
        )}
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {CATEGORIES.map((category, index) => {
            const IconComponent = (LucideIcons as any)[category.icon];
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                onClick={() => onCategorySelect(category.id)}
                className="group cursor-pointer flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-sm ring-1 ring-gray-100 group-hover:shadow-md group-hover:ring-brand-green/30 transition-all mb-3 relative overflow-hidden">
                  <div 
                    className="absolute inset-0 opacity-10 transition-opacity group-hover:opacity-20" 
                    style={{ backgroundColor: category.color }} 
                  />
                  {IconComponent && <IconComponent className="text-brand-green relative z-10" size={28} />}
                </div>
                <p className="text-center text-[11px] font-bold uppercase tracking-wider text-gray-800 group-hover:text-brand-green transition-colors">
                  {category.name}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
