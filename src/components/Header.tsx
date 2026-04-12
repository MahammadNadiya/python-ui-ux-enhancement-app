/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import SignInModal from './SignInModal';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="p-2 bg-blue-600 rounded-lg shadow-lg hover:rotate-12 transition-transform"
            >
              <Calendar className="w-6 h-6 text-white" />
            </motion.div>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              FOSSEE <span className="text-blue-600">Workshops</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#workshops" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Workshops</a>
            <button onClick={() => setIsSignInModalOpen(true)} className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">My Bookings</button>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">About</a>
          </nav>

          {/* Action Buttons (Desktop & Mobile) */}
          <div className="flex items-center gap-2 md:gap-4 ml-auto md:ml-8">
            <button 
              onClick={() => setIsSignInModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-full text-sm font-bold hover:bg-gray-800 transition-all active:scale-95 shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
            >
              <User className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Sign In</span>
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden ml-2">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-4"
        >
          <a href="#workshops" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-gray-600 hover:text-blue-600 py-2">Workshops</a>
          <button onClick={() => { setIsMenuOpen(false); setIsSignInModalOpen(true); }} className="block text-base font-medium text-left text-gray-600 hover:text-blue-600 py-2 w-full">My Bookings</button>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-gray-600 hover:text-blue-600 py-2">About</a>
        </motion.div>
      )}

      {/* Sign In Modal */}
      {isSignInModalOpen && (
        <SignInModal onClose={() => setIsSignInModalOpen(false)} />
      )}
    </header>
  );
}
