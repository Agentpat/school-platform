const express = require("express");

const {
    createSchoolWithAdmin
} = require("../controllers/adminController");


const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");


const router = express.Router();



// Create School + Admin Account
// Only SUPER_ADMIN can access this

router.post(
    "/create-school",
    protect,
    authorize("SUPER_ADMIN"),
    createSchoolWithAdmin
);



module.exports = router;