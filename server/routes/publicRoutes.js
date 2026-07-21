const express = require("express");

const router = express.Router();


const {

    getPublicProfile,
    getPublicNews,
    getPublicGallery,
    getPublicAdmissions

} = require("../controllers/publicController");



router.get(
    "/schools/:slug",
    getPublicProfile
);



router.get(
    "/news",
    getPublicNews
);



router.get(
    "/gallery",
    getPublicGallery
);



router.get(
    "/admissions",
    getPublicAdmissions
);



module.exports = router;