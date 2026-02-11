const express = require("express");
const router = express.Router();
const {
    getAnimes,
    getAnimeById,
    deleteAnime,

} = require("../config/controllers/animeController");

router.get("/user/getAnimes", getAnimes);
router.get("/user/getAnimeById/:id", getAnimeById);
router.delete("/user/deleteAnime/:id", deleteAnime);