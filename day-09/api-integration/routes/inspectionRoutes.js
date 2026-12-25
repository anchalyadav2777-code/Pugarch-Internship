
const express = require('express');

const router = express.Router();

const {
  getInspections,
  createInspection
} = require('../controllers/inspectionController');

// GET all inspections
router.get('/', getInspections);

// POST a new inspection
router.post('/', createInspection);

module.exports = router;
