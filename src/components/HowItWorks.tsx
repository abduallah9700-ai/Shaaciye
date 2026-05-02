import { motion } from 'motion/react';
import { Search, ShoppingCart, Truck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      title: 'Browse',
      desc: 'Explore or search through our thousands of local and fresh groceries.',
      icon: Search,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Add to Cart',
      desc: 'Select your daily essentials and add them to your secure virtual cart.',
      icon: ShoppingCart,
      color: 'bg-orange-50 text-orange-600'
    },
    {
      title: 'Get Delivery',
      desc: 'Our couriers will deliver your order in Mogadishu within 30 minutes.',
      icon: Truck,
      color: 'bg-green-50 text-green-600'
    }
  ];

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Shaaciye makes grocery shopping easier than ever before. Simple steps to get everything you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/4 left-1/4 right-1/4 h-px border-t-2 border-dashed border-gray-100 -z-1" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center group"
            >
              <div className={`w-16 h-16 ${step.color} rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-sm ring-1 ring-gray-100 group-hover:shadow-emerald group-hover:ring-brand-green/30 transition-all`}>
                <step.icon size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed px-4 mb-4">{step.desc}</p>
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <div className="h-1.5 w-1.5 rounded-full bg-gray-200" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Step {index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
