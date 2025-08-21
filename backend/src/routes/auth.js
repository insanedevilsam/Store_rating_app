const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
require("dotenv").config();

const router = express.Router();

// Signup (for normal user)
router.post("/signup", async (req, res) => {
  try {
    const { name, email, address, password } = req.body;

    if (name.length < 20 || name.length > 60) return res.status(400).json({ msg: "Name must be 20–60 chars" });
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ msg: "Invalid email" });
    if (address && address.length > 400) return res.status(400).json({ msg: "Address too long" });
    if (!/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(password))
      return res.status(400).json({ msg: "Password must be 8–16 chars, 1 uppercase, 1 special" });

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ msg: "Email already exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, address, password: hash, role: "USER" });

    res.json({ id: user.id, email: user.email });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(400).json({ msg: "User not found" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ msg: "Invalid password" });

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, role: user.role });
});

module.exports = router;
