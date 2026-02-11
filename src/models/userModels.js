const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true, unique: true },
        favoriteGenders: { type: String },
        role: { type: String, anum: ["user", "amdin"], default: "user" },   //user or adm
        friends: { type: String },
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;