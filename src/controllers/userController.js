const User = require("../models/userModels");

const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: error.message });     //internal server error
    }
}

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if(!user){
            return res.status(404).json({ message: "Usuário não encontrado." });    //404: not found
        }

        res.status(200).send(user);
    } catch (error) {
        res.status(400).json({ message: "Id inválido." });      //400: bad request; dados inválidos
    }
}

const createUser = async (req, res) => {
    const user = new User(req.body);    //recebe o que foi escrito no body da requisisção usando o modelo User e é guardado na variável "user"

    try {
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });     //bad request (dados inválidos)
    }
}

const updateUser = async (req, res) => {
    try {
        const updated = await User.findByIdAndUpdate(req.params.id, req.body);

        if (!updated) {
            return res.status(404).json({ message: "User not found." });
        }

        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const deleteUser = async (req, res) => {
    try {
        const removed = User.findByIdAndDelete(req.params.id, req.body);

        if (!removed) {
            return res.status(404).json({ messsage: "User not found." });
        }

        res.status(200).send();
    } catch (error) {
        res.status(404).json({ message: "Id inválido." });
    }
}

module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
}