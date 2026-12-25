
const facilities = require('../data/facilities');

// Get all facilities
const getFacilities = (req, res) => {
  res.status(200).json({
    success: true,
    count: facilities.length,
    data: facilities
  });
};

// Get facility by ID
const getFacilityById = (req, res) => {
  const id = Number(req.params.id);

  const facility = facilities.find(f => f.id === id);

  if (!facility) {
    return res.status(404).json({
      success: false,
      message: 'Facility not found'
    });
  }

  res.status(200).json({
    success: true,
    data: facility
  });
};

module.exports = {
  getFacilities,
  getFacilityById
};
