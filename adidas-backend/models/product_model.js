import mongoose from "mongoose";
import { adminModel } from "./admin_model.js";

const product_schema = new mongoose.Schema({
    category_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    color: { type: String, required: true },
    discount: { type: Number, required: false },
    description: { type: [String], required: true },
    status: { type: Number },
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 1 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: "admin" },
    updated_date: { type: Date, default: Date.now() },
    updated_by_role: { type: Number, default: 1 },
    updated_by: { type: mongoose.Schema.Types.ObjectId, ref: "admin" }
})

export const productModel = mongoose.model("product", product_schema);