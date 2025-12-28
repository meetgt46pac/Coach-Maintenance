const mongoose = require('mongoose');

const safetySystemSchema = new mongoose.Schema({
    // 1. Emergency Brake Valve (EBV)
    // Check: Functional Check
    ebv: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Service or replace EBV",
        success: "BP exhausts fully on activation ✅"
    },

    // 2. Hand Brake
    // Check: Holding Capacity Test
    handBrake: {
        type: String,
        required: true,
        default: "OK",
        error: "Adjust mechanism / replace parts",
        success: "Holds coach on gradient ✅"
    },

    // 3. Brake Isolation Valve
    // Check: Visual + Functional Check
    isolationValve: {
        type: String,
        required: true,
        default: "OK",
        error: "Fix leaks, free handle, replace label",
        success: "Labeled, free movement, leak-free ✅"
    },

    // 4. Brake Pipe Cut-Out Cocks
    // Check: Leakage & Operation Check
    cutOutCocks: {
        type: String,
        required: true,
        default: "OK",
        error: "Service seals / replace components",
        success: "Leak-free, smooth operation ✅"
    },

    // 5. UIC Coupler / Hoses
    // Check: Visual & Leakage Inspection
    uicCoupler: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace hoses / renew gaskets",
        success: "No cracks, gaskets intact ✅"
    },

    // 6. Brake Continuity Cable
    // Check: Continuity Check (ECP)
    continuityCable: {
        type: String,
        required: true,
        default: "OK",
        error: "Repair or replace cable",
        success: "Electrical continuity intact ✅"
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

module.exports = mongoose.model('SafetySystem', safetySystemSchema);