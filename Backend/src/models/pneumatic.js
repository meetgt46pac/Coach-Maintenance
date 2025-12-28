const mongoose = require('mongoose');

const pneumaticSystemSchema = new mongoose.Schema({
    // 1. Brake Pipe (BP) Pressure
    brakePipe: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Check regulator, hoses, end cocks",
        success: "Pressure 5.0 ± 0.1 kg/cm² ✅"
    },

    // 2. Feed Pipe (FP) Pressure
    feedPipe: {
        type: String,
        required: true,
        default: "OK",
        error: "Check compressor and settings",
        success: "Pressure 6.0 ± 0.1 kg/cm² ✅"
    },

    // 3. BP Leakage
    bpLeakage: {
        type: String,
        required: true,
        default: "OK",
        error: "Inspect BP joints and hoses",
        success: "Leakage ≤ 0.1 kg/cm² ✅"
    },

    // 4. Brake Cylinder Leakage
    bcLeakage: {
        type: String,
        required: true,
        default: "OK",
        error: "Check seals and cylinder",
        success: "Leakage ≤ 0.1 kg/cm² ✅"
    },

    // 5. Relay Valve (Response Time)
    relayValve: {
        type: String,
        required: true,
        default: "OK",
        error: "Service or replace relay valve",
        success: "Response Time 3–5 sec ✅"
    },

    // 6. Distributor Valve
    distributorValve: {
        type: String,
        required: true,
        default: "OK",
        error: "Overhaul or replace",
        success: "Proper Operation ✅"
    },

    // 7. Control Reservoir (Charging Time)
    controlReservoir: {
        type: String,
        required: true,
        default: "OK",
        error: "Check feed pipes and valves",
        success: "Charging Time ≤ 180 sec ✅"
    },

    // 8. Emergency Brake (Application Time)
    emergencyBrakeTest: {
        type: String,
        required: true,
        default: "OK",
        error: "Check BP venting",
        success: "Application Time 3–5 sec ✅"
    },

    // 9. Air Reservoir (Pressure Check)
    airReservoir: {
        type: String,
        required: true,
        default: "OK",
        error: "Check compressor, drain moisture",
        success: "Pressure 6.0–7.0 kg/cm² ✅"
    },

    // 10. Air Dryer (Dew Point)
    airDryer: {
        type: String,
        required: true,
        default: "OK",
        error: "Service dryer, replace filters",
        success: "Dew Point ≤ -20 °C ✅"
    },

    // Standard Fields
    overallStatus: {
        type: String,
        enum: ['PASS', 'FAIL'],
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('PneumaticSystem', pneumaticSystemSchema);