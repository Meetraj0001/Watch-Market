import { Router } from "express";
import { body, param, validationResult } from "express-validator";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import ContactMessage from "../models/ContactMessage.js";
import { authenticate, loadUser, requireAdmin } from "../middleware/auth.js";

const router = Router();

router.use(authenticate, loadUser, requireAdmin);

router.get("/meta", async (req, res) => {
  const [users, products, orders, contactMessages] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    ContactMessage.countDocuments(),
  ]);
  res.json({
    collections: { users, products, orders, contactMessages },
    mongoReadyState: mongoose.connection.readyState,
    dbName: mongoose.connection.name,
  });
});

router.get("/stats", async (req, res) => {
  const [orderCount, revenueAgg, productCount, pendingCount] = await Promise.all([
    Order.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: "$totalAmount" } } }]),
    Product.countDocuments(),
    Order.countDocuments({ status: "pending" }),
  ]);
  const totalRevenue = revenueAgg[0]?.total ?? 0;
  res.json({
    totalOrders: orderCount,
    totalRevenue,
    productsListed: productCount,
    pendingOrders: pendingCount,
  });
});

router.get("/orders/recent", async (req, res) => {
  const orders = await Order.find()
    .sort({ createdAt: -1 })
    .limit(10)
    .populate("user", "firstName lastName email")
    .lean();
  const rows = orders.map((o) => ({
    id: o._id,
    customer: o.user
      ? `${o.user.firstName} ${o.user.lastName}`
      : "Unknown",
    email: o.user?.email,
    date: o.createdAt,
    amount: o.totalAmount,
    status: o.status,
  }));
  res.json(rows);
});

router.get("/orders", async (req, res) => {
  const orders = await Order.find()
    .sort({ createdAt: -1 })
    .populate("user", "firstName lastName email")
    .lean();
  res.json(
    orders.map((o) => ({
      _id: o._id,
      customer: o.user ? `${o.user.firstName} ${o.user.lastName}` : "",
      email: o.user?.email,
      date: o.createdAt,
      total: o.totalAmount,
      status: o.status,
      items: o.items,
    }))
  );
});

router.patch(
  "/orders/:id/status",
  [param("id").isMongoId(), body("status").isIn(["pending", "processing", "shipped", "delivered", "cancelled"])],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  }
);

router.post(
  "/products",
  [
    body("name").trim().notEmpty(),
    body("brand").trim().notEmpty(),
    body("price").isFloat({ min: 0 }),
    body("stock").isInt({ min: 0 }),
    body("imageUrl").trim().notEmpty(),
    body("model").optional().trim(),
    body("reference").optional().trim(),
    body("category").optional().trim(),
    body("description").optional().trim(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    const product = await Product.create(req.body);
    res.status(201).json(product);
  }
);

router.put(
  "/products/:id",
  [
    param("id").isMongoId(),
    body("name").optional().trim().notEmpty(),
    body("brand").optional().trim().notEmpty(),
    body("price").optional().isFloat({ min: 0 }),
    body("stock").optional().isInt({ min: 0 }),
    body("imageUrl").optional().trim().notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  }
);

router.delete("/products/:id", param("id").isMongoId(), async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Invalid id" });
  }
  const deleted = await Product.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Deleted" });
});

router.get("/users/count", async (req, res) => {
  const count = await User.countDocuments();
  res.json({ count });
});

export default router;
