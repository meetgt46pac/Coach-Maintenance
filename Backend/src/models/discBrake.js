const mongoose = require('mongoose');

const discBrakeSchema = new mongoose.Schema({
    discThickness: {
        type: Number,
        required: true,
        error: "Replace brake disc",
        success: "Tested"
    },
    padThickness: {
        type: Number,
        required: true,
        error: " Replace brake pad",
        success: "Tested"
    },
    actuatorStatus: {
        type: String, // "OK" or "Fault"
        required: true,
        error: "  Replace actuator ",
        success: "Tested"
    },
    slackAdjusterPlay: {
        type: String,
        required: true,
        error: "Adjust or replace slack adjuster  ",
        success: "Tested"
    },
    bcLeakage: {
        type: String,
        required: true,
        error: " Repair leakage or replace seals",
        success: "Tested"
    },
    // The overall Pass/Fail status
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

module.exports = mongoose.model('DiscBrake', discBrakeSchema);