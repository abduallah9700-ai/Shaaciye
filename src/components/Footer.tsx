import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col items-start">
            <Logo className="mb-10 scale-90 origin-left" />
            <p className="text-gray-500 leading-relaxed mb-6">
              Fresh groceries delivered to your door in Mogadishu. We bridge the gap between quality and convenience.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-brand-green hover:bg-brand-green/10 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Categories', 'Offers', 'About Us', 'Privacy Policy'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-brand-green transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">Categories</h4>
            <ul className="space-y-4">
              {['Vegetables', 'Fruits', 'Fresh Meat', 'Dairy & Eggs', 'Home Care'].map(cat => (
                <li key={cat}>
                  <a href="#" className="text-gray-500 hover:text-brand-green transition-colors">{cat}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-brand-green shrink-0" />
                <span className="text-gray-500">KM4, Mogadishu, Somalia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brand-green shrink-0" />
                <span className="text-gray-500">+252 61 234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brand-green shrink-0" />
                <span className="text-gray-500">hello@shaaciye.so</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-50 flex flex-col md:row items-center justify-between gap-4 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Shaaciye Groceries Delivery. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-gray-300 text-sm font-medium">Built with ❤️ for Somalia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
