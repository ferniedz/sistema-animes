const express = require("express");
const router = express.Router();
const {
    getFriends,
    getFriendById,
    createFriend,
    deleteFriend,
} = require("../config/controllers/friendsController");

router.get("/user/getFriends", getFriends);
router.get("/user/getFriendById/:id", getFriendById);
router.post("/user/createFriend", createFriend);
router.delete("/user/deleteFriend/:id", deleteFriend);