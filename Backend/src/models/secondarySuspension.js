const mongoose = require('mongoose');

const secondarySuspensionSchema = new mongoose.Schema({
    // 1. Air Spring Pressure
    // Check: Pressure Measurement
    airSpringPressure: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Recharge air or replace air spring",
        success: "Pressure 5.5 – 6.5 bar ✅"
    },

    // 2. Rubber Bellow
    // Check: Visual / Leakage Inspection
    rubberBellow: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace rubber bellow",
        success: "No cracks, damage or leakage ✅"
    },

    // 3. Levelling Valve
    // Check: Functional Check
    levellingValve: {
        type: String,
        required: true,
        default: "OK",
        error: "Adjust or replace levelling valve",
        success: "Proper functioning ✅"
    },

    // 4. Bogie Frame to Coach Height
    // Check: Height Measurement
    bogieHeight: {
        type: String,
        required: true,
        default: "OK",
        error: "Adjust air pressure or levelling valve",
        success: "Height 980 ± 10 mm ✅"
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

module.exports = mongoose.model('SecondarySuspension', secondarySuspensionSchema);