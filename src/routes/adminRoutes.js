const express = require("express");
const router = express.Router();
const {
    createAnime,
    updateAnime,
} = require("../controllers/animeController");

router.post("/createAnime", createAnime);
router.put("/updateAnime/:id", updateAnime);

module.exports = router;