const mongoose = require("mongoose");

const animeListsSchema = new mongoose.Schema(
    {
        idListOwner: String,
        listTitle: String,
        amountOfAnimes: Number,
        animeTitle: String,
        animeId: String,
        userRate: Number
    },
    { timestamps: true }
);

const AnimeList = mongoose.model("AnimeList", animeListsSchema);

module.exports = AnimeList;