const express = require('express');
const router = express.Router();
const { validateRequest } = require('../middleware/validateRequest');
const { planTrip, replanTrip } = require('../controllers/tripController');

router.post('/plan', validateRequest, planTrip);
router.post('/replan', replanTrip);

module.exports = router;
