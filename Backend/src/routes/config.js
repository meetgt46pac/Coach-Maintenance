const express = require('express');
const router = express.Router();
const SystemConfig = require('../models/SystemConfig');

// @route   GET /api/config
// @desc    Get current system thresholds (or create default if none exist)
router.get('/', async (req, res) => {
  try {
    let config = await SystemConfig.findOne({ configId: 'global_config' });
    
    // If first time running, create default settings
    if (!config) {
      config = new SystemConfig();
      await config.save();
      console.log("⚠️ Default Configuration Created");
    }
    
    res.json(config);
  } catch (err) {
    res.status(500).json({ error: 'Server Error fetching config' });
  }
});

// @route   PUT /api/config
// @desc    Update system thresholds
router.put('/', async (req, res) => {
  try {
    const { brakeSystem, bogieSystem, safetySystem, updatedBy } = req.body;
    
    // Find and update
    const config = await SystemConfig.findOneAndUpdate(
      { configId: 'global_config' },
      { 
        brakeSystem, 
        bogieSystem, 
        safetySystem,
        updatedBy: updatedBy || 'User',
        lastUpdated: Date.now() 
      },
      { new: true, upsert: true } // Return the new updated doc
    );

    res.json({ success: true, config });
  } catch (err) {
    res.status(500).json({ error: 'Server Error updating config' });
  }
});

module.exports = router;