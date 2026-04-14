import { Router } from "express";
import { body, validationResult } from "express-validator";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { authenticate, loadUser } from "../middleware/auth.js";

const router = Router();

router.use(authenticate, loadUser);

router.get("/my", async (req, res) => {
  const orders = await Order.find({ user: req.userId })
    .sort({ createdAt: -1 })
    .populate("items.product", "name brand imageUrl")
    .lean();
  res.json(orders);
});

router.post(
  "/",
  [
    body("items").isArray({ min: 1 }),
    body("items.*.productId").isMongoId(),
    body("items.*.quantity").isInt({ min: 1 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    const { items } = req.body;
    const lineItems = [];
    let total = 0;

    for (const line of items) {
      const product = await Product.findById(line.productId);
      if (!product) {
        return res.status(400).json({ message: `Product ${line.productId} not found` });
      }
      if (product.stock < line.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`,
        });
      }
      const unitPrice = product.price;
      total += unitPrice * line.quantity;
      lineItems.push({
        product: product._id,
        name: product.name,
        brand: product.brand,
        quantity: line.quantity,
        unitPrice,
      });
    }

    const order = await Order.create({
      user: req.userId,
      items: lineItems,
      totalAmount: total,
      status: "pending",
    });

    for (const line of items) {
      await Product.findByIdAndUpdate(line.productId, {
        $inc: { stock: -line.quantity },
      });
    }

    const populated = await Order.findById(order._id)
      .populate("items.product", "name brand imageUrl")
      .lean();
    res.status(201).json(populated);
  }
);

export default router;
