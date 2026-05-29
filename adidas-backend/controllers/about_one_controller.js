import { about_one } from "../models/about_one_model.js";

export const getAboutOne = async (req, res) => {
    try {
        const about_one_data = await about_one.find()
        if (!about_one_data) {
            return res.status(404).json({ message: "About one not found" })
        }
        res.status(200).json({ message: "About one fetched successfully", result: about_one_data })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getAboutOneFront = async (req, res) => {
    try {
        const about_one_data = await about_one.find()
        if (!about_one_data) {
            return res.status(404).json({ message: "About one not found" })
        }
        res.status(200).json({ message: "About one fetched successfully", result: about_one_data })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getAboutOneById = async (req, res) => {
    try {
        const about_one_data = await about_one.findById(req.params.id)
        if (!about_one_data) {
            return res.status(404).json({ message: "About one not found" })
        }
        res.status(200).json({ message: "About one fetched successfully", result: about_one_data })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const addAboutOne = async (req, res) => {
    try {
        const about_one_data = await about_one.create({
            file: req.file ? req.file.filename : null,
            heading: req.body.heading,
            btn_text: req.body.btn_text,
            description: req.body.description
        })
        res.status(200).json({ message: "About one added successfully", result: about_one_data })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const editAboutOne = async (req, res) => {
    try {
        const existingAboutOne = await about_one.findById(req.params.id);
        if (!existingAboutOne) {
            return res.status(404).json({ message: "About one not found" })
        }
        const updatedAboutOne = await about_one.findByIdAndUpdate(req.params.id, {
            file: req.file ? req.file.filename : existingAboutOne.image,
            heading: req.body.heading || existingAboutOne.heading,
            btn_text: req.body.btn_text || existingAboutOne.btn_text,
            description: req.body.description || existingAboutOne.description
        }, { new: true })
        res.status(200).json({ message: "About one updated successfully", result: updatedAboutOne })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const deleteAboutOne = async (req, res) => {
    try {
        const existingAboutOne = await about_one.findById(req.params.id);
        if (!existingAboutOne) {
            return res.status(404).json({ message: "About one not found" })
        }
        await about_one.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "About one deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
