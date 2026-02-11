const Friends = require("../models/friendsModels");

const getFriends = async (req, res) => {
    try {
        const friends = await Friends.find();
        res.status(200).json(friends);
    }
    catch (error) {
        res.status(500).json({ error: error.message });     //internal server error
    }
}

const getFriendById = async (req, res) => {
    try {
        const friend = await Friends.findById(req.params.id);

        if(!friend){
            return res.status(404).json({ message: "Usuário não encontrado." });    //404: not found
        }

        res.status(200).send(friend);
    } catch (error) {
        res.status(400).json({ message: "Id inválido." });      //400: bad request; dados inválidos
    }
}

const createFriend = async (req, res) => {
    const friend = new Friends(req.body);    //recebe o que foi escrito no body da requisisção usando o modelo User e é guardado na variável "user"

    try {
        await friend.save();
        res.status(201).json(friend);
    } catch (error) {
        res.status(400).json({ error: error.message });     //bad request (dados inválidos)
    }
}

const deleteFriend = async (req, res) => {
    try {
        const removed = User.findByIdAndDelete(req.params.id, req.body);

        if (!removed) {
            return res.status(404).json({ messsage: "Friend not found." });
        }

        res.status(200).send();
    } catch (error) {
        res.status(404).json({ message: "Id inválido." });
    }
}

module.exports = {
    getFriends,
    getFriendById,
    createFriend,
    deleteFriend,
}