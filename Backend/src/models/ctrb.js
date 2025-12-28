const mongoose = require('mongoose');

const ctrbSystemSchema = new mongoose.Schema({
    // 1. Noise & Smoothness (Input: 1=OK, 0=Fault)
    noiseSmoothness: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Replace CTRB",
        success: "Operation Smooth (Value=1) ✅"
    },

    // 2. End Play (Axial) (Input: 0.10 – 0.20 mm)
    endPlay: {
        type: String, 
        required: true,
        default: "OK",
        error: "Replace bearing",
        success: "Range: 0.10 – 0.20 mm ✅"
    },

    // 3. Seal Condition (Input: 1=OK, 0=Fault)
    sealCondition: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace seals or complete CTRB",
        success: "Seals Intact (Value=1) ✅"
    },

    // 4. Inner / Outer Race (Input: 1=OK, 0=Fault)
    raceCondition: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace CTRB due to pitting/flaking",
        success: "No Pitting/Flaking (Value=1) ✅"
    },

    // 5. Fitment Play on Axle (Input: 1=OK, 0=Fault)
    axleFitment: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace bearing or axle",
        success: "Fitment Secure (Value=1) ✅"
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

module.exports = mongoose.model('CTRBSystem', ctrbSystemSchema);