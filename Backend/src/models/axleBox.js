const mongoose = require('mongoose');

const axleBoxSystemSchema = new mongoose.Schema({
    // 1. Axle Box Housing
    // Check: Visual / Alignment Inspection
    axleBoxHousing: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Replace axle box housing",
        success: "No cracks, deformation or misalignment ✅"
    },

    // 2. Axle Box Pads
    // Check: Visual / Condition Check
    axleBoxPads: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace axle box pads",
        success: "No sagging, cracking or ageing ✅"
    },

    // 3. Axle Box Guide Clearance
    // Check: Dimensional Clearance Check
    guideClearance: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace bushes or axle box guides",
        success: "Clearance ≤ 2.0 mm ✅"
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

module.exports = mongoose.model('AxleBoxSystem', axleBoxSystemSchema);