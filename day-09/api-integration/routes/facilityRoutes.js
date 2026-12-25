
const express = require('express');

const router = express.Router();

const {
  getFacilities,
  getFacilityById
} = require('../controllers/facilityController');

router.get('/', getFacilities);

router.get('/:id', getFacilityById);

module.exports = router;
