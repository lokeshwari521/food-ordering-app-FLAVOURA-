const mongoose = require("mongoose");
require("dotenv").config();

const Restaurant = require("./models/Restaurant");
const Food = require("./models/Food");

const restaurants = [
  {
    name: "Royal Biryani House",
    description: "Authentic biryani and rich Indian flavours.",
    cuisineTypes: ["Biryani", "North Indian"],
    image: "",
    rating: 4.5,
    deliveryTime: "25-35 min",
    priceForTwo: 400,
    deliveryFee: 30,
    address: "Chennai",
  },
  {
    name: "The Pizza Studio",
    description: "Freshly baked pizzas with delicious toppings.",
    cuisineTypes: ["Pizza", "Italian"],
    image: "",
    rating: 4.3,
    deliveryTime: "30-40 min",
    priceForTwo: 500,
    deliveryFee: 25,
    address: "Chennai",
  },
  {
    name: "South Spice Kitchen",
    description: "Traditional South Indian meals and snacks.",
    cuisineTypes: ["South Indian"],
    image: "",
    rating: 4.6,
    deliveryTime: "20-30 min",
    priceForTwo: 250,
    deliveryFee: 20,
    address: "Chennai",
  },
];

async function seedRestaurants() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    // Remove old sample records before adding them again
    await Food.deleteMany({});
    await Restaurant.deleteMany({});

    const createdRestaurants = await Restaurant.insertMany(restaurants);

    const foods = [
      {
        restaurant: createdRestaurants[0]._id,
        name: "Chicken Biryani",
        category: "Biryani",
        description: "Aromatic basmati rice with chicken.",
        price: 180,
        isVeg: false,
      },
      {
        restaurant: createdRestaurants[0]._id,
        name: "Veg Biryani",
        category: "Biryani",
        description: "Flavourful vegetable biryani.",
        price: 140,
        isVeg: true,
      },
      {
        restaurant: createdRestaurants[1]._id,
        name: "Margherita Pizza",
        category: "Pizza",
        description: "Classic cheese pizza.",
        price: 220,
        isVeg: true,
      },
      {
        restaurant: createdRestaurants[1]._id,
        name: "Farmhouse Pizza",
        category: "Pizza",
        description: "Loaded with fresh vegetables.",
        price: 280,
        isVeg: true,
      },
      {
        restaurant: createdRestaurants[2]._id,
        name: "Masala Dosa",
        category: "South Indian",
        description: "Crispy dosa with potato masala.",
        price: 80,
        isVeg: true,
      },
      {
        restaurant: createdRestaurants[2]._id,
        name: "Idli Sambar",
        category: "South Indian",
        description: "Soft idlis served with sambar.",
        price: 60,
        isVeg: true,
      },
    ];

    await Food.insertMany(foods);

    console.log("Restaurants and food menus added successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seedRestaurants();