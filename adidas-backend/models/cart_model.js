import mongoose from 'mongoose'

const cart_schema = new mongoose.Schema({
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "customer", required: true },
    product_id: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
    image: { type: String, required: true },
    product_name: { type: String, required: true },
    price: { type: Number, required: true },
    offer: { type: Number, required: true },
    quantity: { type: Number, default: 1, required: true },
    entry_date: { type: Date, default: Date.now() },
    entry_by_role: { type: Number, default: 2 },
    entry_by: { type: mongoose.Schema.Types.ObjectId, ref: "customer"},
    update_date: { type: Date, default: Date.now() },
    update_by_role: { type: Number, default: 2 },
    update_by: { type: mongoose.Schema.Types.ObjectId, ref: "customer"}

})

export const cartModel = mongoose.model("cart", cart_schema)
