/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductGrid from './components/ProductGrid';
import PromoBanner from './components/PromoBanner';
import HowItWorks from './components/HowItWorks';
import AppPreview from './components/AppPreview';
import Footer from './components/Footer';
import ContactView from './components/ContactView';

import BottomNav from './components/BottomNav';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleCategorySelect = (id: string) => {
    setSelectedCategory(id);
    setCurrentView('products');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Hero onStartShopping={() => setCurrentView('categories')} />
            <CategoryGrid onCategorySelect={handleCategorySelect} />
            <ProductGrid title="Best Sellers" limit={4} />
            <PromoBanner />
            <HowItWorks />
            <AppPreview />
          </motion.div>
        );
      case 'categories':
        return (
          <motion.div
            key="categories"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="py-12"
          >
            <CategoryGrid onCategorySelect={handleCategorySelect} showTitle={true} />
          </motion.div>
        );
      case 'products':
        return (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="py-12"
          >
            <ProductGrid 
              title={selectedCategory ? `Products in ${selectedCategory}` : "All Products"} 
              categoryId={selectedCategory} 
            />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <ContactView />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans pb-20 md:pb-0">
      <Navbar currentView={currentView} onNavigate={(view) => {
        setCurrentView(view);
        setSelectedCategory(undefined);
      }} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>

      <Footer />
      
      <BottomNav 
        currentView={currentView} 
        onNavigate={(view) => {
          setCurrentView(view);
          setSelectedCategory(undefined);
        }} 
      />

      {/* Floating Cart Preview - Natural Tones Style */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-24 right-4 sm:bottom-8 sm:right-8 z-40 flex items-center space-x-4 bg-gray-950 px-6 h-16 rounded-full text-white shadow-floating border border-white/10"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green font-bold shadow-emerald">
          3
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Cart Total</span>
          <span className="text-sm font-bold">$4.20</span>
        </div>
        <div className="h-8 w-px bg-gray-800"></div>
        <button className="text-sm font-bold text-brand-green hover:text-white transition-colors">
          Checkout →
        </button>
      </motion.div>
    </div>
  );
}
