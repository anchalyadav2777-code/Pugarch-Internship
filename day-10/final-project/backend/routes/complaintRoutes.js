
const express = require("express");
const router = express.Router();

const {
    getAllComplaints,
    createComplaint,
    updateComplaintStatus
} = require("../controllers/complaintController");

router.get("/", getAllComplaints);
router.post("/", createComplaint);
router.patch("/:id/status", updateComplaintStatus);

module.exports = router;
