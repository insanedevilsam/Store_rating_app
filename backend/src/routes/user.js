const express = require("express");
const { authenticate, allowRoles } = require("../middleware/auth");
const { Store, Rating, User } = require("../models");
const { fn, col, literal } = require("sequelize");

const router = express.Router();

// All /user routes require authentication + "USER" role (can customize as needed)
router.use(authenticate, allowRoles("USER", "ADMIN", "OWNER"));

/**
 * GET /user/stores
 * List all stores with average ratings (rounded to 2 decimals)
 */
router.get("/stores", async (req, res) => {
  try {
    // Fetch all stores with average rating calculated from Rating table
    const stores = await Store.findAll({
      attributes: {
        include: [
          [
            fn("ROUND", fn("AVG", col("Ratings.rating")), 2),
            "averageRating",
          ],
        ],
      },
      include: [
        {
          model: Rating,
          attributes: [],
        },
      ],
      group: ["Store.id"],
      order: [["name", "ASC"]],
    });

    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /user/stores/:id/rate
 * Submit or update rating for a store by the logged-in user
 */
router.post("/stores/:id/rate", async (req, res) => {
  try {
    const storeId = req.params.id;
    const userId = req.user.id;
    const { rating } = req.body;

    // Validate rating value is between 1 and 5
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Check if store exists
    const store = await Store.findByPk(storeId);
    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    // Check if user already rated this store
    let userRating = await Rating.findOne({ where: { StoreId: storeId, UserId: userId } });

    if (userRating) {
      // Update existing rating
      userRating.rating = rating;
      await userRating.save();
      return res.json({ message: "Rating updated" });
    } else {
      // Create new rating
      await Rating.create({ rating, StoreId: storeId, UserId: userId });
      return res.json({ message: "Rating submitted" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
