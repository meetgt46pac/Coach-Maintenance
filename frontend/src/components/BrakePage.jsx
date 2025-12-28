import React, { useState } from 'react';
import axios from 'axios';

// --- 1. CONFIGURATION WITH SPECIFIC API ENDPOINTS ---
// We added 'apiEndpoint' to each item so the code knows where to send data.
const BRAKE_SYSTEMS = [
  {
    id: 'disc',
    title: "Disc Brake Analysis",
    icon: "⚙️",
    color: "cyan",
    apiEndpoint: "/api/brake/disc-analysis",
    inputs: [
      { id: 'discThickness', label: 'Disc Thickness (mm)', type: 'number' },
      { id: 'padThickness', label: 'Pad Thickness (mm)', type: 'number' },
      { id: 'actuator', label: 'Actuator Functionality', type: 'select', options: ['OK', 'Faulty', 'Jamming'] },
      { id: 'slackAdjuster', label: 'Slack Adjuster Play', type: 'select', options: ['Normal', 'High'] },
      { id: 'cylinderLeakage', label: 'Cylinder Leakage', type: 'select', options: ['None', 'Minor', 'Critical'] },
    ]
  },
  {
    id: 'emergency',
    title: "Emergency Brake",
    icon: "🚨",
    color: "red",
    apiEndpoint: "/api/brake/emergency-analysis", // <--- Unique URL
    inputs: [
      { id: 'evb', label: 'EB Valve (EVB)', type: 'select', options: ['Operational', 'Malfunction'] },
      { id: 'handBrake', label: 'Hand Brake', type: 'select', options: ['Released', 'Engaged'] },
      { id: 'isoValve', label: 'Isolation Valve', type: 'select', options: ['Open', 'Isolated'] },
      { id: 'cutOut', label: 'Cut-Out Cock', type: 'select', options: ['Open', 'Closed'] },
      { id: 'coupler', label: 'UIC Coupler', type: 'select', options: ['Connected', 'Loose'] },
      { id: 'cable', label: 'Continuity Cable', type: 'select', options: ['Intact', 'Broken'] },
    ]
  },
  {
    id: 'pneumatic',
    title: "Pneumatic Systems",
    icon: "💨",
    color: "yellow",
    apiEndpoint: "/api/brake/pneumatic-analysis", // <--- Unique URL
    inputs: [
      { id: 'bpPressure', label: 'BP Pressure (kg/cm²)', type: 'number' },
      { id: 'fpPressure', label: 'FP Pressure (kg/cm²)', type: 'number' },
      { id: 'bpLeakage', label: 'BP Leakage Rate', type: 'number' },
      { id: 'bcLeakage', label: 'BC Leakage', type: 'select', options: ['None', 'Minor', 'Major'] },
      { id: 'relayValve', label: 'Relay Valve', type: 'select', options: ['Serviceable', 'Defective'] },
      { id: 'distValve', label: 'Distributor Valve', type: 'select', options: ['Serviceable', 'Defective'] },
      { id: 'crTime', label: 'CR Charging Time (sec)', type: 'number' },
      { id: 'emTime', label: 'EM App. Time (sec)', type: 'number' },
    ]
  }
];

const BrakePage = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [results, setResults] = useState({});

  // Logic: Check for failure keywords
  const calculateStatus = (data) => {
    const values = Object.values(data);
    const criticalKeywords = ['Critical', 'Faulty', 'Jamming', 'Malfunction', 'Broken', 'Defective', 'Major'];
    const hasIssues = values.some(val => criticalKeywords.includes(val));
    return hasIssues ? 'FAIL' : 'PASS';
  };

  // --- 2. INTELLIGENT SAVE FUNCTION ---
  const handleSave = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    const status = calculateStatus(data);
    
    // We create a different payload based on which modal is open
    let payload = {};

    if (activeModal.id === 'disc') {
       payload = {
            discThickness: data.discThickness || 0,
            padThickness: data.padThickness || 0,
            actuatorStatus: data.actuator || 'N/A',
            slackAdjusterPlay: data.slackAdjuster || 'N/A',
            bcLeakage: data.cylinderLeakage || 'N/A',
            overallStatus: status
        };
    } 
    else if (activeModal.id === 'emergency') {
        payload = {
            type: 'emergency',
            evbStatus: data.evb,
            handBrake: data.handBrake,
            cableStatus: data.cable,
            overallStatus: status,
            timestamp: new Date()
        };
    } 
    else if (activeModal.id === 'pneumatic') {
        payload = {
            type: 'pneumatic',
            bpPressure: data.bpPressure,
            fpPressure: data.fpPressure,
            leakage: data.bpLeakage,
            overallStatus: status,
            timestamp: new Date()
        };
    }

    try {
        // Dynamic URL: We use the endpoint defined in the config above
        const url = `http://localhost:5000${activeModal.apiEndpoint}`;
        
        console.log(`Sending to: ${url}`); // Debugging help
        
        const response = await axios.post(url, payload);

        if (response.data.success) {
            // Update UI with the result
            setResults(prev => ({
              ...prev,
              [activeModal.id]: { data, status, timestamp: new Date().toLocaleTimeString() }
            }));
            
            setActiveModal(null);
            alert(`✅ ${activeModal.title} Saved Successfully!`);
        }

    } catch (error) {
        console.error("Axios Error:", error);
        alert("❌ Error connecting to server.");
    }
  };

  // Helper for dynamic intense neon glows
  const getIntenseGlow = (color) => {
    switch(color) {
      case 'red': return 'shadow-[0_0_30px_rgba(239,68,68,0.6)] border-red-500';
      case 'cyan': return 'shadow-[0_0_30px_rgba(6,182,212,0.6)] border-cyan-500';
      case 'yellow': return 'shadow-[0_0_30px_rgba(234,179,8,0.6)] border-yellow-500';
      default: return 'shadow-[0_0_30px_rgba(255,255,255,0.2)] border-white/20';
    }
  }

  return (
    <div className="relative min-h-screen w-full font-sans overflow-x-hidden text-gray-100 perspective-1000">
      
      {/* --- BACKGROUND --- */}
      <div className="fixed inset-0 z-0 bg-[#050a14]">
        <div className="absolute inset-0 bg-cover bg-center opacity-40 blur-md scale-110" 
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542300058-b94b8ab7411b?q=80&w=2574&auto=format&fit=crop')` }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,#000_100%),linear-gradient(to_right,rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:perspective(1000px)_rotateX(60deg)] animate-grid-move origin-top"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_90%)]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-overlay"></div>
      </div>

      {/* --- CONTENT CONTAINER --- */}
      <div className="relative z-10 flex flex-col items-center py-10 px-4 w-full max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-20 animate-fade-in-down relative">
            <div className="animate-float">
              <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 via-blue-500 to-purple-600 mb-4 drop-shadow-[0_0_25px_rgba(6,182,212,0.8)] tracking-tight">
                  BRAKE DIAGNOSTICS
              </h1>
            </div>
            <div className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full mb-6 animate-pulse"></div>
            <p className="text-cyan-200/80 tracking-[0.3em] uppercase text-sm font-bold">
                <span className="inline-block animate-pulse mx-2">●</span> System Online <span className="inline-block animate-pulse mx-2">●</span>
            </p>
        </div>

        {/* --- 3D BUTTON ROW --- */}
        <div style={{ perspective: '2000px' }} className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 px-4">
          {BRAKE_SYSTEMS.map((system) => {
            const result = results[system.id];
            let glowStyle = result ? getIntenseGlow(system.color) : 'border-white/10 bg-white/5 hover:border-cyan-400/50 hover:bg-cyan-900/20';

            return (
              <button 
                key={system.id}
                onClick={() => setActiveModal(system)}
                className={`
                  relative h-56 rounded-3xl border backdrop-blur-xl transition-all duration-500 ease-out
                  flex flex-col items-center justify-center gap-6 cursor-pointer overflow-hidden
                  group hover:-translate-y-4 hover:rotate-x-12 [transform-style:preserve-3d]
                  ${glowStyle}
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-scan-beam opacity-0 group-hover:opacity-100"></div>
                <div className={`absolute inset-0 bg-gradient-to-br ${system.color === 'red' ? 'from-red-500/30' : system.color === 'cyan' ? 'from-cyan-500/30' : 'from-yellow-500/30'} to-transparent opacity-20 group-hover:opacity-50 transition-opacity duration-500`}></div>
                <div className="text-7xl filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] z-20 [transform:translateZ(40px)]">
                    <span className="block animate-slow-spin-3d">{system.icon}</span>
                </div>
                <div className="z-20 text-center [transform:translateZ(30px)]">
                    <span className="text-xl font-extrabold uppercase tracking-wider text-white group-hover:text-cyan-200 transition-colors drop-shadow-lg">
                        {system.title}
                    </span>
                </div>
                 {result && (
                    <div className="absolute bottom-4 text-xs font-bold text-green-300 bg-green-900/50 px-4 py-1.5 rounded-full border border-green-400/50 shadow-[0_0_15px_rgba(74,222,128,0.5)] animate-pulse z-30 [transform:translateZ(50px)]">
                        ✓ DIAGNOSIS COMPLETE
                    </div>
                )}
              </button>
            );
          })}
        </div>

        {/* --- RESULTS GRID --- */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 px-4">
          {BRAKE_SYSTEMS.map((system) => {
            const result = results[system.id];
            if (!result) {
              return (
                <div key={system.id} className="relative hidden md:flex h-72 rounded-3xl border-2 border-dashed border-cyan-800/50 bg-black/20 items-center justify-center overflow-hidden backdrop-blur-md group">
                    <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(6,182,212,0)_0deg,rgba(6,182,212,0.2)_360deg)] animate-radar-sweep opacity-50"></div>
                    <div className="absolute w-48 h-48 rounded-full border border-cyan-500/30 animate-ping-slow"></div>
                    <div className="absolute w-32 h-32 rounded-full border border-cyan-500/40"></div>
                    <div className="z-10 flex flex-col items-center">
                      <span className="text-4xl mb-4 opacity-50 group-hover:opacity-100 transition-opacity animate-bounce">{system.icon}</span>
                      <span className="text-cyan-300/60 font-bold uppercase tracking-[0.2em] text-sm animate-pulse">
                          Awaiting Input Data...
                      </span>
                    </div>
                </div>
              );
            }

            const isPass = result.status === 'PASS';
            const statusColor = isPass ? 'green' : 'red';
            const borderColor = isPass ? 'border-green-500' : 'border-red-500';
            const neonShadow = isPass 
                ? 'shadow-[0_0_30px_-5px_rgba(34,197,94,0.7),inset_0_0_20px_-10px_rgba(34,197,94,0.5)]' 
                : 'shadow-[0_0_30px_-5px_rgba(239,68,68,0.7),inset_0_0_20px_-10px_rgba(239,68,68,0.5)]';

            return (
              <div key={system.id} className={`
                relative h-full rounded-3xl overflow-hidden animate-slide-up backdrop-blur-xl border-2
                bg-gradient-to-b from-black/60 to-black/80
                ${borderColor} ${neonShadow}
                hover:-translate-y-2 transition-transform duration-500
              `}>
                <div className={`p-6 flex justify-between items-center border-b bg-black/40 ${isPass ? 'border-green-500/30' : 'border-red-500/30'}`}>
                  <h3 className="font-bold text-xl text-gray-100 uppercase tracking-wide filter drop-shadow-sm">{system.title}</h3>
                  <span className={`px-5 py-2 rounded-full text-sm font-black tracking-wider shadow-lg animate-pulse-intense
                    ${isPass ? 'bg-green-900/60 text-green-400 border border-green-400' : 'bg-red-900/60 text-red-500 border border-red-500'}`}>
                    {result.status}
                  </span>
                </div>
                <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-4 text-sm relative">
                  <div className={`absolute left-1/2 top-6 bottom-6 w-px bg-gradient-to-b ${isPass ? 'from-green-500/0 via-green-500/50 to-green-500/0' : 'from-red-500/0 via-red-500/50 to-red-500/0'}`}></div>
                  {Object.entries(result.data).map(([key, val]) => (
                    <div key={key} className="flex flex-col z-10 px-2">
                      <span className="text-[10px] text-cyan-300/70 uppercase font-bold tracking-[0.15em] mb-1">{key}</span>
                      <span className={`text-lg font-medium ${['Critical', 'Faulty', 'Defective', 'Broken'].includes(val) ? 'text-red-500 font-black drop-shadow-[0_0_8px_rgba(239,68,68,1)]' : 'text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]'}`}>
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="bg-black/60 p-3 text-center text-[10px] text-gray-500 uppercase tracking-widest border-t border-white/5">
                  Log ID: {Date.now().toString().slice(-8)} • Time: {result.timestamp}
                </div>
              </div>
            );
          })}
        </div>

        {/* --- MODAL POPUP --- */}
        {activeModal && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-[10px] flex items-center justify-center z-50 p-4 animate-fade-in">
            <div 
                className="relative bg-[#0a0a0a] rounded-[2rem] w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden animate-modal-slide-in border-2 border-cyan-500/30 shadow-[0_0_100px_rgba(6,182,212,0.3)]"
                style={{ perspective: '1000px' }}    
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${activeModal.color === 'red' ? 'from-red-600 via-red-400 to-red-600' : 'from-cyan-600 via-blue-400 to-cyan-600'} shadow-[0_0_20px_currentColor]`}></div>
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${activeModal.color === 'red' ? 'from-red-600 via-red-400 to-red-600' : 'from-cyan-600 via-blue-400 to-cyan-600'} opacity-50`}></div>
              <div className="p-8 flex justify-between items-center shrink-0 bg-white/5 border-b border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,transparent,rgba(6,182,212,0.1),transparent)] animate-scan-fast"></div>
                <div className="z-10">
                  <h2 className="text-4xl font-black text-white flex items-center gap-4 uppercase tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    <span className="text-5xl animate-slow-spin-3d">{activeModal.icon}</span> 
                    {activeModal.title}
                  </h2>
                  <p className="text-cyan-300 mt-2 text-sm tracking-[0.2em] uppercase font-bold">Input Diagnostic Parameters</p>
                </div>
                <button 
                    onClick={() => setActiveModal(null)} 
                    className="z-10 w-12 h-12 rounded-full bg-white/5 hover:bg-red-500/20 text-white hover:text-red-400 flex items-center justify-center transition-all duration-300 text-2xl border border-white/10 hover:border-red-500/50 hover:rotate-90"
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-10 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {activeModal.inputs.map((input) => (
                    <div key={input.id} className="flex flex-col gap-3 group [transform-style:preserve-3d] hover:translate-z-10 transition-transform">
                      <label className="text-xs font-bold text-cyan-500 uppercase tracking-[0.2em] pl-2 group-hover:text-cyan-300 transition-colors drop-shadow-sm">
                        {input.label}
                      </label>
                      {input.type === 'select' ? (
                        <div className="relative">
                            <select 
                                name={input.id} 
                                className="w-full bg-[#111] border-2 border-cyan-900/50 rounded-xl px-5 py-4 text-white focus:border-cyan-400 focus:shadow-[0_0_25px_rgba(6,182,212,0.4)] outline-none appearance-none transition-all duration-300 hover:border-cyan-700 tracking-wider font-medium" 
                                required
                            >
                                <option value="" className="bg-gray-900">Select Parameter...</option>
                                {input.options.map(opt => (
                                    <option key={opt} value={opt} className="bg-gray-900 text-lg">{opt}</option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-cyan-500 text-sm animate-pulse">▼</div>
                        </div>
                      ) : (
                        <input 
                          type="number" 
                          name={input.id} 
                          step="0.01" 
                          placeholder="0.00" 
                          className="w-full bg-[#111] border-2 border-cyan-900/50 rounded-xl px-5 py-4 text-white placeholder-gray-700 focus:border-cyan-400 focus:shadow-[0_0_25px_rgba(6,182,212,0.4)] outline-none transition-all duration-300 hover:border-cyan-700 text-xl tracking-wider font-bold font-mono" 
                          required 
                        />
                      )}
                    </div>
                  ))}
                </div>
             
              <div className="p-6 bg-black/80 border-t border-cyan-500/20 flex justify-end gap-6 shrink-0 backdrop-blur-xl relative z-20">
                 <button 
                    type="button" 
                    onClick={() => setActiveModal(null)} 
                    className="px-8 py-4 text-gray-400 font-bold hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase text-xs tracking-[0.2em] border border-transparent hover:border-white/20"
                  >
                    Terminate
                  </button>
                  <button 
                    type='submit'
                     className="relative overflow-hidden group px-10 py-4 bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-500 hover:to-blue-500 text-white font-black rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:shadow-[0_0_50px_rgba(6,182,212,0.8)] transform hover:scale-105 transition-all uppercase text-sm tracking-[0.2em]"
                  >
                    <span className="relative z-10">Initialize Analysis</span>
                    <div className="absolute inset-0 h-full w-1/2 bg-white/30 skew-x-[45deg] -translate-x-[150%] group-hover:translate-x-[250%] transition-transform duration-700 ease-in-out"></div>
                  </button>
              </div>
               </form>
            </div>
          </div>
        )}

      </div>

      {/* --- CSS ANIMATIONS --- */}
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

export default BrakePage;