
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const inspectionRoutes = require("./routes/inspectionRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const facilityRoutes = require("./routes/facilityRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Smart Facility Management System API is running!"
    });
});

app.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT DATABASE() AS database_name");

        res.json({
            success: true,
            message: "MySQL connected successfully!",
            database: rows[0].database_name
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

app.use("/api/facilities", facilityRoutes);
app.use("/api/inspections", inspectionRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
