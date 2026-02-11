const mongoose = require("mongoose");

const friendsSchema = new mongoose.Schema(
    {
        applicantId: String,
        applicantName: String,
        requestedId: String,
        requestedName: String,
        status: String,
    },
    { timestamps: true }
);

const Friends = mongoose.model("Friends", friendsSchema);

module.exports = Friends;