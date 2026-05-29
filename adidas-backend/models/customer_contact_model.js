import mongoose from "mongoose";

const customer_contact_schema = new mongoose.Schema({
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: Number, required: true },
    message: { type: String, required: true },
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 2 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: 'customer' },
    update_date: { type: Date, default: Date.now() },
    update_by_role: { type: Number, default: 2 },
    update_by: { type: mongoose.Schema.Types.ObjectId, ref: 'customer' }
});

export const customerContact = mongoose.model("customer_contact", customer_contact_schema);