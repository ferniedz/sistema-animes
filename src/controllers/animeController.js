const Anime = require("../models/userModels");      //quando não estiver aparecendo 

const getAnimes = async (req, res) => {      //p/ mostrar todos os animes
    try {
        const animes = await Anime.find();
        res.status(200).json(animes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getAnimeById = async (req, res) => {
    try {
        const anime = await Anime.findById(req.params.id);

        if (!anime) {
            return res.status(404).json({ message: "Anime não encontrado." });
        }

        res.status(200).send(anime);
    } catch (error) {
        res.status(400).json({ message: "Id inválido." });
    }
}

const createAnime = async (req, res) => {
    const anime = new Anime(req.body);

    try {
        await anime.save();
        res.status(201).json(anime);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const updateAnime = async (req, res) => {
    try {
        const updated = await Anime.findByIdAndUpdate(req.params.id, req.body);

        if (!updated) {
            return res.status(404).json({ message: "User not found." });    //404: não existe
        }

        res.status(200).send(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const deleteAnime = async (req, res) => {
    try {
        const removed = Anime.findByIdAndDelete(req.params.id);

        if (!removed) {
            return res.status(400).json({ message: "Anime not found." });
        }

        res.status(200).send();
    } catch (error) {
        res.status(400).json({ message: "Id inválido." });
    }
}

module.exports = {
    getAnimes,
    getAnimeById,
    createAnime,
    updateAnime,
    deleteAnime,
}