const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  name: String,
  image: String
});

module.exports = mongoose.model("Cart", cartSchema);