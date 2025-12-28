const mongoose = require('mongoose');

const primarySuspensionSchema = new mongoose.Schema({
    // 1. Chevron Spring Height Difference
    // Python Logic: abs(CSHeightDiff) > 2.0 is FAULT
    chevronSpring: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Replace chevron spring (height out of tolerance)",
        success: "Deviation ≤ ±2.0 mm ✅"
    },

    // 2. Spring Pad Condition
    // Python Logic: PadCondition != 1 is FAULT
    springPad: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace cracked / worn / degraded spring pad",
        success: "Condition Intact (Value=1) ✅"
    },

    // 3. Wear Plate Thickness
    // Python Logic: PlateThickness < 6.0 is FAULT
    wearPlate: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace wear plate (thickness below limit)",
        success: "Thickness ≥ 6.0 mm ✅"
    },

    // 4. Guide Bush Clearance Excess
    // Python Logic: BushClearance > 0.0 is FAULT
    guideBush: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace guide bush (excess clearance)",
        success: "No Excess Clearance (0.0 mm) ✅"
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

module.exports = mongoose.model('PrimarySuspension', primarySuspensionSchema);