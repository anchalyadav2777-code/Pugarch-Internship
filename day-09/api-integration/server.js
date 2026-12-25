const inspectionRoutes = require('./routes/inspectionRoutes');
const express = require('express');
const cors = require('cors');

const facilityRoutes = require('./routes/facilityRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Facility Inspection Management API is running!'
  });
});

// Facility API routes
app.use('/api/facilities', facilityRoutes);
app.use('/api/inspections', inspectionRoutes);

const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
