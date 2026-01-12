const express = require("express");
const router = express.Router();
const { signup, login, getUserProfile } = require("./user.service");

router.post("/signup", signup);
router.post("/login", login);
router.get("/get-user-profile/:id", getUserProfile);

module.exports = router;
