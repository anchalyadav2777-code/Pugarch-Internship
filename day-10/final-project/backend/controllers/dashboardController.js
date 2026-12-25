
const db = require("../config/db");

exports.getDashboardStats = async (req, res) => {
    try {
        const [facilityStats] = await db.query(`
            SELECT
    COUNT(*) AS total_facilities,
    ROUND(AVG(cleanliness), 2) AS average_cleanliness,
    SUM(CASE WHEN status = 'Good' THEN 1 ELSE 0 END) AS good_facilities,
    SUM(CASE WHEN status = 'Average' THEN 1 ELSE 0 END) AS average_facilities,
    SUM(CASE WHEN status = 'Poor' THEN 1 ELSE 0 END) AS poor_facilities
FROM facilities
        `);

        const [inspectionStats] = await db.query(`
            SELECT COUNT(*) AS total_inspections
            FROM inspections
        `);

        const [complaintStats] = await db.query(`
            SELECT
                COUNT(*) AS total_complaints,
                SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) AS pending_complaints,
                SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) AS in_progress_complaints,
                SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) AS resolved_complaints
            FROM complaints
        `);

        res.status(200).json({
            success: true,
            message: "Dashboard statistics retrieved successfully",
            data: {
                facilities: facilityStats[0],
                inspections: inspectionStats[0],
                complaints: complaintStats[0]
            }
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
};
