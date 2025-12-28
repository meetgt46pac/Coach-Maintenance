const express = require('express');
const router = express.Router();
const { createBrakeInspection, getBrakeInspections } = require('../controllers/brakeController');




router.route('/disc-analysis')
    .post(createBrakeInspection) // POST request saves data
    .get(getBrakeInspections);   // GET request fetches data

router.route('/emergency-analysis')
    .post(createBrakeInspection) // POST request saves data
    .get(getBrakeInspections);   // GET request fetches data

router.route('/pneumatic-analysis')
    .post(createBrakeInspection) // POST request saves data
    .get(getBrakeInspections);   // GET request fetches data

module.exports = router;