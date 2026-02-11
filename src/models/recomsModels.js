const mongoose = require("mongoose");

const recomSchema = require("./animeModels");

const recomSchema = new mongoose.Schema(
    {
        animeTtile: String,
        animeId: String
    },
    { timestamps: true }
);

const Recom = mongoose.model("Recom", recomSchema);

module.exports = Recom;