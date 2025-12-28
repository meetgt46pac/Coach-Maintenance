import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Settings, Activity, Database, ShieldAlert, Cpu, Wind, AlertCircle, Save } from 'lucide-react';

const ConfigModal = ({ isOpen, onClose }) => {
  // --- STATE MOVED HERE ---
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('brakeSystem');
  const [activeSubTab, setActiveSubTab] = useState('discBrake');

  // Default Config Structure
  const [config, setConfig] = useState({
    brakeSystem: {
      discBrake: { brakeDiscThickness: 25.0, brakePadThickness: 10.0, BrakeActuator:1, SlackAdjuster: 3.0 },
      pneumatic: { brakePressure: 4.9, bpPressureMax: 5.1, fpPressureMin: 5.9, fpPressureMax: 6.1 },
      emergency: { evbResponseMax: 5.0 }
    },
    bogieSystem: {}, 
    safetySystem: {} 
  });

  // --- FETCH DATA WHEN MODAL OPENS ---
  useEffect(() => {
    if (isOpen) {
      const fetchConfig = async () => {
        try {
          const res = await axios.get('http://localhost:5000/api/config');
          if(res.data) setConfig(res.data);
        } catch (err) {
          console.error("Failed to load config, using defaults");
        }
      };
      fetchConfig();
    }
  }, [isOpen]); // Only runs when 'isOpen' becomes true

  // --- UPDATE LOGIC ---
  const updateConfig = (section, subSection, key, value) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subSection]: {
          ...prev[section][subSection],
          [key]: parseFloat(value)
        }
      }
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await axios.put('http://localhost:5000/api/config', config);
      alert("✅ Configuration Saved Successfully!");
      onClose(); // Close modal on success
    } catch (err) {
      alert("❌ Error saving configuration");
    }
    setLoading(false);
  };

  // If modal is closed, do not render anything
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-lg flex items-center justify-center p-4 animate-fade-in">
        <div className="w-full max-w-5xl bg-[#0f1219] border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col max-h-[90vh] overflow-hidden">
            
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-gray-900 to-black">
                <div className="flex items-center gap-3">
                    <Settings className="w-6 h-6 text-cyan-400 animate-spin-slow" />
                    <h2 className="text-2xl font-black text-white tracking-widest">SYSTEM CONFIGURATION</h2>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                    <X />
                </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* LEFT SIDEBAR: MAIN TABS */}
                <div className="w-64 bg-black/40 border-r border-white/10 p-4 space-y-2">
                    {[
                        { id: 'brakeSystem', label: 'Brake System', icon: <Activity className="w-4 h-4" /> },
                        { id: 'bogieSystem', label: 'Bogie & Frame', icon: <Database className="w-4 h-4" /> },
                        { id: 'safetySystem', label: 'General Safety', icon: <ShieldAlert className="w-4 h-4" /> },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-bold tracking-wide transition-all ${
                                activeTab === tab.id 
                                ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                                : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
                            }`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* RIGHT CONTENT AREA */}
                <div className="flex-1 flex flex-col bg-[#13161c]">
                    
                    {/* SUB-TABS (Only visible for Brake System) */}
                    {activeTab === 'brakeSystem' && (
                        <div className="flex border-b border-white/5 bg-black/20 px-6 pt-4 gap-6">
                            {[
                                { id: 'discBrake', label: 'Disc Analysis', icon: <Cpu className="w-4 h-4"/> },
                                { id: 'pneumatic', label: 'Pneumatic System', icon: <Wind className="w-4 h-4"/> },
                                { id: 'emergency', label: 'Emergency Brake', icon: <AlertCircle className="w-4 h-4"/> },
                            ].map(sub => (
                                <button
                                    key={sub.id}
                                    onClick={() => setActiveSubTab(sub.id)}
                                    className={`pb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${
                                        activeSubTab === sub.id
                                        ? 'border-cyan-500 text-white'
                                        : 'border-transparent text-gray-600 hover:text-gray-400'
                                    }`}
                                >
                                    {sub.icon} {sub.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* SCROLLABLE INPUT AREA */}
                    <div className="flex-1 overflow-y-auto p-8">
                        {activeTab === 'brakeSystem' && (
                            <div className="space-y-8 animate-fade-in-up">
                                {activeSubTab === 'discBrake' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <ConfigCard title="Mechanical Thresholds">
                                            <Input label="Min Disc Thickness (mm)" value={config.brakeSystem.discBrake.minDiscThickness} 
                                                onChange={(e) => updateConfig('brakeSystem', 'discBrake', 'minDiscThickness', e.target.value)} />
                                            <Input label="Min Pad Thickness (mm)" value={config.brakeSystem.discBrake.minPadThickness} 
                                                onChange={(e) => updateConfig('brakeSystem', 'discBrake', 'minPadThickness', e.target.value)} />
                                            <Input label="Max Slack Play (mm)" value={config.brakeSystem.discBrake.maxSlackPlay} 
                                                onChange={(e) => updateConfig('brakeSystem', 'discBrake', 'maxSlackPlay', e.target.value)} />
                                        </ConfigCard>
                                    </div>
                                )}
                                {activeSubTab === 'pneumatic' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <ConfigCard title="Brake Pipe (BP) Params">
                                            <Input label="Min Pressure (kg/cm²)" value={config.brakeSystem.pneumatic.bpPressureMin} 
                                                onChange={(e) => updateConfig('brakeSystem', 'pneumatic', 'bpPressureMin', e.target.value)} />
                                            <Input label="Max Pressure (kg/cm²)" value={config.brakeSystem.pneumatic.bpPressureMax} 
                                                onChange={(e) => updateConfig('brakeSystem', 'pneumatic', 'bpPressureMax', e.target.value)} />
                                        </ConfigCard>
                                        <ConfigCard title="Feed Pipe (FP) Params">
                                            <Input label="Min Pressure (kg/cm²)" value={config.brakeSystem.pneumatic.fpPressureMin} 
                                                onChange={(e) => updateConfig('brakeSystem', 'pneumatic', 'fpPressureMin', e.target.value)} />
                                            <Input label="Max Pressure (kg/cm²)" value={config.brakeSystem.pneumatic.fpPressureMax} 
                                                onChange={(e) => updateConfig('brakeSystem', 'pneumatic', 'fpPressureMax', e.target.value)} />
                                        </ConfigCard>
                                    </div>
                                )}
                                {activeSubTab === 'emergency' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <ConfigCard title="Emergency Response">
                                            <Input label="Max EVB Response Time (sec)" value={config.brakeSystem.emergency.evbResponseMax} 
                                                onChange={(e) => updateConfig('brakeSystem', 'emergency', 'evbResponseMax', e.target.value)} />
                                        </ConfigCard>
                                    </div>
                                )}
                            </div>
                        )}
                        
                         {/* --- PLACEHOLDERS FOR OTHER TABS --- */}
                         {activeTab === 'bogieSystem' && (
                                <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
                                    <Database size={64} className="mb-4" />
                                    <p className="text-lg font-mono">BOGIE CONFIGURATION MODULE LOCKED</p>
                                </div>
                            )}
                             {activeTab === 'safetySystem' && (
                                <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
                                    <ShieldAlert size={64} className="mb-4" />
                                    <p className="text-lg font-mono">SAFETY CONFIGURATION MODULE LOCKED</p>
                                </div>
                            )}
                    </div>

                    {/* FOOTER */}
                    <div className="p-6 border-t border-white/10 bg-black/40 flex justify-end">
                        <button 
                            onClick={handleSave}
                            disabled={loading}
                            className="px-8 py-3 bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-xl flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all transform active:scale-95 disabled:opacity-50"
                        >
                            <Save className="w-4 h-4" />
                            {loading ? 'SAVING...' : 'SAVE CONFIGURATION'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

// Sub-components for styling
const ConfigCard = ({ title, children }) => (
    <div className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:border-cyan-500/20 transition-colors">
        <h3 className="text-cyan-400 font-bold text-xs uppercase tracking-widest mb-6 border-b border-white/5 pb-2">{title}</h3>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

const Input = ({ label, value, onChange }) => (
    <div className="flex flex-col gap-1.5">
        <label className="text-xs text-gray-400 font-medium ml-1">{label}</label>
        <input 
            type="number" 
            step="0.1"
            value={value || ''}
            onChange={onChange}
            className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:shadow-[0_0_10px_rgba(6,182,212,0.2)] outline-none transition-all"
        />
    </div>
);

export default ConfigModal;