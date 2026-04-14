import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.get("/", async (req, res) => {
  const { brand, search } = req.query;
  const clauses = [];
  if (brand && brand !== "all") {
    clauses.push({ brand: new RegExp(`^${escapeRegex(brand)}$`, "i") });
  }
  if (search && String(search).trim()) {
    const re = new RegExp(escapeRegex(String(search).trim()), "i");
    clauses.push({
      $or: [{ name: re }, { brand: re }, { model: re }, { reference: re }],
    });
  }
  const filter = clauses.length ? { $and: clauses } : {};
  let q = Product.find(filter).sort({ brand: 1, name: 1 });
  const lim = req.query.limit ? Math.min(parseInt(req.query.limit, 10) || 0, 100) : 0;
  if (lim > 0) q = q.limit(lim);
  const products = await q.lean();
  const withFlags = products.map((p) => ({
    ...p,
    lowStock: p.stock > 0 && p.stock <= 5,
  }));
  res.json(withFlags);
});

router.get("/:id", async (req, res) => {
  const p = await Product.findById(req.params.id).lean();
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json({ ...p, lowStock: p.stock > 0 && p.stock <= 5 });
});

export default router;
