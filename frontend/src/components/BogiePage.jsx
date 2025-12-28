import React, { useState } from 'react';

// --- 1. CONFIGURATION: Bogie Systems & Inputs ---
const BOGIE_SYSTEMS = [
  {
    id: 'wheelset',
    title: "Wheelset",
    icon: "🚂",
    color: "blue", // Futuristic blue
    inputs: [
      { id: 'wheelDiameter', label: 'Wheel Diameter (mm)', type: 'number' },
      { id: 'treadWear', label: 'Tread Wear (Radial)', type: 'number' },
      { id: 'flangeThickness', label: 'Flange Thickness (mm)', type: 'number' },
      { id: 'wheelProfile', label: 'Wheel Profile', type: 'select', options: ['Standard', 'Worn', 'Hollow Tyre'] },
      { id: 'wheelCrack', label: 'Wheel Crack', type: 'select', options: ['None', 'Detected'] },
      { id: 'wheelSeat', label: 'Wheel Seat (Axle)', type: 'select', options: ['Intact', 'Loose'] },
      { id: 'tyreMarks', label: 'Tyre Marks', type: 'select', options: ['Aligned', 'Shifted'] },
      { id: 'axleJournalDia', label: 'Axle Journal Dia', type: 'number' },
      { id: 'flangeHeight', label: 'Flange Height', type: 'number' },
    ]
  },
  {
    id: 'ctrb',
    title: "CTRB Analysis",
    icon: "⚙️",
    color: "red", // Warning red
    inputs: [
      { id: 'noise', label: 'Noise & Smoothness', type: 'select', options: ['Smooth', 'Abnormal Noise', 'Grinding'] },
      { id: 'endPlay', label: 'End Play (Axle Clearance)', type: 'number' },
      { id: 'sealCondition', label: 'Seal Condition', type: 'select', options: ['Intact', 'Leaking/Damaged'] },
      { id: 'pitting', label: 'Race Pitting', type: 'select', options: ['None', 'Minor', 'Severe'] },
      { id: 'fitmentPlay', label: 'Fitment Play On Axle', type: 'number' },
    ]
  },
  {
    id: 'axlebox',
    title: "Axle Box",
    icon: "📦",
    color: "yellow", // Caution yellow
    inputs: [
      { id: 'housing', label: 'Axle Box Housing', type: 'select', options: ['OK', 'Cracked', 'Deformed'] },
      { id: 'pad', label: 'Axle Box Pad', type: 'select', options: ['Intact', 'Worn Out'] },
      { id: 'clearance', label: 'Guidance Clearance', type: 'number' },
    ]
  },
  {
    id: 'primarySusp',
    title: "Pri. Suspension",
    icon: "🔩",
    color: "green", // Stable green
    inputs: [
      { id: 'chevron', label: 'Chevron Spring', type: 'select', options: ['OK', 'Sagging', 'Perished'] },
      { id: 'padWear', label: 'Spring Pad Wear', type: 'number' },
      { id: 'wearPlates', label: 'Wear Plates', type: 'select', options: ['OK', 'Worn Limit Reached'] },
      { id: 'guideBush', label: 'Guide Bush', type: 'select', options: ['Good', 'Damaged'] },
    ]
  },
  {
    id: 'secondarySusp',
    title: "Sec. Suspension",
    icon: "🎈",
    color: "purple", // Deep purple
    inputs: [
      { id: 'airPressure', label: 'Air Spring Pressure', type: 'number' },
      { id: 'rubberBellow', label: 'Rubber Bellow', type: 'select', options: ['Good', 'Cracked/Bulged'] },
      { id: 'levelingValve', label: 'Levelling Valve', type: 'select', options: ['Functional', 'Stuck/Leaking'] },
      { id: 'bogieHeight', label: 'Height (Bogie to Coach)', type: 'number' },
    ]
  },
  {
    id: 'bogieFrame',
    title: "Frame Structure",
    icon: "🏗️",
    color: "cyan", // High-tech cyan
    inputs: [
      { id: 'frame', label: 'Bogie Frame', type: 'select', options: ['Good', 'Corroded', 'Bent'] },
      { id: 'crossMember', label: 'Cross Member', type: 'select', options: ['Good', 'Cracked'] },
      { id: 'sideFrameCrack', label: 'Side Frame Crack', type: 'select', options: ['None', 'Detected'] },
    ]
  }
];

const BogiePage = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [results, setResults] = useState({});

  // Logic: Check for failure keywords
  const calculateStatus = (data) => {
    const values = Object.values(data);
    const criticalKeywords = ['Detected', 'Loose', 'Shifted', 'Abnormal', 'Grinding', 'Leaking', 'Damaged', 'Severe', 'Cracked', 'Deformed', 'Worn Out', 'Perished', 'Stuck', 'Corroded', 'Bent'];
    const hasIssues = values.some(val =>
      criticalKeywords.some(keyword => val.toString().includes(keyword))
    );
    return hasIssues ? 'ATTENTION' : 'GOOD';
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

  // Helper for dynamic intense neon glows based on system color
  const getIntenseGlow = (color) => {
    const glows = {
      blue: 'shadow-[0_0_30px_rgba(59,130,246,0.6)] border-blue-500',
      red: 'shadow-[0_0_30px_rgba(239,68,68,0.6)] border-red-500',
      yellow: 'shadow-[0_0_30px_rgba(234,179,8,0.6)] border-yellow-500',
      green: 'shadow-[0_0_30px_rgba(34,197,94,0.6)] border-green-500',
      purple: 'shadow-[0_0_30px_rgba(168,85,247,0.6)] border-purple-500',
      cyan: 'shadow-[0_0_30px_rgba(6,182,212,0.6)] border-cyan-500',
    };
    return glows[color] || 'shadow-[0_0_30px_rgba(255,255,255,0.2)] border-white/20';
  };

  return (
    <div className="relative min-h-screen w-full font-sans overflow-x-hidden text-gray-100 perspective-1000">

      {/* --- 0. FUTURISTIC BACKGROUND ENVIRONMENT --- */}
      <div className="fixed inset-0 z-0 bg-[#050a14]">
        {/* Base Image with Blur */}
        <div className="absolute inset-0 bg-cover bg-center opacity-30 blur-md scale-110"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2684&auto=format&fit=crop')` }} />

        {/* Moving 3D Grid Floor Perspective */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,#000_100%),linear-gradient(to_right,rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:perspective(1000px)_rotateX(60deg)] animate-grid-move origin-top"></div>

        {/* Radial Vignette & Noise Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_90%)]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-overlay"></div>
      </div>

      {/* --- CONTENT CONTAINER --- */}
      <div className="relative z-10 flex flex-col items-center py-12 px-4 w-full max-w-7xl mx-auto">

        {/* --- HEADER --- */}
        <div className="text-center mb-16 animate-fade-in-down relative">
          <div className="animate-float">
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 via-blue-500 to-purple-600 mb-4 drop-shadow-[0_0_25px_rgba(6,182,212,0.8)] tracking-tight">
              BOGIE SYSTEMS
            </h1>
          </div>
          <div className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full mb-6 animate-pulse"></div>
          <p className="text-purple-200/80 tracking-[0.3em] uppercase text-sm font-bold">
            <span className="inline-block animate-pulse mx-2">●</span> Diagnostic Array Online <span className="inline-block animate-pulse mx-2">●</span>
          </p>
        </div>

        {/* --- MAIN GRID --- */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 gap-y-16">

          {BOGIE_SYSTEMS.map((system) => {
            const result = results[system.id];

            return (
              <div key={system.id} className="flex flex-col gap-8 group perspective-container">

                {/* 1. THE 3D BUTTON (Interactive Card) */}
                <button
                  onClick={() => setActiveModal(system)}
                  className={`
                    relative h-56 rounded-3xl border backdrop-blur-xl transition-all duration-500 ease-out
                    flex flex-col items-center justify-center gap-4 cursor-pointer overflow-hidden
                    hover:-translate-y-4 hover:rotate-x-12 [transform-style:preserve-3d]
                    ${result ? getIntenseGlow(system.color) : 'border-white/10 bg-white/5 hover:border-cyan-400/50 hover:bg-cyan-900/20'}
                  `}
                >
                  {/* Scanning Beam Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-scan-beam opacity-0 group-hover:opacity-100 pointer-events-none"></div>

                  {/* Internal Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${result ? 'opacity-40' : 'opacity-10'} from-${system.color}-500/30 to-transparent transition-opacity duration-500`}></div>

                  {/* Icon (3D Float) */}
                  <div className="text-6xl filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] z-20 [transform:translateZ(40px)]">
                    <span className="block animate-slow-spin-3d">{system.icon}</span>
                  </div>

                  {/* Title */}
                  <div className="z-20 text-center [transform:translateZ(30px)]">
                    <span className="text-xl font-extrabold uppercase tracking-wider text-white group-hover:text-cyan-200 transition-colors drop-shadow-lg">
                      {system.title}
                    </span>
                  </div>

                  {/* Completed Badge */}
                  {result && (
                    <div className={`absolute bottom-4 text-xs font-bold px-4 py-1.5 rounded-full border shadow-[0_0_15px_currentColor] animate-pulse z-30 [transform:translateZ(50px)]
                            ${result.status === 'GOOD' ? 'text-green-300 bg-green-900/50 border-green-400/50' : 'text-red-300 bg-red-900/50 border-red-400/50'}
                        `}>
                      ✓ SCAN COMPLETE
                    </div>
                  )}
                </button>

                {/* 2. THE RESULT PANEL (Futuristic Display) */}
                {result ? (
                  // FILLED RESULT CARD
                  <div className={`
                    relative w-full h-72 rounded-3xl overflow-hidden animate-slide-up backdrop-blur-xl border-2
                    bg-gradient-to-b from-black/60 to-black/80
                    ${result.status === 'GOOD' ? 'border-green-500 shadow-[0_0_30px_-5px_rgba(34,197,94,0.5)]' : 'border-red-500 shadow-[0_0_30px_-5px_rgba(239,68,68,0.5)]'}
                    hover:-translate-y-2 transition-transform duration-500
                  `}>
                    {/* Header */}
                    <div className={`p-4 flex justify-between items-center border-b bg-black/40 ${result.status === 'GOOD' ? 'border-green-500/30' : 'border-red-500/30'}`}>
                      <span className="text-xs font-bold text-gray-300 uppercase tracking-[0.2em]">Status Report</span>
                      <span className={`px-4 py-1 rounded-full text-xs font-black tracking-wider shadow-lg animate-pulse-intense ${result.status === 'GOOD' ? 'bg-green-900/60 text-green-400 border border-green-400' : 'bg-red-900/60 text-red-500 border border-red-500'}`}>
                        {result.status}
                      </span>
                    </div>

                    {/* Data List */}
                    <div className="p-5 overflow-y-auto h-full pb-12 relative">
                      {/* Glowing Center Line */}
                      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${result.status === 'GOOD' ? 'from-green-500' : 'from-red-500'} opacity-30`}></div>

                      <div className="grid grid-cols-1 gap-3 pl-4">
                        {Object.entries(result.data).slice(0, 5).map(([key, val]) => (
                          <div key={key} className="flex justify-between items-center border-b border-white/5 pb-2">
                            <span className="text-cyan-300/70 capitalize text-[10px] font-bold tracking-widest">{key}</span>
                            <span className={`text-sm font-bold ${val.toString().match(/Crit|Fail|Crack|Loose|Shift|Nois|Leak|Damag|Sag|Stuck|Worn|Pitted/) ? 'text-red-400 drop-shadow-[0_0_5px_red]' : 'text-white'}`}>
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
                  <div className="relative w-full h-72 rounded-3xl border-2 border-dashed border-purple-800/50 bg-black/20 flex flex-col items-center justify-center overflow-hidden backdrop-blur-md">
                    {/* Radar Sweep */}
                    <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(168,85,247,0)_0deg,rgba(168,85,247,0.15)_360deg)] animate-radar-sweep opacity-50"></div>
                    <div className="absolute w-40 h-40 rounded-full border border-purple-500/20 animate-ping-slow"></div>

                    <span className="text-4xl mb-4 opacity-40 animate-bounce">{system.icon}</span>
                    <span className="text-purple-300/50 font-bold uppercase tracking-[0.2em] text-xs animate-pulse">
                      Awaiting Signal...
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
            className="relative bg-[#0a0a0a] rounded-[2rem] w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden animate-modal-slide-in border-2 border-purple-500/30 shadow-[0_0_100px_rgba(168,85,247,0.2)]"
            style={{ perspective: '1000px' }}
          >

            {/* Neon Edges */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-blue-400 to-purple-600 shadow-[0_0_20px_currentColor]`}></div>

            {/* Header */}
            <div className="p-8 flex justify-between items-center shrink-0 bg-white/5 border-b border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,transparent,rgba(168,85,247,0.1),transparent)] animate-scan-fast"></div>
              <div className="z-10 flex items-center gap-6">
                <span className="text-5xl animate-slow-spin-3d filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{activeModal.icon}</span>
                <div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight">{activeModal.title}</h2>
                  <p className="text-purple-300 text-xs tracking-[0.2em] uppercase font-bold mt-1">Initialize Parameter Sequence</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="z-10 w-12 h-12 rounded-full border border-white/10 hover:border-red-500/50 hover:bg-red-500/20 hover:text-red-400 text-white flex items-center justify-center transition-all duration-300 text-2xl hover:rotate-90">
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-10 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.05)_0%,transparent_70%)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {activeModal.inputs.map((input) => (
                  <div key={input.id} className="flex flex-col gap-3 group [transform-style:preserve-3d] hover:translate-z-10 transition-transform">
                    <label className="text-xs font-bold text-purple-400 uppercase tracking-[0.2em] pl-2 group-hover:text-purple-200 transition-colors">
                      {input.label}
                    </label>
                    {input.type === 'select' ? (
                      <div className="relative">
                        <select name={input.id} className="w-full bg-[#111] border-2 border-purple-900/50 rounded-xl px-5 py-4 text-white focus:border-purple-400 focus:shadow-[0_0_25px_rgba(168,85,247,0.4)] outline-none appearance-none transition-all duration-300 hover:border-purple-700 tracking-wider font-medium" required>
                          <option value="" className="bg-gray-900">Select...</option>
                          {input.options.map(opt => <option key={opt} value={opt} className="bg-gray-900 text-lg">{opt}</option>)}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-purple-500 text-sm animate-pulse">▼</div>
                      </div>
                    ) : (
                      <input
                        type="number"
                        name={input.id}
                        step="0.01"
                        placeholder="0.00"
                        className="w-full bg-[#111] border-2 border-purple-900/50 rounded-xl px-5 py-4 text-white placeholder-gray-700 focus:border-purple-400 focus:shadow-[0_0_25px_rgba(168,85,247,0.4)] outline-none transition-all duration-300 hover:border-purple-700 text-xl tracking-wider font-bold font-mono"
                        required
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-6 pt-6 border-t border-purple-500/20 relative z-20">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 py-4 text-gray-400 font-bold hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase text-xs tracking-[0.2em] border border-transparent hover:border-white/20">
                  Abort
                </button>
                <button type="submit" className="relative overflow-hidden group flex-[2] py-4 bg-gradient-to-r from-purple-700 to-blue-700 hover:from-purple-500 hover:to-blue-500 text-white font-black rounded-xl shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_50px_rgba(168,85,247,0.8)] transform hover:scale-105 transition-all uppercase text-sm tracking-[0.2em]">
                  <span className="relative z-10">Engage Analysis</span>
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

export default BogiePage;