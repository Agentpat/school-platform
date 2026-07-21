const express = require("express");

const {
    createNews,
    getNews, 
    updateNews,
    deleteNews
} = require("../controllers/newsController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


router.post(
    "/",
    protect,
    createNews
);


router.get(
    "/",
    protect,
    getNews
);

router.put(
    "/:id",
    protect,
    updateNews
);

router.delete(
    "/:id",
    protect,
    deleteNews
);

module.exports = router;