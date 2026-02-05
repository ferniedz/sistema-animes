const mongoose = require("mongoose");

const animeSchema = new mongoose.Schema(
    {
        title: String,
        studio: String,
        gender: String,
        realese_date: String,
        sinopsis: String,
        rate: Number,
        ranking: Number,
    },
    { timestamps: true }
);

const Anime = mongoose.model("Anime", animeSchema);

module.exports = Anime;