/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Sparkles, ArrowRight, Calendar, Users, Globe, MapPin } from 'lucide-react';
import Header from './components/Header';
import WorkshopCard from './components/WorkshopCard';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import GreetingToast from './components/GreetingToast';
import QueryWidget from './components/QueryWidget';
import { WORKSHOPS, CATEGORIES } from './constants';
import { Workshop } from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    // Paper blast! 🎉
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        zIndex: 9999,
        colors: ['#ff0000', '#ff7f00', '#f5d300', '#00ff00', '#0000ff', '#4b0082', '#9400d3']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        zIndex: 9999,
        colors: ['#ff0000', '#ff7f00', '#f5d300', '#00ff00', '#0000ff', '#4b0082', '#9400d3']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const filteredWorkshops = useMemo(() => {
    return WORKSHOPS.filter((workshop) => {
      const matchesCategory = selectedCategory === 'All' || workshop.category === selectedCategory;
      const matchesSearch = workshop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          workshop.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleBook = (workshop: Workshop) => {
    setSelectedWorkshop(workshop);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-from)_0%,_transparent_50%)] from-blue-50/50" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-from)_0%,_transparent_50%)] from-indigo-50/50" />
            
            {/* Animated Floating Orbs */}
            <motion.div 
               animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-10 left-[10%] w-72 h-72 bg-blue-400/30 rounded-full blur-[80px]" 
            />
            <motion.div 
               animate={{ scale: [1, 1.5, 1], x: [0, -40, 0], y: [0, -50, 0], opacity: [0.2, 0.5, 0.2] }}
               transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute top-40 right-[15%] w-96 h-96 bg-indigo-400/30 rounded-full blur-[100px]" 
            />
            <motion.div 
               animate={{ scale: [1, 1.3, 1], y: [0, 40, 0], opacity: [0.2, 0.4, 0.2] }}
               transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
               className="absolute bottom-10 left-[40%] w-64 h-64 bg-purple-400/20 rounded-full blur-[60px]" 
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-8 border border-blue-100"
            >
              <Sparkles className="w-4 h-4" />
              New Workshops Available for 2026
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 leading-[1.1] mb-8"
            >
              Master New Skills with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                FOSSEE Workshops
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              Join thousands of students learning open-source technologies through 
              hands-on sessions led by industry experts and academic pioneers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button 
                onClick={() => document.getElementById('workshops')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl text-base font-bold hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Explore Workshops
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-2xl text-base font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                Learn More
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              <div className="space-y-1">
                <div className="text-3xl font-black text-gray-900">500+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Workshops</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-black text-gray-900">50k+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Students</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-black text-gray-900">100+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Instructors</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-black text-gray-900">98%</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Success Rate</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filter & Search Section */}
        <section id="workshops" className="py-12 bg-gray-50/50 border-y border-gray-100 sticky top-16 z-40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              {/* Category Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                <div className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm mr-2 hidden sm:block">
                  <Filter className="w-4 h-4 text-gray-400" />
                </div>
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                        : "bg-white text-gray-600 border border-gray-100 hover:border-blue-200 hover:text-blue-600"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative group w-full lg:max-w-md">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder="Search workshops, topics, or instructors..."
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-100 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Workshops Grid */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Available Workshops</h2>
                <p className="mt-2 text-gray-500">Showing {filteredWorkshops.length} results for your selection</p>
              </div>
              <div className="hidden md:flex items-center gap-4 text-sm font-bold text-blue-600">
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Online
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  In-Person
                </span>
              </div>
            </div>

            {filteredWorkshops.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredWorkshops.map((workshop) => (
                    <WorkshopCard
                      key={workshop.id}
                      workshop={workshop}
                      onBook={handleBook}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-32 text-center"
              >
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">No workshops found</h3>
                <p className="mt-2 text-gray-500 max-w-xs mx-auto">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="mt-8 text-blue-600 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section id="about" className="py-24 bg-gray-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px] -z-0" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">Why Choose FOSSEE?</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                We provide more than just learning. We provide a platform for growth and innovation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="group p-8 bg-gray-800/40 hover:bg-gray-800/80 rounded-[2.5rem] border border-gray-700/50 hover:border-blue-500/40 transition-all duration-500 backdrop-blur-md hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(37,99,235,0.15)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-900/40 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 relative z-10">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-blue-400 transition-colors relative z-10">Flexible Schedule</h3>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  Choose from weekend or weekday sessions that fit your academic calendar perfectly.
                </p>
              </div>
              <div className="group p-8 bg-gray-800/40 hover:bg-gray-800/80 rounded-[2.5rem] border border-gray-700/50 hover:border-indigo-500/40 transition-all duration-500 backdrop-blur-md hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(79,70,229,0.15)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-900/40 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 relative z-10">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-indigo-400 transition-colors relative z-10">Expert Mentorship</h3>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  Learn directly from IIT Bombay professors and industry experts with years of experience.
                </p>
              </div>
              <div className="group p-8 bg-gray-800/40 hover:bg-gray-800/80 rounded-[2.5rem] border border-gray-700/50 hover:border-purple-500/40 transition-all duration-500 backdrop-blur-md hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(147,51,234,0.15)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-purple-900/40 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 relative z-10">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-purple-400 transition-colors relative z-10">Global Recognition</h3>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  Get certificates recognized by top universities and companies worldwide.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Utilities */}
      <GreetingToast />
      <QueryWidget />

      {/* Booking Modal */}
      {isBookingModalOpen && (
        <BookingForm
          workshop={selectedWorkshop}
          onClose={() => setIsBookingModalOpen(false)}
          onSuccess={() => {
            // In a real app, we would update the workshop list or show a global toast
            console.log('Booking successful');
          }}
        />
      )}
    </div>
  );
}
