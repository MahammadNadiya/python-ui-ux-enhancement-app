/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, User, ArrowRight } from 'lucide-react';
import { Workshop } from '../types';

interface WorkshopCardProps {
  workshop: Workshop;
  onBook: (workshop: Workshop) => void;
  key?: string | number;
}

export default function WorkshopCard({ workshop, onBook }: WorkshopCardProps) {
  const isFull = workshop.booked >= workshop.capacity;
  const progress = (workshop.booked / workshop.capacity) * 100;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex flex-col bg-white/80 backdrop-blur-lg rounded-3xl border border-white/60 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(59,130,246,0.15)] hover:border-blue-200/60 transition-all duration-300"
    >
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={workshop.image}
          alt={workshop.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-bold rounded-full shadow-sm border border-blue-50 uppercase tracking-wider">
            {workshop.category}
          </span>
        </div>
        {isFull && (
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-4 py-2 bg-white text-gray-900 text-sm font-bold rounded-full shadow-lg">
              Fully Booked
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {workshop.title}
          </h3>
          <p className="mt-2 text-sm text-gray-500 line-clamp-2 leading-relaxed">
            {workshop.description}
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                <Calendar className="w-4 h-4" />
              </div>
              <span className="font-medium">{workshop.date}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                <Clock className="w-4 h-4" />
              </div>
              <span className="font-medium">{workshop.time}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="font-medium line-clamp-1">{workshop.location}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                <User className="w-4 h-4" />
              </div>
              <span className="font-medium">{workshop.instructor}</span>
            </div>
          </div>
        </div>

        {/* Capacity Indicator */}
        <div className="mt-8 space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
            <span className={isFull ? "text-red-500" : "text-gray-500"}>
              {isFull ? "Capacity Reached" : "Available Seats"}
            </span>
            <span className="text-gray-900">
              {workshop.booked}/{workshop.capacity}
            </span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className={`h-full rounded-full ${isFull ? "bg-red-500" : "bg-blue-600"}`}
            />
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onBook(workshop)}
          disabled={isFull}
          className={`mt-6 w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
            isFull
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 active:scale-[0.98]"
          }`}
        >
          {isFull ? "Waitlist Only" : "Book Workshop"}
          {!isFull && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
        </button>
      </div>
    </motion.div>
  );
}
