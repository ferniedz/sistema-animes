const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
    userEmail: { type: String, required: true, lowercase: true, trim: true },
    animeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Anime', required: true },
    rate: { type: Number, min: 0, max: 10, required: true },
    },
    { timestamps: true }
);

ratingSchema.index({ userEmail: 1, animeId: 1 }, { unique: true });

const Rating = mongoose.model("Rating", ratingSchema);

module.exports = Rating;