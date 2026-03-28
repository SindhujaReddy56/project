const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const glasses = [
  {
    name: "Modern Rectangle Frame",
    price: 2199,
    image: "/glasses/glass2.png",
    scale: 2.0,
    heightRatio: 0.40,
    yOffset: 0
  },
  {
    name: "Golden Aviator Frame",
    price: 2499,
    image: "/glasses/glass3.png",
    scale: 2.2,
    heightRatio: 0.45,
    yOffset: 5
  },
  {
    name: "Stylish Metal Frame",
    price: 2299,
    image: "/glasses/glass4.png",
    scale: 2.2,
    heightRatio: 0.45,
    yOffset: -2
  },
  {
    id: 4,
    name: "Transparent Square Frame",
    price: 1899,
    image: "/glasses/glass5.png",
    scale: 2.2,
    heightRatio: 0.45,
    yOffset: 2
  },
  {
    id: 5,
    name: "Premium Black Frame",
    price: 2599,
    image: "/glasses/glass6.png",
    scale: 2.4,
    heightRatio: 0.45,
    yOffset: 0
  },
  {
    id: 6,
    name: "Vintage Round Frame",
    price: 2399,
    image: "/glasses/glass7.png",
    scale: 2.3,
    heightRatio: 0.55,
    yOffset: 4
  },
  {
    id: 7,
    name: "Designer Brown Frame",
    price: 2699,
    image: "/glasses/glass8.png",
    scale: 2.25,
    heightRatio: 0.48,
    yOffset: 1
  },
  {
    id: 8,
    name: "Luxury Gold Frame",
    price: 2899,
    image: "/glasses/glass9.png",
    scale: 1.5,
    heightRatio: 0.2,
    yOffset: 2
  },
  {
    id: 9,
    name: "Minimalist Frame",
    price: 1999,
    image: "/glasses/glass10.png",
    scale: 2.1,
    heightRatio: 0.40,
    yOffset: -3
  },
  {
    id: 10,
    name: "Premium Designer Frame",
    price: 2999,
    image: "/glasses/glass11.png",
    scale: 2.3,
    heightRatio: 0.50,
    yOffset: 2
  }
];

mongoose.connect(process.env.MONGO_URI).then(async () => {

  await Product.insertMany(glasses);

  console.log("Products inserted ✅");

  mongoose.connection.close();

});