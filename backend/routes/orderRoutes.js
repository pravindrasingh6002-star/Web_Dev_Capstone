
const express = require("express");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Place a new order
router.post("/", protect, async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty."
      });
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      if (
        !mongoose.Types.ObjectId.isValid(item.productId) ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity."
        });
      }

      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          message: "A product in your cart was not found."
        });
      }

      if (product.stock < Number(item.quantity)) {
        return res.status(400).json({
          message: `${product.name} does not have enough stock.`
        });
      }

      const quantity = Number(item.quantity);
      const price = Number(product.price);

      if (!Number.isFinite(price) || price < 0) {
        return res.status(400).json({
          message: "Invalid product price."
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price,
        quantity
      });

      totalAmount += price * quantity;
    }

    // Reduce stock only after validating all products.
    for (const item of orderItems) {
      const updated = await Product.findOneAndUpdate(
        {
          _id: item.product,
          stock: { $gte: item.quantity }
        },
        {
          $inc: { stock: -item.quantity }
        },
        { new: true }
      );

      if (!updated) {
        return res.status(409).json({
          message: "Stock changed while placing your order. Please try again."
        });
      }
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount
    });

    res.status(201).json({
      message: "Order placed successfully!",
      order
    });
  } catch (error) {
    console.error("Place order error:", error);
    res.status(500).json({
      message: "Unable to place your order."
    });
  }
});

// Get logged-in user's order history
router.get("/myorders", protect, async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({
      message: "Unable to fetch orders."
    });
  }
});

// Get one order belonging to the logged-in user
router.get("/:id", protect, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid order ID."
      });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    res.json(order);
  } catch (error) {
    console.error("Get order error:", error);
    res.status(500).json({
      message: "Unable to fetch order."
    });
  }
});

module.exports = router;
