import React, { useState } from 'react';

// --- 1. CONFIGURATION: Safety Systems ---
const SAFETY_SYSTEMS = [
  {
    id: 'generalSafety',
    title: "General Safety",
    icon: "🛡️",
    color: "orange", // Safety Warning Color
    inputs: [
      { id: 'arbBushes', label: 'Anti Roll Bar Bushes', type: 'select', options: ['Intact', 'Worn', 'Perished'] },
      { id: 'yawDamper', label: 'Yaw Damper Condition', type: 'select', options: ['Functional', 'Leaking', 'Defective'] },
      { id: 'yawDamperForce', label: 'Yaw Damper Resistance (kN)', type: 'number' },
      { id: 'latBumpStop', label: 'Lateral Bump Stop', type: 'select', options: ['Intact', 'Damaged', 'Missing'] },
      { id: 'tractionRodBush', label: 'Traction Rod Bush', type: 'select', options: ['Good', 'Cracked', 'Worn'] },
    ]
  }
];

const Safety = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [results, setResults] = useState({});

  // --- Logic: Check for Safety Hazards ---
  const calculateStatus = (data) => {
    const values = Object.values(data);
    const criticalKeywords = ['Worn', 'Perished', 'Leaking', 'Defective', 'Damaged', 'Missing', 'Cracked'];
    
    const hasIssues = values.some(val => 
      criticalKeywords.some(keyword => val.toString().includes(keyword))
    );
    
    return hasIssues ? 'ATTENTION' : 'SAFE';
  };

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    const status = calculateStatus(data);
    
    setResults(prev => ({
      ...prev,
      [activeModal.id]: { data, status, timestamp: new Date().toLocaleTimeString() }
    }));
    
    setActiveModal(null);
  };

  // Helper for dynamic intense neon glows
  const getIntenseGlow = (color) => {
    // Specialized orange glow for safety
    if (color === 'orange') return 'shadow-[0_0_30px_rgba(249,115,22,0.6)] border-orange-500';
    return 'shadow-[0_0_30px_rgba(255,255,255,0.2)] border-white/20';
  };

  return (
    <div className="relative min-h-screen w-full font-sans overflow-x-hidden text-gray-100 perspective-1000">
      
      {/* --- 0. FUTURISTIC BACKGROUND ENVIRONMENT --- */}
      <div className="fixed inset-0 z-0 bg-[#050a14]">
        {/* Base Image with Blur */}
        <div className="absolute inset-0 bg-cover bg-center opacity-30 blur-md scale-110" 
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596525737227-897d91d7522d?q=80&w=2574&auto=format&fit=crop')` }} />
        
        {/* Moving 3D Grid Floor Perspective */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,#000_100%),linear-gradient(to_right,rgba(249,115,22,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:perspective(1000px)_rotateX(60deg)] animate-grid-move origin-top"></div>
        
        {/* Radial Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_90%)]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-overlay"></div>
      </div>

      {/* --- CONTENT CONTAINER --- */}
      <div className="relative z-10 flex flex-col items-center py-12 px-4 w-full max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-20 animate-fade-in-down relative">
          <div className="animate-float">
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-orange-300 via-amber-500 to-red-600 mb-4 drop-shadow-[0_0_25px_rgba(249,115,22,0.8)] tracking-tight">
                SAFETY PROTOCOLS
            </h1>
          </div>
          <div className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full mb-6 animate-pulse"></div>
          <p className="text-orange-200/80 tracking-[0.3em] uppercase text-sm font-bold">
              <span className="inline-block animate-pulse mx-2">●</span> Secure Checkpoints Online <span className="inline-block animate-pulse mx-2">●</span>
          </p>
        </div>

        {/* --- MAIN GRID --- */}
        {/* Using CSS Grid to center the single item nicely, but scalable for more */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
          
          {SAFETY_SYSTEMS.map((system) => {
            const result = results[system.id];
            
            return (
              <div key={system.id} className="flex flex-col gap-8 group perspective-container md:col-start-2">
                
                {/* 1. THE 3D BUTTON (Interactive Card) */}
                <button 
                  onClick={() => setActiveModal(system)}
                  className={`
                    relative h-64 rounded-3xl border backdrop-blur-xl transition-all duration-500 ease-out
                    flex flex-col items-center justify-center gap-6 cursor-pointer overflow-hidden
                    hover:-translate-y-4 hover:rotate-x-12 [transform-style:preserve-3d]
                    ${result ? getIntenseGlow(system.color) : 'border-white/10 bg-white/5 hover:border-orange-400/50 hover:bg-orange-900/20'}
                  `}
                >
                    {/* Scanning Beam Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-scan-beam opacity-0 group-hover:opacity-100 pointer-events-none"></div>

                    {/* Internal Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${result ? 'opacity-40' : 'opacity-10'} from-orange-500/30 to-transparent transition-opacity duration-500`}></div>

                    {/* Icon (3D Float) */}
                    <div className="text-7xl filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] z-20 [transform:translateZ(40px)]">
                        <span className="block animate-slow-spin-3d">{system.icon}</span>
                    </div>

                    {/* Title */}
                    <div className="z-20 text-center [transform:translateZ(30px)]">
                        <span className="text-2xl font-extrabold uppercase tracking-wider text-white group-hover:text-orange-200 transition-colors drop-shadow-lg">
                            {system.title}
                        </span>
                    </div>

                    {/* Completed Badge */}
                    {result && (
                        <div className={`absolute bottom-6 text-xs font-bold px-4 py-1.5 rounded-full border shadow-[0_0_15px_currentColor] animate-pulse z-30 [transform:translateZ(50px)]
                            ${result.status === 'SAFE' ? 'text-green-300 bg-green-900/50 border-green-400/50' : 'text-orange-300 bg-orange-900/50 border-orange-400/50'}
                        `}>
                            ✓ CHECK COMPLETE
                        </div>
                    )}
                </button>

                {/* 2. THE RESULT PANEL (Futuristic Display) */}
                {result ? (
                  // FILLED RESULT CARD
                  <div className={`
                    relative w-full h-80 rounded-3xl overflow-hidden animate-slide-up backdrop-blur-xl border-2
                    bg-gradient-to-b from-black/60 to-black/80
                    ${result.status === 'SAFE' ? 'border-green-500 shadow-[0_0_30px_-5px_rgba(34,197,94,0.5)]' : 'border-orange-500 shadow-[0_0_30px_-5px_rgba(249,115,22,0.5)]'}
                    hover:-translate-y-2 transition-transform duration-500
                  `}>
                     {/* Header */}
                     <div className={`p-4 flex justify-between items-center border-b bg-black/40 ${result.status === 'SAFE' ? 'border-green-500/30' : 'border-orange-500/30'}`}>
                        <span className="text-xs font-bold text-gray-300 uppercase tracking-[0.2em]">Safety Report</span>
                        <span className={`px-4 py-1 rounded-full text-xs font-black tracking-wider shadow-lg animate-pulse-intense ${result.status === 'SAFE' ? 'bg-green-900/60 text-green-400 border border-green-400' : 'bg-orange-900/60 text-orange-400 border border-orange-400'}`}>
                          {result.status}
                        </span>
                     </div>
                     
                     {/* Data List */}
                     <div className="p-6 overflow-y-auto h-full pb-14 relative">
                       {/* Glowing Center Line */}
                       <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${result.status === 'SAFE' ? 'from-green-500' : 'from-orange-500'} opacity-30`}></div>
                       
                       <div className="grid grid-cols-1 gap-4 pl-4">
                          {Object.entries(result.data).map(([key, val]) => (
                            <div key={key} className="flex flex-col border-b border-white/5 pb-2">
                              <span className="text-orange-300/70 capitalize text-[10px] font-bold tracking-widest mb-1">{key}</span>
                              <span className={`text-sm font-bold ${['Perished', 'Leaking', 'Damaged', 'Missing', 'Cracked'].some(k => val.toString().includes(k)) ? 'text-orange-500 drop-shadow-[0_0_8px_orange]' : 'text-white'}`}>
                                {val}
                              </span>
                            </div>
                          ))}
                       </div>
                     </div>
                     
                     <div className="absolute bottom-0 w-full bg-black/80 p-2 text-[10px] text-gray-500 text-right uppercase tracking-widest border-t border-white/10">
                       Log: {result.timestamp}
                     </div>
                  </div>
                ) : (
                  // EMPTY PLACEHOLDER (Radar Animation)
                  <div className="relative w-full h-80 rounded-3xl border-2 border-dashed border-orange-800/50 bg-black/20 flex flex-col items-center justify-center overflow-hidden backdrop-blur-md">
                    {/* Radar Sweep */}
                    <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(249,115,22,0)_0deg,rgba(249,115,22,0.15)_360deg)] animate-radar-sweep opacity-50"></div>
                    <div className="absolute w-40 h-40 rounded-full border border-orange-500/20 animate-ping-slow"></div>
                    
                    <span className="text-4xl mb-4 opacity-40 animate-bounce">{system.icon}</span>
                    <span className="text-orange-300/50 font-bold uppercase tracking-[0.2em] text-xs animate-pulse">
                        Awaiting Safety Check...
                    </span>
                  </div>
                )}

              </div>
            );
          })}

        </div>
      </div>

      {/* --- MODAL POPUP (Sci-Fi Interface) --- */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-[10px] flex items-center justify-center z-50 p-4 animate-fade-in">
          
          <div 
            className="relative bg-[#0a0a0a] rounded-[2rem] w-full max-w-lg overflow-hidden animate-modal-slide-in border-2 border-orange-500/30 shadow-[0_0_100px_rgba(249,115,22,0.2)]"
            style={{ perspective: '1000px' }}
          >
            
            {/* Neon Edges */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600 shadow-[0_0_20px_currentColor]`}></div>

            {/* Header */}
            <div className="p-8 flex justify-between items-center shrink-0 bg-white/5 border-b border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,transparent,rgba(249,115,22,0.1),transparent)] animate-scan-fast"></div>
              <div className="z-10 flex items-center gap-4">
                <span className="text-4xl animate-slow-spin-3d filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{activeModal.icon}</span>
                <div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight">{activeModal.title}</h2>
                  <p className="text-orange-300 text-xs tracking-[0.2em] uppercase font-bold mt-1">Verify Components</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="z-10 w-10 h-10 rounded-full border border-white/10 hover:border-orange-500/50 hover:bg-orange-500/20 hover:text-orange-400 text-white flex items-center justify-center transition-all duration-300 text-xl hover:rotate-90">
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="p-8 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.05)_0%,transparent_70%)] overflow-y-auto max-h-[60vh]">
              <div className="flex flex-col gap-6">
                {activeModal.inputs.map((input) => (
                  <div key={input.id} className="flex flex-col gap-2 group [transform-style:preserve-3d] hover:translate-z-10 transition-transform">
                    <label className="text-xs font-bold text-orange-400 uppercase tracking-[0.2em] pl-2 group-hover:text-orange-200 transition-colors">
                        {input.label}
                    </label>
                    {input.type === 'select' ? (
                      <div className="relative">
                        <select name={input.id} className="w-full bg-[#111] border-2 border-orange-900/50 rounded-xl px-4 py-3 text-white focus:border-orange-400 focus:shadow-[0_0_25px_rgba(249,115,22,0.4)] outline-none appearance-none transition-all duration-300 hover:border-orange-700 tracking-wider font-medium" required>
                            <option value="" className="bg-gray-900">Select Condition...</option>
                            {input.options.map(opt => <option key={opt} value={opt} className="bg-gray-900">{opt}</option>)}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-orange-500 text-sm animate-pulse">▼</div>
                      </div>
                    ) : (
                      <input 
                        type="number" 
                        name={input.id} 
                        step="0.01" 
                        placeholder="0.00" 
                        className="w-full bg-[#111] border-2 border-orange-900/50 rounded-xl px-4 py-3 text-white placeholder-gray-700 focus:border-orange-400 focus:shadow-[0_0_25px_rgba(249,115,22,0.4)] outline-none transition-all duration-300 hover:border-orange-700 text-lg tracking-wider font-bold font-mono" 
                        required 
                      />
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex gap-4 pt-6 border-t border-orange-500/20 relative z-20">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 py-3 text-gray-400 font-bold hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase text-xs tracking-[0.2em] border border-transparent hover:border-white/20">
                  Cancel
                </button>
                <button type="submit" className="relative overflow-hidden group flex-1 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-black rounded-xl shadow-[0_0_30px_rgba(249,115,22,0.5)] hover:shadow-[0_0_50px_rgba(249,115,22,0.8)] transform hover:scale-105 transition-all uppercase text-sm tracking-[0.2em]">
                  <span className="relative z-10">Confirm Safe</span>
                  <div className="absolute inset-0 h-full w-1/2 bg-white/30 skew-x-[45deg] -translate-x-[150%] group-hover:translate-x-[250%] transition-transform duration-700 ease-in-out"></div>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* --- ADVANCED CSS ANIMATIONS --- */}
      <style>{`
        @keyframes slow-spin-3d { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
        @keyframes scan-beam { 0% { transform: translateX(-100%) skewX(-12deg); } 100% { transform: translateX(200%) skewX(-12deg); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes pulse-intense { 0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 0 rgba(0,0,0,0); } 50% { opacity: 0.8; transform: scale(1.05); box-shadow: 0 0 20px currentColor; } }
        @keyframes grid-move { 0% { background-position: 0 0; } 100% { background-position: 0 4rem; } }
        @keyframes radar-sweep { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ping-slow { 75%, 100% { transform: scale(1.5); opacity: 0; } }
        @keyframes fade-in-down { 0% { opacity: 0; transform: translateY(-30px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes slide-up { 0% { transform: translateY(50px) scale(0.9); opacity: 0; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
        @keyframes modal-slide-in { 0% { transform: translateY(100%) scale(0.8) rotateX(20deg); opacity: 0; } 100% { transform: translateY(0) scale(1) rotateX(0deg); opacity: 1; } }
        @keyframes scan-fast { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }

        .animate-slow-spin-3d { animation: slow-spin-3d 8s linear infinite; }
        .animate-scan-beam { animation: scan-beam 3s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-intense { animation: pulse-intense 2s ease-in-out infinite; }
        .animate-grid-move { animation: grid-move 2s linear infinite; }
        .animate-radar-sweep { animation: radar-sweep 4s linear infinite; }
        .animate-ping-slow { animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite; }
        .animate-fade-in-down { animation: fade-in-down 1s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-modal-slide-in { animation: modal-slide-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-scan-fast { animation: scan-fast 2s linear infinite; }
        .hover\:rotate-x-12:hover { transform: rotateX(12deg); }
        .hover\:translate-z-10:hover { transform: translateZ(10px); }
      `}</style>
    </div>
  );
}

export default Safety;