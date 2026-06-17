/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, Mail, Phone, MapPin, ExternalLink, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-gray-400 py-16 border-t border-slate-900" id="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Column 1: Brand details and Hindi subtitle */}
          <div className="md:col-span-5 space-y-4" id="footer-logo-panel">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-medical-blue">
                <Heart className="w-5 h-5 text-sky-400 animate-pulse" />
              </div>
              <div>
                <span className="block text-lg font-serif font-bold text-white tracking-tight">
                  City Smiles Dental
                </span>
                <span className="block text-xs font-semibold text-sky-400 tracking-wider">
                  सिटी स्माइल्स डेंटल
                </span>
              </div>
            </div>
            
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Serving Dehradun with compassionate dentistry, state-of-the-art diagnostics, and trustworthy care policies.
            </p>

            <p className="text-xs text-gray-500 italic block pt-2">
               सिटी स्माइल्स डेंटल • Ground Floor, Delight Tower, Sahastradhara Road, Dehradun
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4" id="footer-quick-links">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About the Clinic</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Dental Treatments</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Patient Testimonals</a>
              </li>
              <li>
                <a href="#clinic-info" className="hover:text-white transition-colors">Hours & Address</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact card */}
          <div className="md:col-span-4 space-y-4" id="footer-contact">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Direct Connect</h4>
            <ul className="space-y-3.5 text-sm font-semibold">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 select-all">Ground Floor, Delight Tower, Lane Number 5, Sahastradhara Road,<br />Opp. Krishna Wedding Point, Vikas Lok, Dehradun, Uttarakhand 248013</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <a href="tel:+918534990506" className="hover:text-white text-gray-300 transition-colors select-all">+91 85349 90506</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <span className="text-gray-400 select-all hover:text-white cursor-pointer">info@citysmilesdental.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower footer copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4" id="footer-legal">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {currentYear} City Smiles Dental. All rights reserved.</p>
            <p>Designed with clinical excellence and ISO sterile standards in Dehradun, Uttarakhand.</p>
          </div>
          
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
