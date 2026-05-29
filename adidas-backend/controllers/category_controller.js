    import {categoryModel} from "../models/category_model.js";

    export const getAllCategories = async(req,res) => {
        try {
            const categories = await categoryModel.find();

            return res.status(200).json({
                success: true,
                message: "Categories fetched successfully",
                data: categories
            })
        } catch (error) {
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }

        export const getAllCategoriesFront = async(req,res) => {
        try {
            const categories = await categoryModel.find();

            return res.status(200).json({
                success: true,
                message: "Categories fetched successfully",
                data: categories
            })
        } catch (error) {
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }

    export const getCategoryById = async(req,res) => {
        try {
            const category = await categoryModel.findById(req.params.id);

            if(!category){
                return res.status(404).json({message: "Category not found"})
            }

            return res.status(200).json({
                success: true,
                message: "Category fetched successfully",
                data: category
            })
        } catch (error) {
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }

    export const getCategoryByIdFront = async(req,res) => {
        try {
            const category = await categoryModel.findById(req.params.id);

            if(!category){
                return res.status(404).json({message: "Category not found"})
            }

            return res.status(200).json({
                success: true,
                message: "Category fetched successfully",
                data: category
            })
        } catch (error) {
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }

    export const addCategory = async(req,res) => {
        try {
            const existingCategory = await categoryModel.findOne({category_name: req.body.category_name});
            if(existingCategory){
                return res.status(409).json({message: "Category already exists"})
            }

            const newCategory = await categoryModel.create({
                category_name: req.body.category_name,
                status: 1,
                entry_by: req.body.entry_by
            })

            return res.status(200).json({
                success: true,
                message: "Category added successfully",
                data: newCategory
            })

        } catch (error) {
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }

    export const updateCategory = async(req,res) => {
        try {
            const existingCategory = await categoryModel.findById(req.params.id);

            if(!existingCategory){
                return res.status(404).json({message: "Category not found"})
            }

            const updatedCategory = await categoryModel.findByIdAndUpdate(req.params.id, {
                $set: {
                    category_name: req.body.category_name || existingCategory.category_name,
                    status: req.body.status,
                    updated_by: req.body.updated_by
                }
            }, {new: true})

            return res.status(200).json({
                success: true,
                message: "Category updated successfully",
                data: updatedCategory
            })
        } catch (error) {
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }

    export const deleteCategory = async(req,res) => {
        try {
            const existingCategory = await categoryModel.findById(req.params.id);

            if(!existingCategory){
                return res.status(404).json({message: "Category not found"})
            }

            await categoryModel.findByIdAndDelete(req.params.id);

            return res.status(200).json({
                success: true,
                message: "Category deleted successfully"
            })
        } catch (error) {
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }
