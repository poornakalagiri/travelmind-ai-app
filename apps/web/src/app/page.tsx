"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe, Map, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background pseudo-video (using CSS gradient animation for prototype) */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0f2027] via-[#203a43] to-[#2c5364] opacity-50"></div>
      
      <div className="z-10 text-center px-4 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200"
        >
          Travel Without Limits
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 mb-10 font-light"
        >
          Let AI craft your perfect itinerary in seconds. Discover new destinations, personalized perfectly for you.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="/plan" className="px-8 py-4 bg-electricBlue hover:bg-blue-600 text-white rounded-full font-medium text-lg flex items-center justify-center transition-all hover:shadow-[0_0_20px_rgba(26,107,138,0.5)]">
            <Sparkles className="mr-2 h-5 w-5" /> Start Planning
          </a>
          <a href="/destinations" className="px-8 py-4 glass hover:bg-white/10 text-white rounded-full font-medium text-lg flex items-center justify-center transition-all">
            <Globe className="mr-2 h-5 w-5" /> Explore Destinations
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-0 w-full overflow-hidden z-10 flex flex-col items-center">
        <p className="text-sm text-gray-400 mb-4 uppercase tracking-widest">Trusted by 10,000+ travelers</p>
      </div>
    </div>
  );
}
