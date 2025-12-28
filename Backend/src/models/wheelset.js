const mongoose = require('mongoose');

const wheelsetSchema = new mongoose.Schema({
    // 1. Wheel Diameter
    wheelDiameter: {
        type: String, // "OK" or "Fault"
        required: true,
        default: "OK",
        error: "Replace complete wheelset",
        success: "Diameter ≥ 857 mm ✅"
    },

    // 2. Tread Wear
    treadWear: {
        type: String,
        required: true,
        default: "OK",
        error: "Re-profile wheel",
        success: "Wear ≤ 6 mm ✅"
    },

    // 3. Flange Thickness
    flangeThickness: {
        type: String,
        required: true,
        default: "OK",
        error: "Re-profile or replace wheel",
        success: "Thickness 22–28 mm ✅"
    },

    // 4. Flange Height
    flangeHeight: {
        type: String,
        required: true,
        default: "OK",
        error: "Re-profile or replace wheel",
        success: "Height ≤ 30.5 mm ✅"
    },

    // 5. Wheel Profile
    wheelProfile: {
        type: String,
        required: true,
        default: "OK",
        error: "Re-profile wheel",
        success: "Standard Profile Matched ✅"
    },

    // 6. Wheel Crack (Visual/NDT)
    wheelCrack: {
        type: String,
        required: true,
        default: "OK",
        error: "Immediate wheelset replacement",
        success: "No Cracks Detected ✅"
    },

    // 7. Wheel Seat (Condition)
    wheelSeat: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace axle or wheelset",
        success: "No Fatigue Marks ✅"
    },

    // 8. Tyre Marks (Surface)
    tyreMarks: {
        type: String,
        required: true,
        default: "OK",
        error: "Clean / monitor / maintain",
        success: "Surface Smooth ✅"
    },

    // 9. Axle Journal Diameter
    axleJournal: {
        type: String,
        required: true,
        default: "OK",
        error: "Replace axle",
        success: "Diameter 129–131 mm ✅"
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

module.exports = mongoose.model('wheelset', wheelsetSchema);