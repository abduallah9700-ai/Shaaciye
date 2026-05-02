import { motion } from 'motion/react';
import { Smartphone, Download, CheckCircle2 } from 'lucide-react';

export default function AppPreview() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto bg-white rounded-[3rem] p-8 lg:p-16 shadow-card border border-gray-100 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 text-brand-green font-bold mb-6">
            <Smartphone size={20} />
            <span>Coming Soon to Mobile</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6 leading-tight">
            The full Shaaciye <br />
            experience in your pocket
          </h2>
          <p className="text-gray-500 text-lg mb-8 leading-relaxed">
            Get the best mobile app experience. Track your delivery real-time, get exclusive mobile offers, and checkout with one tap.
          </p>

          <div className="space-y-4 mb-10">
            {['Live Order Tracking', 'Exclusive Mobile Coupons', 'Smart Shopping List'].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 justify-center lg:justify-start">
                <CheckCircle2 size={20} className="text-brand-green" />
                <span className="font-semibold text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all shadow-soft">
              <Download size={20} />
              App Store
            </button>
            <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all shadow-soft">
              <Download size={20} />
              Play Store
            </button>
          </div>
        </div>

        <div className="flex-1 relative">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            {/* Mock iPhone */}
            <div className="w-[280px] sm:w-[320px] aspect-[9/19] bg-gray-950 rounded-[3rem] p-3 border-4 border-gray-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-950 rounded-b-3xl z-20" />
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                {/* App Content Mockup */}
                <div className="p-4 pt-8">
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 bg-brand-green/20 rounded-xl" />
                    <div className="w-10 h-10 bg-gray-100 rounded-xl" />
                  </div>
                  <div className="h-4 w-3/4 bg-gray-100 rounded-full mb-2" />
                  <div className="h-8 w-1/2 bg-gray-200 rounded-full mb-8" />
                  
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="h-24 bg-brand-green/10 rounded-2xl" />
                    <div className="h-24 bg-brand-orange/10 rounded-2xl" />
                  </div>
                  
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex gap-4">
                        <div className="w-16 h-16 bg-gray-50 rounded-xl" />
                        <div className="flex-1 space-y-2 py-2">
                          <div className="h-3 w-3/4 bg-gray-100 rounded-full" />
                          <div className="h-3 w-1/2 bg-gray-50 rounded-full" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Bottom nav */}
                <div className="absolute bottom-0 w-full h-16 bg-white border-t border-gray-100 flex justify-around items-center p-2">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-8 h-8 rounded-lg bg-gray-50" />
                   ))}
                </div>
              </div>
            </div>
          </motion.div>
          {/* Background circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-green/5 rounded-full blur-3xl -z-1" />
        </div>
      </div>
    </section>
  );
}
