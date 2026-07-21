const express = require("express");

const {
    createGalleryItem,
    getGalleryItems,
    deleteGalleryItem
} = require("../controllers/galleryController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();



router.post(
    "/",
    protect,
    createGalleryItem
);



router.get(
    "/",
    protect,
    getGalleryItems
);



router.delete(
    "/:id",
    protect,
    deleteGalleryItem
);



module.exports = router;