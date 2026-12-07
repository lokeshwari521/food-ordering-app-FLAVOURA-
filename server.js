
const Order = require("./models/Order");
const adminRoutes = require("./routes/admin");

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authMiddleware = require("./middleware/authMiddleware");

dotenv.config();

const app = express();

// ======================================
// MIDDLEWARE
// ======================================

app.use(cors());
app.use(express.json());

// ======================================
// AUTHENTICATION AND RESTAURANT ROUTES
// ======================================

app.use("/api/auth", require("./routes/auth"));
app.use("/api/restaurants", require("./routes/restaurants"));

app.use("/api/admin", adminRoutes);

// ======================================
// FOOD MENU
// ======================================

const foods = [
  {
    id: "food1",
    name: "Chicken Biryani",
    category: "Biryani",
    price: 180,
  },
  {
    id: "food2",
    name: "Margherita Pizza",
    category: "Pizza",
    price: 220,
  },
  {
    id: "food3",
    name: "Veg Burger",
    category: "Burger",
    price: 120,
  },
  {
    id: "food4",
    name: "Idli Sambar",
    category: "South Indian",
    price: 80,
  },
  {
    id: "food5",
    name: "Chocolate Cake",
    category: "Desserts",
    price: 100,
  },
];

// ======================================
// ORDER SCHEMA
// ======================================


// ======================================
// HEALTH CHECK
// ======================================

app.get("/", (req, res) => {
  res.send("FLAVORA Backend is running!");
});

// ======================================
// GET ALL FOODS
// ======================================

app.get("/api/foods", (req, res) => {
  res.json(foods);
});

// ======================================
// GET ONE FOOD
// ======================================

app.get("/api/foods/:id", (req, res) => {
  const food = foods.find(
    (item) => item.id === req.params.id
  );

  if (!food) {
    return res.status(404).json({
      message: "Food not found",
    });
  }

  res.json(food);
});

// ======================================
// PLACE ORDER - LOGIN REQUIRED
// ======================================

app.post("/api/orders", authMiddleware, async (req, res) => {
  try {
    const { customer, payment, items } = req.body;

    if (
      !customer ||
      !customer.name ||
      !customer.phone ||
      !customer.address ||
      !payment ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all required order details",
      });
    }

    const orderItems = [];

    for (const item of items) {
      const food = foods.find(
        (food) => food.id === item.foodId
      );

      const quantity = Number(item.quantity);

      if (!food || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: "Invalid food item or quantity",
        });
      }

      orderItems.push({
        foodId: food.id,
        name: food.name,
        price: food.price,
        quantity,
      });
    }

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const deliveryFee = 30;
    const total = subtotal + deliveryFee;

    const newOrder = new Order({
      userId: req.user.userId,
      customer,
      payment,
      items: orderItems,
      subtotal,
      deliveryFee,
      total,
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully!",
      order: savedOrder,
    });

  } catch (error) {
    console.error("Order error:", error);

    res.status(500).json({
      message: "Failed to place order",
    });
  }
});

// ======================================
// GET LOGGED-IN CUSTOMER'S ORDERS
// ======================================

app.get("/api/orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.userId,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(orders);

  } catch (error) {
    console.error("Fetch orders error:", error);

    res.status(500).json({
      message: "Failed to fetch your orders",
    });
  }
});

// ======================================
// START SERVER
// ======================================

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(
        `FLAVORA server running on port ${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      "MongoDB connection failed:",
      error.message
    );
  });

