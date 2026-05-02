import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactView() {
  return (
    <div className="bg-white min-h-[60vh] py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">Get in Touch</h1>
          <p className="text-gray-500">Have questions? We are here to help you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Email Us</h3>
                <p className="text-gray-500">hello@shaaciye.so</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Call Us</h3>
                <p className="text-gray-500">+252 61 234 5678</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Our Office</h3>
                <p className="text-gray-500">KM4 Area, Mogadishu, Somalia</p>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-green" />
              <input type="text" placeholder="Last Name" className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-green" />
            </div>
            <input type="email" placeholder="Email Address" className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-green" />
            <textarea placeholder="Message" rows={4} className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-green"></textarea>
            <button className="w-full bg-brand-green text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-soft hover:bg-brand-green/90 transition-all">
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
