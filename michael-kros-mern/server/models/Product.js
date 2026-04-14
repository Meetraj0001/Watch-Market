import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    model: { type: String, default: "", trim: true },
    reference: { type: String, default: "", trim: true },
    category: { type: String, default: "Automatic", trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, required: true },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

productSchema.virtual("lowStock").get(function () {
  return this.stock > 0 && this.stock <= 5;
});

export default mongoose.model("Product", productSchema);
