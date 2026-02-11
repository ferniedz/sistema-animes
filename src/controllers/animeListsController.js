const AnimeList = require("../models/animeListModels");

const getAnimeList = async (req, res) => {
    try {
        const animeList = await AnimeList.find();
        res.status(200).json(animeList);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getAnimeListById = async (req, res) => {
    try {
        const animeList = await AnimeList.findById();

        if (!animeList) {
            return res.status(400).json({ message: "Anime list not found." });
        }

        res.status(200).send(animeList);
    } catch (error) {
        res.status(404).json({ message: "Id inválido." });
    }
}

const createAnimeList = async (req, res) => {
    const animeList = new AnimeList(req.body);

    try {
        await animeList.save();
        res.status(201).json(animeList);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

const updateAnimeList = async (req, res) => {
    try {
        const updated = await AnimeList.findByIdAndUpdate(req.params.id, req.body);     //parâmetros inseridos na URL?

        if (!updated) {
            return res.status(404).json({ message: "Anime list not found." });
        }

        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const deleteAnimeList = async (req, res) => {
    try {
        const removed = AnimeList.findByIdAndDelete(req.params.id, req.body);

        if(!removed){
            return res.status(404).json({ message: "Anime list not found." });
        }

        res.status(200).send();
    } catch (error) {
        res.status(400).json({ message: "Id inválido." });
    }
}

module.exports = {
    getAnimeList,
    getAnimeListById,
    createAnimeList,
    updateAnimeList,
    deleteAnimeList
}