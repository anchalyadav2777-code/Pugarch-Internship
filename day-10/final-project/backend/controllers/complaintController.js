
const db = require("../config/db");

// Get all complaints
exports.getAllComplaints = async (req, res) => {
    try {
        const [complaints] = await db.query(`
            SELECT
                c.*,
                f.name AS facility_name,
                f.location AS facility_location
            FROM complaints c
            JOIN facilities f ON c.facility_id = f.id
            ORDER BY c.id DESC
        `);

        res.status(200).json({
            success: true,
            count: complaints.length,
            data: complaints
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch complaints"
        });
    }
};

// Create complaint
exports.createComplaint = async (req, res) => {
    try {
        const {
            facility_id,
            title,
            description,
            priority
        } = req.body;

        if (!facility_id || !title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Facility ID and complaint title are required"
            });
        }

        const validPriorities = ["Low", "Medium", "High"];
        const selectedPriority = priority || "Medium";

        if (!validPriorities.includes(selectedPriority)) {
            return res.status(400).json({
                success: false,
                message: "Priority must be Low, Medium, or High"
            });
        }

        const [result] = await db.query(
            `INSERT INTO complaints
            (facility_id, title, description, priority)
            VALUES (?, ?, ?, ?)`,
            [
                facility_id,
                title.trim(),
                description || null,
                selectedPriority
            ]
        );

        res.status(201).json({
            success: true,
            message: "Complaint created successfully",
            complaintId: result.insertId
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to create complaint"
        });
    }
};

// Update complaint status
exports.updateComplaintStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = [
            "Pending",
            "In Progress",
            "Resolved"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid complaint status"
            });
        }

        const [result] = await db.query(
            "UPDATE complaints SET status = ? WHERE id = ?",
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Complaint status updated successfully"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to update complaint"
        });
    }
};
