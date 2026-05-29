import { wishlistModel } from "../models/wishlist_model.js"
import { productModel } from "../models/product_model.js"
import { customerModel } from "../models/customer_model.js"

export const getWishlistItem = async (req, res) => {
    try {
        const wishlist = await wishlistModel.findById(req.params.id)
        if (!wishlist) {
            return res.status(404).json({ success: false, message: "Wishlist not found" })
        }
        res.status(200).json({ success: true, message: "Wishlist", data: wishlist })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const getWishlists = async (req, res) => {
    try {
        const wishlist = await wishlistModel.find().populate('product_id').populate('customer_id')
        res.status(200).json({ success: true, message: "Wishlist", data: wishlist })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const getWishlistByCustomer = async (req, res) => {
    try {
        const wishlistItems = await wishlistModel.find({ customer_id: req.params.customer_id }).populate('product_id').populate('customer_id');

        res.status(200).json({ success: true, message: "Wishlist", data: { wishlistItems, count: wishlistItems.length } })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const addWishlistItem = async (req, res) => {
    try {
        const customer = await customerModel.findById(req.body.customer_id)
        if (!customer) {
            return res.status(404).json({ success: false, message: "Customer not found" })
        }
        const product = await productModel.findById(req.body.product_id)
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" })
        }
        const wishlist = await wishlistModel.create({
            customer_id: req.body.customer_id,
            product_id: req.body.product_id,
            file: req.file ? req.file.filename : null || req?.body?.file,
            product_name: req.body.product_name,
            price: req.body.price,
            offer: req.body.offer,
            color: req.body.color,
            entry_by: req.body.entry_by
        })
        res.status(200).json({ success: true, message: "Product added to wishlist", data: {wishlist, count: wishlist.length } })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const updateWishlistItem = async (req, res) => {
    try {
        const existItem = await wishlistModel.findById(req.params.id)
        if (!existItem) {
            return res.status(404).json({ success: false, message: "Wishlist not found" })
        }
        const customer = await customerModel.findById(req.body.customer_id)
        if (!customer) {
            return res.status(404).json({ success: false, message: "Customer not found" })
        }
        const product = await productModel.findById(req.body.product_id)
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" })
        }
        const wishlist = await wishlistModel.findByIdAndUpdate(req.params.id, {
            customer_id: req.body.customer_id || existItem.customer_id,
            product_id: req.body.product_id || existItem.product_id,
            file: req.file ? req.file.filename : null || existItem.file,
            product_name: req.body.product_name || existItem.product_name,
            price: req.body.price || existItem.price,
            offer: req.body.offer || existItem.offer,
            color: req.body.color || existItem.color,
            update_by: req.body.update_by
        }, { new: true, runValidators: true })
        if (!wishlist) {
            return res.status(404).json({ success: false, message: "Wishlist not found" })
        }
        res.status(200).json({ success: true, message: "Wishlist updated", data: wishlist })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const deleteWishlistItem = async (req, res) => {
    try {
        const wishlist = await wishlistModel.findByIdAndDelete(req.params.id)
        if (!wishlist) {
            return res.status(404).json({ success: false, message: "Wishlist not found" })
        }
        res.status(200).json({ success: true, message: "Wishlist deleted"})
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}

export const clearWishlist = async (req, res) => {
    try {
        const wishlist = await wishlistModel.deleteMany({ customer_id: req.params.customer_id })
        if (!wishlist) {
            return res.status(404).json({ success: false, message: "Wishlist not found" })
        }
        res.status(200).json({ success: true, message: "Wishlist cleared" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong", error: error.message })
    }
}