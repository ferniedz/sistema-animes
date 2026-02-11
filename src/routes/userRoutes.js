const express = require("express");
const router = express.Router();
const {
    getUsers,
    createUser,
    deleteUser,
    updateUser,
    getUserById,
} = require("../controllers/userController");

const auth = require("../middlewares/authMiddleware");
const isAdmin = require("../middlewares/adminMiddleware");

router.get("/", auth, isAdmin, getUsers);   //ambos podem acessar
router.get("/", auth, isAdmin, getUserById);
router.post("/", auth, isAdmin, createUser);
router.put("/:id", auth, isAdmin, updateUser);
router.delete("/:id", auth, isAdmin, deleteUser);

module.exports = router;