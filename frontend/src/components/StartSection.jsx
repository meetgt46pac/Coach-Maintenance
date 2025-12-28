import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import bg_img from "../assets/startpage_img.png"

const StartSection = () => {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  // Trigger animations on mount
  useEffect(() => {
    setLoaded(true);
  }, []);

  // REPLACE THIS STRING WITH THE LOCAL PATH TO YOUR UPLOADED IMAGE
  // Based on your uploads, the clean purple tech one is best:
  //const bgImage = "./.jpg"; 

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-sans">
      
      {/* --- 1. BACKGROUND LAYER (With Slow Zoom Animation) --- */}
      <div 
        className={`absolute inset-0 transition-transform duration-[10s] ease-out ${loaded ? 'scale-110' : 'scale-100'}`}
      >
        <img 
          src={bg_img} 
          alt="Railway Tech Background" 
          className="h-full w-full object-cover opacity-80"
        />
      </div>

      {/* --- 2. TECH OVERLAYS (The Futuristic Look) --- */}
      
      {/* A. Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      
      {/* B. Dark Gradient (Bottom Up) for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

      {/* C. The "Scanner" Animation (Moving Line) */}
      <div className="absolute inset-0 z-0 pointer-events-none animate-scan">
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.8)] opacity-50"></div>
      </div>

      {/* --- 3. MAIN CONTENT --- */}
      <div className="relative z-10 flex h-full flex-col items-center justify-end pb-24 text-center px-4">
        
        {/* Animated Title */}
        <div className={`transition-all duration-1000 ease-out transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-cyan-400 tracking-[0.5em] text-sm md:text-lg font-bold uppercase mb-2 drop-shadow-lg">
            System Online • Ready for Diagnosis
          </h2>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter drop-shadow-2xl">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-cyan-200">
              RAILWAY DIAGNOSTICS
            </span>
          </h1>
        </div>

        {/* Futuristic Start Button */}
        <button 
          onClick={() => navigate('/home')} 
          className={`
            group relative px-12 py-5 bg-transparent overflow-hidden rounded-full 
            transition-all duration-700 ease-out transform
            ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 delay-300'}
          `}
        >
          {/* Button Glow Effects */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-cyan-600 opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
          <div className="absolute inset-0 w-full h-full border border-cyan-500/50 rounded-full blur-[2px] group-hover:blur-[6px] transition-all duration-300"></div>
          <div className="absolute inset-0 w-full h-full border-2 border-white/20 rounded-full group-hover:border-cyan-400 transition-colors duration-300"></div>

          {/* Button Content */}
          <div className="relative flex items-center gap-4">
            <span className="text-2xl font-bold text-white tracking-widest group-hover:text-cyan-100 transition-colors">
              INITIALIZE SYSTEM
            </span>
            {/* Arrow Icon with Slide Animation */}
            <span className="text-2xl text-cyan-400 group-hover:translate-x-2 transition-transform duration-300">
              ➔
            </span>
          </div>
        </button>

        {/* Footer Status Text */}
        <p className="mt-8 text-gray-500 text-xs uppercase tracking-widest animate-pulse">
          Secure Connection Established
        </p>

      </div>

      {/* --- 4. CSS STYLES (Inline for Copy-Paste ease) --- */}
      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        .animate-scan {
          animation: scan 4s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default StartSection;