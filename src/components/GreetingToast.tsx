import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X } from 'lucide-react';

export default function GreetingToast() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show greeting slightly after the page loads
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    // Auto-hide after 8 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 8500);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-24 right-4 sm:right-8 z-50 flex items-center gap-3 p-4 bg-white/90 backdrop-blur-md border border-gray-100 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] max-w-sm mt-2"
        >
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-gray-900">Welcome to FOSSEE! 👋</h4>
            <p className="text-xs text-gray-500 mt-0.5">Explore our amazing tech workshops down below.</p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-full transition-colors ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
