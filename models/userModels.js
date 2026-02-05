const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: String,
        email: String,
        password: String,
        favorite_genders: String,
        role: String,   //user or adm
        friends: String,
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;