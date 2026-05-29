import mongoose from "mongoose";

const masterSchema = new mongoose.Schema({
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "customer", required: true },
    order_date: { type: Date, default: Date.now() },
    total_items: { type: Number, required: true },
    amount: { type: Number, required: true },
    discount: { type: Number, required: true },
    coupons: { type: Number, required: true },
    delivery_charges: { type: Number, required: true },
    total_amount: { type: Number, required: true },
    total_discount: { type: Number, required: true },
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 2 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: 'customer' },
    update_date: { type: Date, default: Date.now() },
    update_by_role: { type: Number, default: 2 },
    update_by: { type: mongoose.Schema.Types.ObjectId, ref: 'customer' },
})

export const masterModel = mongoose.model('master', masterSchema);