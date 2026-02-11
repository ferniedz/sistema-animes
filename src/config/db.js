const mongoose = require("mongoose");

const connectDB = async (req, res) => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado ao banco de dados MongoDB.");
    } catch (error) {
        console.log("Erro ao conectar ao banco de dados MongoDB.", error);
        process.exit(1);
    }
};

module.exports = connectDB;