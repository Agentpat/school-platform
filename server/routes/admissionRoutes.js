const express = require("express");

const {
    getAdmissions,
    updateAdmissionStatus
} = require("../controllers/admissionController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();



router.get(
    "/",
    protect,
    getAdmissions
);



router.put(
    "/:id/status",
    protect,
    updateAdmissionStatus
);



module.exports = router;