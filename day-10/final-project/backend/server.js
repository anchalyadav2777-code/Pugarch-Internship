const inspectionRoutes = require("./routes/inspectionRoutes");
const express = require("express");
const cors = require("cors");
const complaintRoutes = require("./routes/complaintRoutes");
require("dotenv").config();
const dashboardRoutes = require("./routes/dashboardRoutes");
const db = require("./config/db");
const facilityRoutes = require("./routes/facilityRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Smart Facility Management System API is running!"
    });
});

// Database test route
app.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT DATABASE() AS database_name"
        );

        res.json({
            success: true,
            message: "MySQL connected successfully!",
            database: rows[0].database_name
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// Facilities routes
app.use("/api/facilities", facilityRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
app.use("/api/inspections", inspectionRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/dashboard", dashboardRoutes);