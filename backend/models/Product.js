const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,

  scale: Number,
  heightRatio: Number,
  yOffset: Number,

  description: String
});

module.exports = mongoose.model("Product", productSchema);