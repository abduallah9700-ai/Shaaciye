import { motion } from 'motion/react';
import { Home, Grid, ShoppingBag, PhoneCall } from 'lucide-react';

interface BottomNavProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

export default function BottomNav({ onNavigate, currentView }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'categories', icon: Grid, label: 'Categories' },
    { id: 'products', icon: ShoppingBag, label: 'Shop' },
    { id: 'contact', icon: PhoneCall, label: 'Contact' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 px-6 py-3 pb-6 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between">
        {tabs.map((tab) => {
          const isActive = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className="flex flex-col items-center gap-1 relative"
            >
              <div className={`p-3 rounded-2xl transition-all ${isActive ? 'bg-brand-green-light text-brand-green' : 'text-gray-400 hover:text-gray-600'}`}>
                <tab.icon size={22} />
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-widest ${isActive ? 'text-brand-green' : 'text-gray-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
