const { authenticate, allowRoles } = require("../middleware/auth");
const express = require("express");
const { Op, fn, col, literal } = require("sequelize");
const bcrypt = require("bcryptjs");
const { User, Store, Rating } = require("../models");
const router = express.Router();
// ✅ all admin routes require authentication + ADMIN role
router.use(authenticate, allowRoles("ADMIN"));

/**
 * Dashboard counts
 */
router.get("/dashboard", async (_req, res) => {
  const [users, stores, ratings] = await Promise.all([
    User.count(),
    Store.count(),
    Rating.count(),
  ]);
  res.json({
    totalUsers: users,
    totalStores: stores,
    totalRatings: ratings,
  });
});

/**
 * Add user (can create ADMIN/USER/OWNER)
 */
router.post("/users", async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;

    if (!["ADMIN", "USER", "OWNER"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ message: "Email already exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, address, password: hash, role });

    res.json({ id: user.id });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

/**
 * List users with filters + sorting
 */
router.get("/users", async (req, res) => {
  const { name, email, address, role, sortBy = "name", order = "ASC" } = req.query;
  const where = {};

  if (name) where.name = { [Op.like]: `%${name}%` };
  if (email) where.email = { [Op.like]: `%${email}%` };
  if (address) where.address = { [Op.like]: `%${address}%` };
  if (role) where.role = role;

  const users = await User.findAll({
    where,
    order: [[sortBy, order.toUpperCase() === "DESC" ? "DESC" : "ASC"]],
    attributes: ["id", "name", "email", "address", "role"],
  });

  res.json(users);
});

/**
 * Get user details
 * If user is OWNER → include their store + avg rating
 */
router.get("/users/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: ["id", "name", "email", "address", "role"],
    include: [{ model: Store, as: "ownedStore" }],
  });

  if (!user) return res.status(404).json({ message: "User not found" });

  let storeAvg = null;
  if (user.role === "OWNER" && user.ownedStore) {
    const avg = await Rating.findOne({
      where: { StoreId: user.ownedStore.id },
      attributes: [[fn("AVG", col("rating")), "avgRating"]],
      raw: true,
    });
    storeAvg = Number(avg?.avgRating || 0).toFixed(2);
  }

  res.json({ ...user.toJSON(), storeAverageRating: storeAvg });
});

/**
 * Add store (must belong to an OWNER)
 */
router.post("/stores", async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    if (!name || !email || !address || !ownerId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const owner = await User.findByPk(ownerId);
    if (!owner || owner.role !== "OWNER") {
      return res.status(400).json({ message: "ownerId must belong to an OWNER" });
    }

    const store = await Store.create({ name, email, address, ownerId });
    res.json({ id: store.id });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

/**
 * List stores with average rating
 */
router.get("/stores", async (req, res) => {
  const { name, email, address, sortBy = "name", order = "ASC" } = req.query;
  const where = {};

  if (name) where.name = { [Op.like]: `%${name}%` };
  if (email) where.email = { [Op.like]: `%${email}%` };
  if (address) where.address = { [Op.like]: `%${address}%` };

  const stores = await Store.findAll({
    where,
    attributes: [
      "id",
      "name",
      "email",
      "address",
      [fn("ROUND", fn("AVG", col("Ratings.rating")), 2), "averageRating"],
    ],
    include: [{ model: Rating, attributes: [] }],
    group: ["Store.id"],
    order: [[sortBy, order.toUpperCase() === "DESC" ? "DESC" : "ASC"]],
  });

  res.json(stores);
});

module.exports = router;
