const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");


// ADD TO CART
router.post("/add", async (req, res) => {

  try {

    const { userId, name, image } = req.body;

    const item = new Cart({
      userId,
      name,
      image
    });

    await item.save();

    res.json({ message: "Added to cart" });

  } catch (error) {
    res.status(500).json({ message: "Error adding to cart" });
  }

});


// GET CART ITEMS
router.get("/:userId", async (req, res) => {

  try {

    const items = await Cart.find({ userId: req.params.userId });

    res.json(items);

  } catch (error) {
    res.status(500).json({ message: "Error fetching cart" });
  }

});


// REMOVE ITEM
router.delete("/:id", async (req, res) => {

  try {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({ message: "Item removed" });

  } catch (error) {
    res.status(500).json({ message: "Error deleting item" });
  }

});

module.exports = router;