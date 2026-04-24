"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, Wallet, Heart, ArrowRight, ArrowLeft, Loader2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PlanTrip() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const handleNext = () => setStep(s => Math.min(4, s + 1));
  const handlePrev = () => setStep(s => Math.max(1, s - 1));

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation time, then redirect to itinerary
    setTimeout(() => {
      router.push('/itinerary/new-trip');
    }, 3000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {isGenerating ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="flex flex-col items-center"
        >
          <div className="relative w-32 h-32 mb-8">
            {/* Mock Globe Scanner Animation */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute inset-0 rounded-full border-4 border-electricBlue border-t-gold border-r-transparent"
            />
            <Loader2 className="absolute inset-0 m-auto h-12 w-12 text-gold animate-spin" />
          </div>
          <h2 className="text-3xl font-serif text-white mb-2">Crafting your perfect journey</h2>
          <p className="text-gray-400">Our AI is analyzing thousands of possibilities...</p>
        </motion.div>
      ) : (
        <div className="w-full max-w-2xl glass-card rounded-2xl p-8">
          <div className="flex justify-between mb-8 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10 -translate-y-1/2" />
            <div 
              className="absolute top-1/2 left-0 h-1 bg-electricBlue -z-10 -translate-y-1/2 transition-all duration-500"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors duration-300 ${
                  step >= i ? 'bg-electricBlue border-electricBlue text-white shadow-[0_0_10px_rgba(26,107,138,0.8)]' : 'bg-navy border-white/20 text-gray-500'
                }`}
              >
                {i}
              </div>
            ))}
          </div>

          <div className="min-h-[300px] relative overflow-hidden">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-serif">Where do you want to go?</h2>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="e.g., Kyoto, Japan or Amalfi Coast"
                      className="w-full bg-black/30 border border-white/20 rounded-xl py-4 pl-12 pr-4 text-lg focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition-all"
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-serif">When are you traveling?</h2>
                  <div className="flex gap-4">
                    <div className="flex-1 relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="date" className="w-full bg-black/30 border border-white/20 rounded-xl py-4 pl-12 pr-4 focus:border-electricBlue transition-all" />
                    </div>
                    <div className="flex-1 relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="date" className="w-full bg-black/30 border border-white/20 rounded-xl py-4 pl-12 pr-4 focus:border-electricBlue transition-all" />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-serif">What's your budget?</h2>
                  <div className="grid grid-cols-3 gap-4">
                    {['Budget', 'Mid-range', 'Luxury'].map((tier) => (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        key={tier}
                        className="p-6 rounded-xl border border-white/10 bg-black/20 hover:bg-white/10 hover:border-gold transition-all flex flex-col items-center gap-3 focus:bg-electricBlue/20 focus:border-electricBlue"
                      >
                        <Wallet className="h-8 w-8 text-gold" />
                        <span className="font-medium">{tier}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-serif">What are your interests?</h2>
                  <div className="flex flex-wrap gap-3">
                    {['Culture', 'Food', 'Nature', 'History', 'Adventure', 'Relaxation', 'Nightlife', 'Shopping'].map((tag) => (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        key={tag}
                        className="px-4 py-2 rounded-full border border-white/20 bg-black/30 hover:bg-electricBlue hover:border-electricBlue transition-colors focus:bg-gold focus:text-navy focus:border-gold focus:font-bold"
                      >
                        {tag}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
            <button 
              onClick={handlePrev} 
              disabled={step === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-colors ${step === 1 ? 'opacity-50 cursor-not-allowed text-gray-500' : 'hover:bg-white/10 text-white'}`}
            >
              <ArrowLeft size={20} /> Back
            </button>
            
            {step < 4 ? (
              <button 
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-3 bg-electricBlue hover:bg-blue-600 rounded-full text-white font-medium transition-colors"
              >
                Next Step <ArrowRight size={20} />
              </button>
            ) : (
              <button 
                onClick={handleGenerate}
                className="flex items-center gap-2 px-8 py-3 bg-gold hover:bg-yellow-500 text-navy rounded-full font-bold transition-all shadow-[0_0_15px_rgba(232,160,32,0.5)]"
              >
                Generate Itinerary <Sparkles size={20} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
