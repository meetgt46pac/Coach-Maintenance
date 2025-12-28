const mongoose = require('mongoose')


const emergencyBrakeSchema = new mongoose.Schema({
// 1. Emergency Brake Valve (EBV)
    emBrakeValve: {
        type: String, 
        required: true,
        default: "OK", // Default to OK, user changes if Faulty
        // Custom metadata for Frontend UI
        error: "Service or replace EBV",
        success: "Tested ✅"
    },

    // 2. Hand Brake
    handBrake: {
        type: String,
        required: true,
        default: "OK",
        error: "Adjust mechanism / replace parts",
        success: "Holding Capacity Verified ✅"
    },

    // 3. Brake Isolation Valve
    isolationValve: {
        type: String,
        required: true,
        default: "OK",
        error: "Fix leaks, free handle, replace label",
        success: "Visual & Functional Check Passed ✅"
    },

    // 4. Brake Pipe Cut-Out Cocks
    cutOutCocks: {
        type: String,
        required: true,
        default: "OK",
        error: "Service seals / replace components",
        success: "Leak-free & Smooth Operation ✅"
    },

    // 5. UIC Coupler / Hoses
    uicCoupler: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace hoses / renew gaskets",
        success: "No Cracks, Gaskets Intact ✅"
    },

    // 6. Brake Continuity Cable
    continuityCable: {
        type: String,
        required: true,
        default: "OK",
        error: "Repair or replace cable",
        success: "Electrical Continuity Intact ✅"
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


module.exports = mongoose.model('EmergencyBrake', emergencyBrakeSchema);