const bcrypt = require("bcryptjs");       //p/ criptografar as senhas
const jwt = require("jsonwebtoken");      //responsável pelos tokens
const User = require("../models/userModels");

function signToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "2h"}
    )
}


async function register(req, res) {
    const { name, email, password, favoriteGenders, role, friends } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "name, email e password são obrigatórios." });
    }

    const exists = await User.findOne({ email: email.toLowerCase().trim() });

    if (exists) {
        return res.status(409).json({ message: "Email já cadastrado." });
    }

    const hashed = await bcrypt.hash(password, 10);     //passou-se qual variável vai ser criptografada e passar quantos valores serão criptografados

    const user = await User.create({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashed,
        role: role === "admin" ? "admin" : "user"   //se escreveu admin, fica como admin, se não escrever nada ou escrever user, fica como user
    });

    const token = signToken(user);

    return res.status(201).json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
}

async function login(req, res) {
    const {  email, password } = req.body;

    if ( !email || !password) {
        return res.status(400).json({ message: "name, email e password são obrigatórios." });
    }

    const exists = await User.findOne({ email: email.toLowerCase().trim() });

    if (!exists) {
        return res.status(409).json({ message: "Credenciais inválidas." });
    }

    const user = await User.findOne( { email: email.toLowerCase().trim() });

    if(!user) {
        return res.status(409).json({ message: "credenciais inválidas." });
    }

    const ok = await bcrypt.compare(password, user.password);

    if (!ok) {
        return res.status(401).json({ message: "Credenciais inválidas." });
    }

    const token = signToken(user);

    return res.status(201).json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
}

module.exports = { register, login };