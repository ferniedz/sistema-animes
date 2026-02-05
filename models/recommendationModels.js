const mongoose = require("mongoose");

const recommendationSchema = require("./animeModels");

const recommendationSchema = new mongoose.Schema(
    {
        animeTtile: String,
        animeId: String
    },
    { timestamps: true }
);

const Recommendation = mongoose.model("Recommendation", recommendationSchema);

module.exports = Recommendation;