
const db = require("../config/db");

// Get all inspections
exports.getAllInspections = async (req, res) => {
    try {
        const [inspections] = await db.query(`
            SELECT 
                i.*,
                f.name AS facility_name,
                f.location AS facility_location
            FROM inspections i
            JOIN facilities f ON i.facility_id = f.id
            ORDER BY i.id DESC
        `);

        res.status(200).json({
            success: true,
            count: inspections.length,
            data: inspections
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch inspections"
        });
    }
};

// Add new inspection
exports.createInspection = async (req, res) => {
    try {
        const {
            facility_id,
            inspector,
            inspection_date,
            cleanliness,
            odor,
            remarks
        } = req.body;

        if (
            !facility_id ||
            !inspector ||
            !inspection_date ||
            cleanliness === undefined ||
            odor === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required inspection fields"
            });
        }

        if (
            !Number.isInteger(Number(cleanliness)) ||
            !Number.isInteger(Number(odor)) ||
            cleanliness < 1 || cleanliness > 10 ||
            odor < 1 || odor > 10
        ) {
            return res.status(400).json({
                success: false,
                message: "Cleanliness and odor must be between 1 and 10"
            });
        }

        const [result] = await db.query(
            `INSERT INTO inspections
            (facility_id, inspector, inspection_date, cleanliness, odor, remarks)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                facility_id,
                inspector,
                inspection_date,
                cleanliness,
                odor,
                remarks || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Inspection created successfully",
            inspectionId: result.insertId
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to create inspection"
        });
    }
};
