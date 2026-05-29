import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    email1: { type: String, required: true },
    phone1: { type: String, required: true },
    phone_desc: { type: String, required: true },
    name: { type: String, required: true },
    designation: { type: String, required: true },
    address: { type: String, required: true },
    email2: { type: String, required: true },
    app_desc: {type:String, required:true},
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 1 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: "contact" },
    update_date: { type: Date, default: Date.now() },
    update_by_role: { type: Number, default: 1 },
    update_by: { type: mongoose.Schema.Types.ObjectId, ref: "contact" }
});

export const contact_model = mongoose.model("contact", contactSchema);