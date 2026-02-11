const Recom = require("../models/recomModels");

const getRecoms = async (req, res) => {
    try {
        const recoms = await Recom.find();
        res.status(200).json(recoms);
    }
    catch (error) {
        res.status(500).json({ error: error.message });     //internal server error
    }
}

const deleteRecom = async (req, res) => {
    try {
        const removed = Recom.findByIdAndDelete(req.params.id, req.body);

        if (!removed) {
            return res.status(404).json({ messsage: "Recommendation not found." });
        }

        res.status(200).send();
    } catch (error) {
        res.status(404).json({ message: "Id inválido." });
    }
}

module.exports = {
    getRecoms,
    deleteRecom,
}