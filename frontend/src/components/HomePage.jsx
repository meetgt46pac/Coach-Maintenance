import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings } from 'lucide-react';
import herobg from "../assets/home_bg.webp";

// --- IMPORT THE NEW COMPONENT ---
import ConfigModal from '../components/ConfigModal'; 

const HomePage = () => {
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(false); // Controls if Modal is visible

  const cards = [
    { title: "BRAKE SYSTEM", icon: "⚙️", path: "/brake-system", accent: "group-hover:text-red-400", border: "hover:border-red-500/50" },
    { title: "BOGIE & FRAME", icon: "🚂", path: "/bogie-frame", accent: "group-hover:text-blue-400", border: "hover:border-blue-500/50" },
    { title: "GENERAL SAFETY", icon: "🛡️", path: "/general-safety", accent: "group-hover:text-green-400", border: "hover:border-green-500/50" },
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center font-sans overflow-hidden">
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url('${herobg}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/70 backdrop-blur-[2px]"></div>

      {/* --- TOP RIGHT BUTTON --- */}
      <div className="absolute top-6 right-6 z-50">
        <button 
            onClick={() => setShowSettings(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md hover:bg-cyan-500/20 hover:border-cyan-500/50 text-gray-200 hover:text-white transition-all shadow-lg group"
        >
            <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
            <span className="font-bold tracking-wider text-sm">SYSTEM CONFIG</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-center">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 drop-shadow-2xl">
            MAINTENANCE HUB
          </h1>
          <p className="text-xl text-gray-300 tracking-[0.2em] uppercase font-light border-t border-gray-600 pt-4 inline-block">
            Select Diagnostic Module
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {cards.map((card, idx) => (
            <button
              key={idx}
              onClick={() => navigate(card.path)}
              className={`
                group relative h-80 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-md
                flex flex-col items-center justify-center gap-6 transition-all duration-500
                hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]
                ${card.border}
              `}
            >
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className={`text-7xl filter drop-shadow-lg transition-colors duration-300 ${card.accent} text-white/80`}>
                {card.icon}
              </span>
              <div className="relative z-10 text-center">
                <h2 className="text-2xl font-bold text-white tracking-widest mb-2 group-hover:tracking-[0.15em] transition-all duration-300">
                  {card.title}
                </h2>
                <span className="text-xs text-gray-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  Initialize →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* --- RENDER THE CONFIG MODAL HERE --- */}
      {/* We pass 'isOpen' to tell it to show, and 'onClose' to tell it how to close */}
      <ConfigModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />

    </div>
  );
};

export default HomePage;