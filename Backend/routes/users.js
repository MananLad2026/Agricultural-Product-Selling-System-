const express = require("express");
const User = require("../models/User");
const Order = require("../models/Order");
const { protect, admin } = require("../middleware/auth");
const router = express.Router();

// get all users with order count (admin only)
router.get("/", protect, admin, async (req, res) => {
  const users = await User.find().select("-password");

  const usersWithOrders = await Promise.all(
    users.map(async (u) => {
      const count = await Order.countDocuments({ user: u._id });
      return { ...u.toObject(), orderCount: count };
    })
  );

  res.json(usersWithOrders);
});

module.exports = router;
