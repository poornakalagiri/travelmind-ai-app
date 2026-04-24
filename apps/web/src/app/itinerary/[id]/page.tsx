"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Navigation, Download, Share2 } from "lucide-react";

export default function ItineraryPage() {
  const [days, setDays] = useState<any[]>([]);
  const [activeDay, setActiveDay] = useState(1);
  const [activeSlot, setActiveSlot] = useState(0);

  useEffect(() => {
    // Simulate fetching streaming data from backend
    const generateMockDay = (dayIndex: number) => {
      const baseLat = 35.0116;
      const baseLng = 135.7681;
      
      const date = new Date("2026-04-25");
      date.setDate(date.getDate() + dayIndex);
      
      return {
        day: dayIndex + 1,
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        slots: [
          { 
            time: "09:00 AM", activity: `Morning Exploration ${dayIndex + 1}`, location: "City Center", notes: "Start the day early to beat the crowds.",
            lat: baseLat + (Math.sin(dayIndex) * 0.05), lng: baseLng + (Math.cos(dayIndex) * 0.05)
          },
          { 
            time: "01:00 PM", activity: `Local Lunch & Sightseeing ${dayIndex + 1}`, location: "Cultural District", notes: "Try the regional specialties.",
            lat: baseLat + (Math.sin(dayIndex + 1) * 0.06), lng: baseLng + (Math.cos(dayIndex + 1) * 0.06)
          },
          { 
            time: "04:30 PM", activity: `Afternoon Activities ${dayIndex + 1}`, location: "Scenic Route", notes: "Enjoy the sunset views from this location.",
            lat: baseLat + (Math.sin(dayIndex + 2) * 0.04), lng: baseLng + (Math.cos(dayIndex + 2) * 0.04)
          },
        ]
      };
    };

    const mockData = Array.from({ length: 20 }, (_, i) => generateMockDay(i));

    // Simulate progressive loading
    let currentDay = 0;
    const interval = setInterval(() => {
      if (currentDay < mockData.length) {
        const nextDay = mockData[currentDay];
        setDays(prev => {
          // Prevent strict mode duplicate renders
          if (prev.some(d => d.day === nextDay.day)) return prev;
          return [...prev, nextDay];
        });
        currentDay++;
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden">
      {/* Left Panel: Itinerary */}
      <div className="w-1/2 overflow-y-auto p-8 border-r border-white/10 custom-scrollbar">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl font-serif text-gold mb-2">3 Days in Kyoto</h1>
            <p className="text-gray-400 flex items-center gap-2"><MapPin size={16} /> Japan • Mid-range • Culture</p>
          </div>
          <div className="flex gap-3">
            <button className="p-2 rounded-full glass hover:bg-white/10 transition-colors"><Share2 size={20} /></button>
            <button className="p-2 rounded-full bg-electricBlue text-white hover:bg-blue-600 transition-colors"><Download size={20} /></button>
          </div>
        </div>

        {/* Day Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2 border-b border-white/10">
          {days.filter(Boolean).map((day) => (
            <button
              key={day.day}
              onClick={() => { setActiveDay(day.day); setActiveSlot(0); }}
              className={`relative px-4 py-2 font-medium whitespace-nowrap transition-colors ${activeDay === day.day ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              Day {day.day}
              {activeDay === day.day && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
                />
              )}
            </button>
          ))}
          {days.length === 0 && (
            <div className="text-gray-500 animate-pulse">Generating itinerary...</div>
          )}
        </div>

        {/* Timeline */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
          {days.filter(Boolean).find(d => d?.day === activeDay)?.slots?.map((slot: any, idx: number) => (
            <motion.div 
              key={idx}
              onClick={() => setActiveSlot(idx)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group cursor-pointer ${activeSlot === idx ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border bg-navy shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors ${activeSlot === idx ? 'border-gold bg-gold/20 text-gold shadow-[0_0_15px_rgba(232,160,32,0.4)]' : 'border-white/50 text-slate-500 group-hover:border-electricBlue group-hover:bg-electricBlue/20 group-hover:text-electricBlue'}`}>
                <Clock size={16} />
              </div>
              <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl border shadow transition-all ${activeSlot === idx ? 'border-gold shadow-[0_0_20px_rgba(232,160,32,0.3)] scale-[1.02]' : 'border-white/5 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(26,107,138,0.3)]'}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="font-bold text-electricBlue">{slot.time}</div>
                </div>
                <h3 className="text-xl font-serif text-white mb-2">{slot.activity}</h3>
                <div className="flex items-center gap-1 text-sm text-gray-400 mb-3">
                  <MapPin size={14} /> {slot.location}
                </div>
                <p className="text-sm text-gray-300">{slot.notes}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Panel: Map */}
      <div className="w-1/2 bg-gray-900 relative border-l border-white/10">
        {(() => {
          const activeDayData = days.filter(Boolean).find(d => d?.day === activeDay);
          const activeData = activeDayData?.slots?.[activeSlot];
          
          if (!activeData) return (
            <div className="absolute inset-0 bg-navy/60 flex items-center justify-center">
              <div className="text-gray-500 animate-pulse flex items-center gap-2">
                <Navigation className="animate-spin" size={20} /> Loading map data...
              </div>
            </div>
          );

          // Calculate a bounding box for the iframe based on the specific slot's lat/lng
          const bbox = `${(activeData.lng - 0.05).toFixed(4)},${(activeData.lat - 0.05).toFixed(4)},${(activeData.lng + 0.05).toFixed(4)},${(activeData.lat + 0.05).toFixed(4)}`;
          
          return (
            <iframe 
              width="100%" 
              height="100%" 
              className="absolute inset-0"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${activeData.lat},${activeData.lng}`} 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(110%)' }}
            ></iframe>
          );
        })()}
        
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center gap-2 px-4 py-2 glass rounded-full shadow-lg"
          >
            <div className="w-3 h-3 bg-electricBlue rounded-full animate-pulse shadow-[0_0_10px_#1A6B8A]"></div>
            <div className="font-bold text-sm text-white drop-shadow-md">Live OpenStreetMap</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
