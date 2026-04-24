"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Globe, Sparkles, Star, ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mock database for the guide
const getDestinationDetails = (id: string) => {
  const db: Record<string, any> = {
    "1": { name: "Kyoto", country: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop", description: "Experience the heart of traditional Japan, where countless temples, shrines, and beautiful gardens await. Kyoto is a city that blends the ancient with the modern, offering a serene escape into history.", bestTime: "March to May (Cherry Blossoms)", language: "Japanese", currency: "Yen (¥)" },
    "2": { name: "Santorini", country: "Greece", img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=2000&auto=format&fit=crop", description: "Famed for its dramatic views, stunning sunsets from Oia town, and the strange white aubergine, Santorini is the supermodel of the Greek islands.", bestTime: "September to October", language: "Greek", currency: "Euro (€)" },
    "3": { name: "Banff", country: "Canada", img: "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?q=80&w=2000&auto=format&fit=crop", description: "Banff National Park is Canada's first national park, encompassing spectacular mountain scenery, glacier-fed lakes, and abundant wildlife.", bestTime: "June to August", language: "English/French", currency: "CAD ($)" },
    "4": { name: "Marrakech", country: "Morocco", img: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=2000&auto=format&fit=crop", description: "A former imperial city in western Morocco, Marrakech is a major economic center and home to mosques, palaces and gardens. The medina is a densely packed, walled medieval city.", bestTime: "March to May", language: "Arabic/French", currency: "Dirham" },
    "5": { name: "Bali", country: "Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop", description: "Also known as the Land of the Gods, Bali appeals through its sheer natural beauty of looming volcanoes and lush terraced rice fields that exude peace and serenity.", bestTime: "April to October", language: "Indonesian", currency: "Rupiah" },
    "6": { name: "Reykjavik", country: "Iceland", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2000&auto=format&fit=crop", description: "The coastal capital of Iceland, Reykjavik is home to the National and Saga museums, tracing Iceland's Viking history. Its striking concrete Hallgrimskirkja church and rotating Perlan glass dome offer sweeping city views.", bestTime: "June to August (Midnight Sun) / Oct to March (Northern Lights)", language: "Icelandic", currency: "ISK (kr)" },
  };
  return db[id] || db["1"];
};

export default function DestinationGuide({ params }: { params: { id: string } }) {
  const dest = getDestinationDetails(params.id);

  return (
    <div className="min-h-screen bg-navy pb-24">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${dest.img})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
        
        <Link href="/destinations" className="absolute top-8 left-8 z-10 p-3 glass rounded-full hover:bg-white/10 transition-colors text-white">
          <ArrowLeft size={24} />
        </Link>

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-2 text-gold mb-4 font-bold tracking-widest uppercase text-sm">
              <MapPin size={16} /> {dest.country}
            </div>
            <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 drop-shadow-lg">{dest.name}</h1>
            <p className="text-xl text-gray-200 max-w-2xl font-light leading-relaxed drop-shadow-md">
              {dest.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        
        {/* Left Column (Details) */}
        <div className="md:col-span-2 space-y-12">
          <motion.section 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            <div className="glass-card p-6 rounded-2xl flex flex-col gap-2 border border-white/10">
              <Calendar className="text-electricBlue" size={24} />
              <div className="text-sm text-gray-400">Best Time to Visit</div>
              <div className="font-bold">{dest.bestTime}</div>
            </div>
            <div className="glass-card p-6 rounded-2xl flex flex-col gap-2 border border-white/10">
              <Globe className="text-electricBlue" size={24} />
              <div className="text-sm text-gray-400">Language</div>
              <div className="font-bold">{dest.language}</div>
            </div>
            <div className="glass-card p-6 rounded-2xl flex flex-col gap-2 border border-white/10 col-span-2 md:col-span-1">
              <div className="text-electricBlue font-serif text-2xl font-bold">$$$</div>
              <div className="text-sm text-gray-400">Currency</div>
              <div className="font-bold">{dest.currency}</div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          >
            <h2 className="text-3xl font-serif mb-6 text-gold">Top Experiences</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="p-6 glass-card rounded-2xl flex gap-6 items-center hover:border-electricBlue transition-colors group">
                  <div className="w-16 h-16 rounded-xl bg-navy flex items-center justify-center font-serif text-2xl text-gold border border-white/10 group-hover:bg-electricBlue/20 transition-colors">
                    {item}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Must-do Activity {item}</h3>
                    <p className="text-gray-400 text-sm">A highly rated experience that you absolutely cannot miss when visiting {dest.name}.</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Right Column (Floating CTA) */}
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}
            className="sticky top-32 glass-card p-8 rounded-3xl border border-electricBlue/50 shadow-[0_0_30px_rgba(26,107,138,0.2)] text-center flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-gold to-yellow-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-gold/20">
              <Sparkles className="text-navy" size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-2">Ready to explore {dest.name}?</h3>
            <p className="text-gray-400 mb-8 text-sm">Let our AI build a personalized, day-by-day itinerary tailored to your budget and interests.</p>
            
            <Link 
              href="/plan"
              className="w-full py-4 bg-electricBlue hover:bg-blue-500 text-white rounded-full font-bold transition-all shadow-[0_0_15px_rgba(26,107,138,0.5)] flex justify-center items-center gap-2"
            >
              Start Planning <ArrowLeft className="rotate-180" size={18} />
            </Link>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
