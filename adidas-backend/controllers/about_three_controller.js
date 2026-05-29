import { about_three } from "../models/about_three_model.js";

export const getAboutThree = async (req, res) => {
    try {
        const about_three_data = await about_three.find()
        if (!about_three_data) {
            return res.status(404).json({ message: "About three not found" })
        }
        res.status(200).json({ message: "About three fetched successfully", result: about_three_data })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getAboutThreeFront = async (req, res) => {
    try {
        const about_three_data = await about_three.find()
        if (!about_three_data) {
            return res.status(404).json({ message: "About three not found" })
        }
        res.status(200).json({ message: "About three fetched successfully", result: about_three_data })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getSingleAboutThree = async(req,res)=>{
    try{
        const about_three_data = await about_three.findById(req.params.id)
        if(!about_three_data){
            return res.status(404).json({ message: "About three not found" })
        }
        res.status(200).json({ message: "About three fetched successfully", result: about_three_data })
    }catch(error){
        res.status(500).json({ message: error.message })
    }
}

export const addAboutThree = async(req,res)=>{
    try{
        const about_three_data = await about_three.create({
            file: req.file ? req.file.filename : null,
            heading: req.body.heading,
            description: req.body.description,
            btn_text: req.body.btn_text
        })
        res.status(200).json({ message: "About three added successfully", result: about_three_data })
    }catch(error){
        res.status(500).json({ message: error.message })
    }
}

export const editAboutThree = async(req,res)=>{
    try{
        const existingAboutThree = await about_three.findById(req.params.id);
        if(!existingAboutThree){
            return res.status(404).json({ message: "About three not found" })
        }
        const updatedAboutThree = await about_three.findByIdAndUpdate(req.params.id, {
            file: req.file ? req.file.filename : existingAboutThree.file,
            heading: req.body.heading || existingAboutThree.heading,
            description: req.body.description || existingAboutThree.description,
            btn_text: req.body.btn_text || existingAboutThree.btn_text
        }, {new: true})
        res.status(200).json({ message: "About three updated successfully", result: updatedAboutThree })
    }catch(error){
        res.status(500).json({ message: error.message })
    }
}

export const deleteAboutThree = async (req, res) => {
    try {
        const existingAboutThree = await about_three.findById(req.params.id);
        if (!existingAboutThree) {
            return res.status(404).json({ message: "About three not found" })
        }
        await about_three.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "About three deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}