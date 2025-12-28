const mongoose = require('mongoose');

const bogieFrameSchema = new mongoose.Schema({
    // 1. Bogie Frame
    // Check: Visual / Structural Inspection
    bogieFrame: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Weld cracks or replace bogie frame",
        success: "No cracks or deformation ✅"
    },

    // 2. Cross Member / Transom
    // Check: Visual / Alignment Inspection
    crossMember: {
        type: String,
        required: true,
        default: "OK",
        error: "Repair or replace cross member",
        success: "No sagging or damage ✅"
    },

    // 3. Side Frame
    // Check: Visual / Crack Inspection
    sideFrame: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace side frame",
        success: "No cracks ✅"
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

module.exports = mongoose.model('BogieFrame', bogieFrameSchema);