import { cartModel } from "../models/cart_model.js"
import { customerModel } from "../models/customer_model.js"
import { productModel } from "../models/product_model.js"


export const getCartItem = async (req, res) => {
    try {
        const cart = await cartModel.findById(req.params.id).populate('product_id').populate('customer_id');
        if(!cart){
            return res.status(404).json({ success: false, message: "Cart not found" })
        }
        res.status(200).json({ success: true, message: "Cart", data: cart })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const getCartItems = async (req, res) => {
    try {
        const cart = await cartModel.find().populate('product_id').populate('customer_id')
        res.status(200).json({ success: true, message: "Cart", data: cart })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const getCartByCustomer = async (req, res) => {
    try {
        const cartItems = await cartModel.find({customer_id: req.params.customer_id}).populate('product_id').populate('customer_id');

        // Calculate cart total
        const cartTotal = cartItems.reduce((total, item) => {
            return total + item.price * item.quantity;
        }, 0);

        res.status(200).json({ success: true, message: "Cart", data: {cartItems, count: cartItems.length, cartTotal}})
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const addCartItem = async (req, res) => {
    try {
        const customer = await customerModel.findById(req.body.customer_id)
        if(!customer){
            return res.status(404).json({ success: false, message: "Customer not found" })
        }
        const product = await productModel.findById(req.body.product_id)
        if(!product){
            return res.status(404).json({ success: false, message: "Product not found" })
        }

        const existingItem = await cartModel.findOne({ customer_id: req.body.customer_id, product_id: req.body.product_id });
        if (existingItem) {
            existingItem.quantity += Number(req.body.quantity);
            existingItem.update_date = Date.now();
            await existingItem.save();
            return res.status(200).json({ success: true, message: 'Quantity updated', cart: existingItem });
        }
        const cart = await cartModel.create({
            customer_id: req.body.customer_id,
            product_id: req.body.product_id,
            image: req.file ? req.file.filename : null || req?.body?.image,
            product_name: req.body.product_name,
            price: req.body.price,
            offer: req.body.offer,
            quantity: req.body.quantity,
            color:req.body.color,
            entry_by: req.body.entry_by
        })
        res.status(200).json({ success: true, message: "Product added to cart", data: cart })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const updateCart = async (req, res) => {
    try {
        if (req.body.quantity < 1) {
            return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
        }
        const cart = await cartModel.findByIdAndUpdate(req.params.id, {
            quantity: req.body.quantity,
            update_by: req.body.update_by
        }, {new: true, runValidators: true})
        if(!cart){
            return res.status(404).json({ success: false, message: "Cart not found" })
        }
        res.status(200).json({ success: true, message: "Cart updated", data: cart })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const deleteCartItem = async (req, res) => {
    try {
        const cart = await cartModel.findByIdAndDelete(req.params.id)
        if(!cart){
            return res.status(404).json({ success: false, message: "Cart not found" })
        }
        res.status(200).json({ success: true, message: "Cart deleted", data: cart })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const clearCart = async (req, res) => {
    try {
        const cart = await cartModel.deleteMany({customer_id: req.params.customer_id})
        if(!cart){
            return res.status(404).json({ success: false, message: "Cart not found" })
        }
        res.status(200).json({ success: true, message: "Cart cleared"})
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}
