import { motion } from 'motion/react';
import { ShoppingCart, User, Search, MapPin, Menu } from 'lucide-react';

import Logo from './Logo';

interface NavbarProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

export default function Navbar({ onNavigate, currentView }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div 
          className="cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <Logo className="scale-75 sm:scale-90 origin-left" />
        </div>

        {/* Location - Theme style */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500"></div>
          <span className="text-sm font-semibold">Deliver to: <span className="text-brand-green">Mogadishu, Somalia</span></span>
          <Search size={14} className="text-brand-green" />
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex flex-1 max-w-lg mx-8">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search for groceries, meat or drinks..." 
              className="w-full bg-gray-100 border-none rounded-full py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-brand-green transition-all"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-6">
          <button className="p-2.5 text-gray-400 hover:text-brand-green hover:bg-brand-green-light rounded-xl transition-all lg:hidden">
            <Search size={22} />
          </button>
          <button className="relative p-2.5 text-gray-400 hover:text-brand-green hover:bg-brand-green-light rounded-xl transition-all">
            <ShoppingCart size={22} />
            <span className="absolute top-2 right-2 w-4 h-4 bg-brand-orange text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
              3
            </span>
          </button>
          <button className="flex items-center gap-2 p-1 pr-4 bg-white border border-gray-100 shadow-sm rounded-xl hover:bg-gray-50 transition-all">
            <div className="w-8 h-8 rounded-lg bg-brand-green-light flex items-center justify-center text-brand-green">
              <User size={18} />
            </div>
            <span className="text-sm font-bold hidden sm:block text-gray-700 tracking-tight">Login</span>
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation Pills */}
      <div className="flex items-center gap-3 mt-4 overflow-x-auto no-scrollbar sm:hidden">
        {['home', 'categories', 'products', 'contact'].map((view) => (
          <button
            key={view}
            onClick={() => onNavigate(view)}
            className={`whitespace-nowrap px-5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${
              currentView === view 
                ? 'bg-brand-green text-white shadow-emerald' 
                : 'text-gray-400 bg-white border border-gray-100'
            }`}
          >
            {view}
          </button>
        ))}
      </div>
    </nav>
  );
}
