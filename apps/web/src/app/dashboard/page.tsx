"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plane, Calendar, Map, CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('My Trips');
  
  const savedTrips = [
    { id: 1, name: "Summer in Kyoto", dates: "Apr 25 - Apr 28, 2026", status: "Upcoming", progress: 80 },
    { id: 2, name: "Greek Island Hopping", dates: "Aug 10 - Aug 20, 2026", status: "Planning", progress: 40 }
  ];

  const [checklist, setChecklist] = useState([
    { id: 1, text: "Book flights to KIX", done: true },
    { id: 2, text: "Reserve Kyoto hotel", done: true },
    { id: 3, text: "Buy Japan Rail Pass", done: false },
    { id: 4, text: "Pack international adapter", done: false },
  ]);

  const toggleChecklist = (id: number) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  return (
    <div className="container mx-auto py-12 px-4 flex flex-col lg:flex-row gap-8">
      {/* Sidebar Nav */}
      <div className="w-full lg:w-64 shrink-0">
        <div className="glass-card rounded-2xl p-6 sticky top-24">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-electricBlue to-blue-400 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
              JS
            </div>
            <div>
              <h3 className="font-bold text-lg">Jane Smith</h3>
              <p className="text-xs text-gray-400">Pro Explorer</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            {['My Trips', 'Saved Places', 'Travel Profile', 'Settings'].map((item) => (
              <button 
                key={item}
                onClick={() => setActiveTab(item)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all ${activeTab === item ? 'bg-electricBlue/20 text-electricBlue font-medium border border-electricBlue/30' : 'hover:bg-white/5 text-gray-300'}`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-8">
        {activeTab === 'My Trips' ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-4xl font-serif mb-6">Welcome Back, Jane!</h1>
            
            <h2 className="text-2xl font-serif text-gold mb-4">Your Saved Trips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedTrips.map((trip, i) => (
                <Link href="/itinerary/new-trip" key={trip.id}>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card rounded-2xl p-6 relative overflow-hidden group hover:border-gold transition-colors cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-navy rounded-xl border border-white/10 group-hover:bg-gold group-hover:text-navy transition-colors">
                        <Plane size={24} />
                      </div>
                      <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/5">
                        {trip.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{trip.name}</h3>
                    <p className="text-sm text-gray-400 flex items-center gap-2 mb-6">
                      <Calendar size={14} /> {trip.dates}
                    </p>
                    
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Trip Readiness</span>
                        <span>{trip.progress}%</span>
                      </div>
                      <div className="h-2 bg-navy rounded-full overflow-hidden border border-white/10">
                        <div 
                          className="h-full bg-gradient-to-r from-electricBlue to-cyan-400 rounded-full"
                          style={{ width: `${trip.progress}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
              
              {/* Create New Trip Card */}
              <Link href="/plan" className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center border-dashed border-white/20 hover:border-electricBlue hover:bg-electricBlue/5 transition-all cursor-pointer min-h-[220px]">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 text-electricBlue group-hover:scale-110 transition-transform">
                  <Map size={24} />
                </div>
                <h3 className="font-bold">Plan a New Trip</h3>
              </Link>
            </div>

            {/* Travel Checklist */}
            <div className="mt-8">
              <h2 className="text-2xl font-serif text-gold mb-4">Preparation Checklist</h2>
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-medium mb-4 text-gray-300">Summer in Kyoto</h3>
                <div className="space-y-3">
                  {checklist.map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => toggleChecklist(item.id)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
                    >
                      {item.done ? (
                        <CheckCircle2 className="text-gold group-hover:scale-110 transition-transform" size={20} />
                      ) : (
                        <Circle className="text-gray-500 group-hover:text-white transition-colors" size={20} />
                      )}
                      <span className={item.done ? 'text-gray-500 line-through' : 'text-white'}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full min-h-[400px] glass-card rounded-2xl border-dashed border-white/10">
            <h2 className="text-3xl font-serif text-gray-400 mb-2">{activeTab}</h2>
            <p className="text-gray-500">This section is coming soon in a future update.</p>
            <button onClick={() => setActiveTab('My Trips')} className="mt-6 px-6 py-2 bg-electricBlue/20 text-electricBlue rounded-full hover:bg-electricBlue hover:text-white transition-colors">
              Return to My Trips
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
