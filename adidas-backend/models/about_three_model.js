import mongoose from "mongoose";

const about_three_schema = new mongoose.Schema({
    file: { type: String, required: true },
    heading: { type: String, required: true },
    description: { type: String, required: true },
    btn_text: { type: String, required: true },
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 1 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: 'admin' },
    update_date: { type: Date, default: Date.now() },
    update_by_role: { type: Number, default: 1 },
    update_by: { type: mongoose.Schema.Types.ObjectId, ref: 'admin' }
})

export const about_three = mongoose.model('about_three', about_three_schema)