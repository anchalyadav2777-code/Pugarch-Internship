
const db = require("../config/db");

// Get all facilities
exports.getAllFacilities = async (req, res) => {
    try {
        const [facilities] = await db.query(
            "SELECT * FROM facilities ORDER BY id ASC"
        );

        res.status(200).json({
            success: true,
            count: facilities.length,
            data: facilities
        });

    } catch (error) {
        console.error("Error fetching facilities:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch facilities"
        });
    }
};

// Get facility by ID
exports.getFacilityById = async (req, res) => {
    try {
        const { id } = req.params;

        const [facilities] = await db.query(
            "SELECT * FROM facilities WHERE id = ?",
            [id]
        );

        if (facilities.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Facility not found"
            });
        }

        res.status(200).json({
            success: true,
            data: facilities[0]
        });

    } catch (error) {
        console.error("Error fetching facility:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch facility"
        });
    }
};
