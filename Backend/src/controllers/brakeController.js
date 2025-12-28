const discBrake = require('../models/discBrake');

const createBrakeInspection = async (req, res) => {
    try {
        const { discThickness, padThickness, actuatorStatus, slackAdjusterPlay, bcLeakage, overallStatus } = req.body;

        // 2. Create the new record
        const inspection = await discBrake.create({
            discThickness,
            padThickness,
            actuatorStatus,
            slackAdjusterPlay,
            bcLeakage,
            overallStatus
        });

        // 3. Send success response
        res.status(201).json({
            success: true,
            data: inspection,
            message: 'Brake inspection saved successfully!'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            error: 'Server Error: Could not save data.'
        });
    }
};


const getBrakeInspections = async (req, res) => {
    try {
        const inspections = await discBrake.find().sort({ timestamp: -1 }); 
        res.status(200).json({
            success: true,
            count: inspections.length,
            data: inspections
        });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const emergencyBrakeInspection = async (req, res) => {
    try {
        const { discThickness, padThickness, actuatorStatus, slackAdjusterPlay, bcLeakage, overallStatus } = req.body;

        // 2. Create the new record
        const inspection = await discBrake.create({
            discThickness,
            padThickness,
            actuatorStatus,
            slackAdjusterPlay,
            bcLeakage,
            overallStatus
        });

        // 3. Send success response
        res.status(201).json({
            success: true,
            data: inspection,
            message: 'Brake inspection saved successfully!'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            error: 'Server Error: Could not save data.'
        });
    }
};


const getEmergencyBrakeInspections = async (req, res) => {
    try {
        const inspections = await discBrake.find().sort({ timestamp: -1 }); 
        res.status(200).json({
            success: true,
            count: inspections.length,
            data: inspections
        });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

module.exports = {
    createBrakeInspection,
    getBrakeInspections
};