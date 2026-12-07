
const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    cuisineTypes: {
      type: [String],
      default: [],
    },

    image: {
      type: String,
      default: "",
    },

    rating: {
      type: Number,
      default: 4.0,
    },

    deliveryTime: {
      type: String,
      default: "30-40 min",
    },

    priceForTwo: {
      type: Number,
      default: 300,
    },

    deliveryFee: {
      type: Number,
      default: 30,
    },

    address: {
      type: String,
      default: "",
    },

    isOpen: {
      type: Boolean,
      default: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "Restaurant",
  restaurantSchema
);
