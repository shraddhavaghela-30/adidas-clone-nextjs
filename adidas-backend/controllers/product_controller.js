import { productModel } from "../models/product_model.js";
import { categoryModel } from "../models/category_model.js";

export const getAllProducts = async (req, res) => {
    try {
        const products = await productModel.find().populate('category_id');
        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            data: products
        })
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}

export const getAllProductsFront = async (req, res) => {
    try {
        const products = await productModel.find().populate('category_id');
        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            data: products
        })
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}

export const getProductById = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id).populate('category_id', 'category_name');
        if(!product){
            return res.status(404).json({success: false, message: 'Product not found'})
        }
        return res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            data: product
        })
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}

export const getProductByIdFront = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id).populate('category_id', 'category_name');
        if(!product){
            return res.status(404).json({success: false, message: 'Product not found'})
        }
        return res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            data: product
        })
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}

export const getProductsByCategory = async (req, res) => {
    try {
        const products = await productModel.find({category_id: req.params.category_id}).populate('category_id', 'category_name');
        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            data: products
        })
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}

export const addProduct = async (req, res) => {
    try {
        const categoryExists = await categoryModel.findById(req.body.category_id);
        if (!categoryExists) {
            return res.status(400).json({ message: 'Invalid category_id — category not found' });
        }

        const descriptions = JSON.parse(req.body.description)

        if(!Array.isArray(descriptions) || descriptions.length === 0){
            return res.status(400).json({message: "Description is required"})
        }

        const product = await productModel.create({
            category_id: req.body.category_id,
            name: req.body.name,
            image: req.file ? req.file.filename : null,
            price: req.body.price,
            color: req.body.color,
            discount: req.body.discount,
            description: descriptions,
            status: 1,
            entry_by: req.body.entry_by
        })

        return res.status(200).json({
            success: true,
            message: "Product added successfully",
            data: product
        })

    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}

export const updateProduct = async(req, res) => {
    try {
        const existing = await productModel.findById(req.params.id);
        if(!existing){
            return res.status(404).json({success: false, message: 'Product not found'})
        }

        if (req.body.category_id) {
            const categoryExists = await categoryModel.findById(req.body.category_id);
            if (!categoryExists) {
                return res.status(400).json({ message: 'Invalid category_id' });
            }
        }

        let descriptions;
        if(req.body.description)
        {
            descriptions = JSON.parse(req.body.description)

            if(!Array.isArray(descriptions) || descriptions.length === 0){
            return res.status(400).json({message: "Description is required"})
        }

        }
        const updated = await productModel.findByIdAndUpdate(req.params.id, {
            $set: {
                category_id: req.body.category_id || existing.category_id,
                name: req.body.name || existing.name,
                image: req.file ? req.file.filename : existing.image,
                price: req.body.price || existing.price,
                color: req.body.color || existing.color,
                discount: req.body.discount || existing.discount,
                description: descriptions || existing.description,
                status: req.body.status,
                updated_by: req.body.updated_by
            }
        }, {new: true}).populate('category_id', 'category_name');

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updated
        })
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const existing = await productModel.findById(req.params.id);
        if(!existing){
            return res.status(404).json({success: false, message: 'Product not found'})
        }

        await productModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        })
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }
}
