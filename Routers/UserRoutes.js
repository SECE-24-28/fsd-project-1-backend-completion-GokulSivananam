const express = require("express");
const router = express.Router();
const { signupUser, loginUser, getAllUsers } = require("../Controllers/UserController");

router.post("/signup", signupUser);
router.get("/login",   loginUser);
router.get("/all",     getAllUsers);   // admin: fetch all users

module.exports = router;
