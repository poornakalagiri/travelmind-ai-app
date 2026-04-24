"use client";

import { motion } from "framer-motion";
import { Filter, Star, MapPin } from "lucide-react";

const mockDestinations = [
  { id: 1, name: "Kyoto", country: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop", tags: ["Culture", "History"], rating: 4.9 },
  { id: 2, name: "Santorini", country: "Greece", img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop", tags: ["Romance", "Views"], rating: 4.8 },
  { id: 3, name: "Banff", country: "Canada", img: "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?q=80&w=800&auto=format&fit=crop", tags: ["Nature", "Adventure"], rating: 4.9 },
  { id: 4, name: "Marrakech", country: "Morocco", img: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop", tags: ["Culture", "Food"], rating: 4.6 },
  { id: 5, name: "Bali", country: "Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop", tags: ["Relaxation", "Nature"], rating: 4.7 },
  { id: 6, name: "Reykjavik", country: "Iceland", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop", tags: ["Adventure", "Scenery"], rating: 4.8 },
];

export default function DestinationsPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif mb-6 md:mb-0">Explore Destinations</h1>
        <div className="flex gap-4">
          <button className="px-4 py-2 glass rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors">
            <Filter size={16} /> Filter
          </button>
          <input 
            type="text" 
            placeholder="Search..." 
            className="px-4 py-2 bg-black/30 border border-white/20 rounded-full focus:outline-none focus:border-electricBlue transition-colors w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockDestinations.map((dest, i) => (
          <motion.div 
            key={dest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => window.location.href = `/destinations/${dest.id}`}
            className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Background Image with Parallax effect simulation on hover */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${dest.img})` }}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-medium border border-white/10">
                  {dest.tags[0]}
                </div>
                <div className="flex items-center gap-1 px-3 py-1 bg-gold/90 text-navy rounded-full text-xs font-bold shadow-lg">
                  <Star size={12} fill="currentColor" /> {dest.rating}
                </div>
              </div>
              
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h2 className="text-3xl font-serif font-bold text-white mb-1 group-hover:text-gold transition-colors">{dest.name}</h2>
                <p className="text-gray-300 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <MapPin size={14} /> {dest.country}
                </p>
                <button className="mt-4 px-6 py-2 bg-electricBlue text-white rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 delay-150 hover:bg-blue-500 shadow-lg">
                  View Guide
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
