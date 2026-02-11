const express = require("express");
const router = express.Router();
const {
    getRecoms,
    deleteRecom,

} = require("../config/controllers/recomsController");

router.get("/user/getRecoms", getRecoms);
router.delete("/user/deleteRecom/:id", deleteRecom);