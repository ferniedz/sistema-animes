const mongoose = require("mongoose");

const animeSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, unique: true, trim: true },
        studio: { type: String, required: true, trim: true },
        genders: [{ type: String, required: true, minlenght: 1, trim: true }],        //[] pois pode ter mais de um
        realeseDate: { type: Date, required: true, trim: true },
        sinopsis: { type: String, required: true, trim: true },
        allRatings: { type: Number, default: 0 },
        sumRates: { type: Number, default: 0 },     //soma de todas as notas dadas pelos usuários, sem fazer a média ainda
        averageRate: { type: Number, default: 0 },
    },
    { timestamps: true }    //adiciona automaticamente "createdAt" e "updatedAt" para o anime
);

animeSchema.methods.updateAverageRate = async function() {
    const Rating = mongoose.model('Rating');

    const ratings = await Rating.find({      //procura pelas notas dadas pelos usuários p/ esse anime em todas as listas
        'animes.animeId': this._id,
    });

    let totalRates = ratings.length;
    let sumRatings = ratings.reduce((sum, rts) => sum + rts.rate, 0);       //?

    this.allRatings = totalRates;
    this.sumRates = sumRatings;
    this.averageRate = totalRates > 0 ? sumRatings / totalRates : 0;

    await this.save();
    return this.averageRate;
};

const Anime = mongoose.model("Anime", animeSchema);

module.exports = Anime;





//const animeSchema = new mongoose.Schema(
//     {
//         title: String,
//         studio: String,
//         gender: String,
//         realeseDate: String,
//         sinopsis: String,
//         rate: Number,
//         ranking: Number,
//     },
//     { timestamps: true }
// ); 
// 
//model antigo



// ratings.forEach(list => {    //p/ cada elemento no array ratings, faça isso
//     const anime = list.anime.find(a => a.animeId.toString() === this._id.toString());
//     if(anime && anime.rate) {
//         totalRates++;
//         sumRates = sumRates + anime.rate;
//     }
// });