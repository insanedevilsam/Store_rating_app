const express = require("express");
const { authenticate, allowRoles } = require("../middleware/auth");
const { Store, Rating, User } = require("../models");

const router = express.Router();

router.use(authenticate, allowRoles("OWNER"));

router.get("/my-store", async (req, res) => {
  try {
    const ownerId = req.user.id;

    const store = await Store.findOne({
      where: { ownerId },
      include: [
        {
          model: Rating,
          attributes: ["id", "rating", "createdAt"],
          include: [{ model: User, attributes: ["id", "name", "email"] }],
        },
      ],
    });

    if (!store) {
      return res.status(404).json({ message: "Store not found for owner" });
    }

    const ratings = store.Ratings || [];
    const averageRating =
      ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
        : null;

    const response = {
      ...store.toJSON(),
      averageRating: averageRating ? Number(averageRating.toFixed(2)) : null,
    };

    res.json(response);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
