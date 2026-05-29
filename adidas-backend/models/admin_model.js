import mongoose from "mongoose";

const admin_schema = new mongoose.Schema({
    file: { type: String },
    name: { type: String, required: true },
    mobile_no: { type: Number, required: true },
    email: { type: String, required: true },
    password: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    address: { type: String, required: true },
    entry_date: { type: Date, default: Date.now },
    entry_by_role: { type: Number, default: 1 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: "admin" },
    updated_date: { type: Date, default: Date.now },
    updated_by_role: { type: Number, default: 1 },
    updated_by: { type: mongoose.Schema.Types.ObjectId, ref: "admin" }
})

export const adminModel = mongoose.model("admin", admin_schema);
