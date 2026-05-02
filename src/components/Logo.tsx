import { Leaf } from 'lucide-react';

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <div className="relative">
        {/* Main Logo Body */}
        <div className="bg-brand-green px-6 py-2 rounded-[2rem] shadow-emerald relative overflow-hidden flex items-center">
          <span className="text-white font-display font-black text-2xl lg:text-3xl tracking-tight leading-none italic uppercase">
            Shaaciye
          </span>
          {/* Leaves */}
          <div className="absolute -top-1 -right-1 text-white/40 transform rotate-12">
            <Leaf size={24} fill="currentColor" />
          </div>
        </div>
        
        {/* Subtext Body */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-brand-orange px-3 py-1 rounded-xl shadow-soft whitespace-nowrap">
          <span className="text-white text-[10px] font-bold uppercase tracking-widest">
            Groceries delivery
          </span>
        </div>
      </div>
    </div>
  );
}
