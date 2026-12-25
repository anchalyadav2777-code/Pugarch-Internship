
const express = require("express");
const router = express.Router();

const {
    getAllInspections,
    createInspection
} = require("../controllers/inspectionController");

router.get("/", getAllInspections);
router.post("/", createInspection);

module.exports = router;
