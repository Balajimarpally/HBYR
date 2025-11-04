import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentPage: 'home' | 'designs';
  onNavigate: (page: 'home' | 'designs') => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className="text-2xl font-serif font-bold text-gray-900 tracking-wide hover:text-amber-700 transition-colors"
            >
              H-BY-R
              <span className="block text-xs tracking-widest text-gray-600 font-sans font-normal mt-1">
                the bangle atelier
              </span>
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm tracking-wider uppercase transition-colors ${
                currentPage === 'home'
                  ? 'text-amber-700 font-semibold'
                  : 'text-gray-700 hover:text-amber-700'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('designs')}
              className={`text-sm tracking-wider uppercase transition-colors ${
                currentPage === 'designs'
                  ? 'text-amber-700 font-semibold'
                  : 'text-gray-700 hover:text-amber-700'
              }`}
            >
              Designs
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-amber-700 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <button
              onClick={() => {
                onNavigate('home');
                setIsMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 text-sm tracking-wider uppercase transition-colors ${
                currentPage === 'home'
                  ? 'text-amber-700 font-semibold bg-amber-50'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => {
                onNavigate('designs');
                setIsMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 text-sm tracking-wider uppercase transition-colors ${
                currentPage === 'designs'
                  ? 'text-amber-700 font-semibold bg-amber-50'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Designs
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
