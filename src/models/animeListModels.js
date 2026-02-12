const mongoose = require("mongoose");

const animeListSchema = new mongoose.Schema({
    nameUser: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    listTitle: { type: String },
    animes: [{
        animeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Anime', required: true },
        rate: { type: Number, min: 0, max: 10, required: true },
        addedAt: { type: Date, deafault: Date.now },
    }]},
    { timestamps: true }
);

animeListSchema.index({ email: 1, 'animes.animeId': 1 });   //p/ evitar um mesmo anime duas vezes na mesma lista

const AnimeList = mongoose.model("AnimeList", animeListSchema);

module.exports = AnimeList;





// const animeListsSchema = new mongoose.Schema(
//     {
//         idListOwner: String,
//         listTitle: String,
//         amountOfAnimes: Number,
//         animeTitle: String,
//         animeId: String,
//         userRate: Number
//     },
//     { timestamps: true }
// );

//model de lista antigo