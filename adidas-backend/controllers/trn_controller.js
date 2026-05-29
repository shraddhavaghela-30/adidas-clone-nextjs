import { trnModel } from "../models/trn_model.js";
import {productModel} from "../models/product_model.js";
import {masterModel} from "../models/master_model.js";

export const getAllTrn = async (req, res) => {
    try{
        const trns = await trnModel.find().populate("master_id product_id");
        return res.status(200).json({ message: "TRNs fetched successfully", data: trns });
    }catch(error){
        return res.status(500).json({ message: "Failed to fetch TRNs", error: error.message });
    }
}

export const getTrnById = async (req, res) => {
    try{
        const trn = await trnModel.findById(req.params.id).populate("master_id product_id");
        if(!trn){
            return res.status(404).json({ message: "TRN not found" });
        }
        return res.status(200).json({ message: "TRN fetched successfully", data: trn });
    }catch(error){
        return res.status(500).json({ message: "Failed to fetch TRN", error: error.message });
    }
}

export const getTrnByMasterId = async (req, res) => {
    try{
        const trn = await trnModel.find({master_id: req.params.master_id}).populate("product_id").populate("master_id");
        if(!trn){
            return res.status(404).json({ message: "TRN not found" });
        }
        return res.status(200).json({ message: "TRN fetched successfully", data: trn });
    }catch(error){
        return res.status(500).json({ message: "Failed to fetch TRN", error: error.message });
    }
}

export const getTrnByProductId = async (req, res) => {
    try{
        const trn = await trnModel.find({product_id: req.params.product_id}).populate("master_id product_id");
        if(!trn){
            return res.status(404).json({ message: "TRN not found" });
        }
        return res.status(200).json({ message: "TRN fetched successfully", data: trn });
    }catch(error){
        return res.status(500).json({ message: "Failed to fetch TRN", error: error.message });
    }
}

export const addTrn = async (req, res) => {
    try{
        const masterExists = await masterModel.findById(req.body.master_id);
        if(!masterExists){
            return res.status(404).json({ message: "Master not found" });
        }

        const price = await productModel.findById(req.body.product_id);
        if(!price){
            return res.status(404).json({ message: "Product not found" });
        }

        const trn = await trnModel.create({
            master_id: req.body.master_id,
            product_id: req.body.product_id,
            price: req.body.price,
            quantity: req.body.quantity
        });
        return res.status(200).json({ message: "TRN added successfully", data: trn });
    }catch(error){
        return res.status(500).json({ message: "Failed to add TRN", error: error.message });
    }
}

export const updateTrn = async (req, res) => {
    try{
        const trnExists = await trnModel.findById(req.params.id);
        if(!trnExists){
            return res.status(404).json({ message: "TRN not found" });
        }

        const trn = await trnModel.findByIdAndUpdate(req.params.id, {
            $set: {
                master_id: req.body.master_id || trnExists.master_id,
                product_id: req.body.product_id || trnExists.product_id,
                quantity: req.body.quantity || trnExists.quantity,
                price: req.body.price || trnExists.price
            }
        }, {new: true});
        return res.status(200).json({ message: "TRN updated successfully", data: trn });
    }catch(error){
        return res.status(500).json({ message: "Failed to update TRN", error: error.message });
    }
}

export const deleteTrn = async (req, res) => {
    try{
        const trn = await trnModel.findByIdAndDelete(req.params.id);
        if(!trn){
            return res.status(404).json({ message: "TRN not found" });
        }
        return res.status(200).json({ message: "TRN deleted successfully" });
    }catch(error){
        return res.status(500).json({ message: "Failed to delete TRN", error: error.message });
    }
}