import { Mail, Phone, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-2">H-BY-R</h3>
            <p className="text-xs tracking-widest text-gray-400 mb-4">the bangle atelier</p>
            <p className="text-sm leading-relaxed">
              Handcrafted silk and art bangles, designed with passion and precision.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:contact@hbyr.com"
                className="flex items-center space-x-3 text-sm hover:text-amber-500 transition-colors"
              >
                <Mail size={16} />
                <span>contact@hbyr.com</span>
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center space-x-3 text-sm hover:text-amber-500 transition-colors"
              >
                <Phone size={16} />
                <span>+91 98765 43210</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Follow Us</h4>
            <div className="space-y-3">
              <a
                href="https://instagram.com/hbyr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-sm hover:text-amber-500 transition-colors"
              >
                <Instagram size={16} />
                <span>@hbyr</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} H-BY-R. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
