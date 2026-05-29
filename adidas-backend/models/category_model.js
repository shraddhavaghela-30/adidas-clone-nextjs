import mongoose from "mongoose";
import { adminModel } from "./admin_model.js";

const categorySchema = new mongoose.Schema({
    category_name: { type: String, required: true },
    status: { type: Number },
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 1 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: "admin" },
    updated_date: { type: Date, default: Date.now() },
    updated_by_role: { type: Number, default: 1 },
    updated_by: { type: mongoose.Schema.Types.ObjectId, ref: "admin" }
})

export const categoryModel = mongoose.model('Category', categorySchema)
