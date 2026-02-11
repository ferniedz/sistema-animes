const express = require("express");
const router = express.Router();
const {
    getAnimeList,
    getAnimeListById,
    createAnimeList,
    updateAnimeList,
    deleteAnimeList,
} = require("../config/controllers/animeListsController");

router.get("/user/getAnimeList", getAnimeList);
router.get("/user/getAnimeListById/:id", getAnimeListById);
router.post("/user/createAnimeList", createAnimeList);
router.put("/user/updateAnimeList/:id", updateAnimeList);
router.delete("/user/deleteAnimeList/:id", deleteAnimeList);