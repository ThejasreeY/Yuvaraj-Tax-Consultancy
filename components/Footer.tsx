
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, MessageCircle, Calculator } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand section */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-rose-900 p-2 rounded-lg">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Yuvaraj Tax Consultancy
              </span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Providing expert tax and financial solutions in Chennai for 30 years. Your financial success and compliance are our priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-rose-900 transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://wa.me/919841486203" className="p-2 bg-slate-800 rounded-full hover:bg-green-600 transition-colors" aria-label="WhatsApp">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-rose-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-rose-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-rose-400 transition-colors">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-rose-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="hover:text-rose-400 transition-colors">Income Tax Filing</Link></li>
              <li><Link to="/services" className="hover:text-rose-400 transition-colors">GST Consultant</Link></li>
              <li><Link to="/services" className="hover:text-rose-400 transition-colors">Accounting Services</Link></li>
              <li><Link to="/services" className="hover:text-rose-400 transition-colors">Insurance & Savings</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-rose-600 mt-1" />
                <span>3, Nakkeeran Street, MGR Nagar, Chennai 600078</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-rose-600" />
                <span>+91 98414 86203</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-rose-600" />
                <span>uvarajuva@yahoo.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Yuvaraj Tax Consultancy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
