const express = require("express");
const cors = require("cors");
require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Employee Management API is running successfully!"
  });
});

// Employee API routes
app.use("/api/employees", employeeRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});