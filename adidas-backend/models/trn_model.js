import mongoose from "mongoose";
import { productModel } from "./product_model.js";
import { masterModel } from "./master_model.js";

const trnSchema = new mongoose.Schema({
    product_id: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
    master_id: { type: mongoose.Schema.Types.ObjectId, ref: "master", required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 2 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: 'customer' },
    update_date: { type: Date, default: Date.now() },
    update_by_role: { type: Number, default: 2 },
    update_by: { type: mongoose.Schema.Types.ObjectId, ref: 'customer' }
})

export const trnModel = mongoose.model('trn', trnSchema)
