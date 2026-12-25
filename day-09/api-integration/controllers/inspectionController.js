
const inspections = require('../data/inspections');

// GET: Fetch all inspections
const getInspections = (req, res) => {
  res.status(200).json({
    success: true,
    count: inspections.length,
    data: inspections
  });
};

// POST: Create a new inspection
const createInspection = (req, res) => {
  const {
    facility,
    inspector,
    date,
    cleanliness,
    odor,
    remarks
  } = req.body;

  // Validate required fields
  if (
    !facility ||
    !inspector ||
    !date ||
    cleanliness === undefined ||
    odor === undefined ||
    !remarks
  ) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required.'
    });
  }

  // Validate cleanliness and odor scores
  const cleanlinessScore = Number(cleanliness);
  const odorScore = Number(odor);

  if (
    !Number.isFinite(cleanlinessScore) ||
    cleanlinessScore < 1 ||
    cleanlinessScore > 10 ||
    !Number.isFinite(odorScore) ||
    odorScore < 1 ||
    odorScore > 10
  ) {
    return res.status(400).json({
      success: false,
      message: 'Cleanliness and odor scores must be between 1 and 10.'
    });
  }

  const newInspection = {
    id: Date.now(),
    facility,
    inspector,
    date,
    cleanliness: cleanlinessScore,
    odor: odorScore,
    remarks
  };

  inspections.unshift(newInspection);

  res.status(201).json({
    success: true,
    message: 'Inspection saved successfully.',
    data: newInspection
  });
};

module.exports = {
  getInspections,
  createInspection
};
