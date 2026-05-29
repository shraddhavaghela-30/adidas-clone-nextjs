import mongoose from "mongoose";

const customer_schema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true},
    mobile_no: {type: Number, required: true},
    password: {type: String, required: true},
    city: {type: String, required: true},
    state: {type: String, required: true},
    address: {type: String, required: true},
    entry_date: {type: Date, default: Date.now},
    entry_by_role: {type: Number, default: 2},
    entry_by: {type: mongoose.Schema.Types.ObjectId, ref: "customer"},
    updated_date: {type: Date, default: Date.now},
    updated_by_role: {type: Number, default: 2},
    updated_by: {type: mongoose.Schema.Types.ObjectId, ref: "customer"}
})

export const customerModel = mongoose.model("customer", customer_schema);