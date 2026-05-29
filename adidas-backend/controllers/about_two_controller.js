import { about_two } from "../models/about_two_model.js";

export const getAboutTwo = async(req,res)=>{
    try{
        const about_two_data = await about_two.find()
        if(!about_two_data){
            return res.status(404).json({message: "About two not found"})
        }

        const result = about_two_data.map((item) => ({
            ...item.toObject(),
            description: JSON.parse(item.description || '[]')
        }));
        res.status(200).json({message: "About two fetched successfully", data: result})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

export const getAboutTwoFront = async(req,res)=>{
    try{
        const about_two_data = await about_two.find()
        if(!about_two_data){
            return res.status(404).json({message: "About two not found"})
        }

        const result = about_two_data.map((item) => ({
            ...item.toObject(),
            description: JSON.parse(item.description || '[]')
        }));
        res.status(200).json({message: "About two fetched successfully", data: result})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

export const getAboutTwoById = async(req,res)=>{
    try{
        const about_two_data = await about_two.findById(req.params.id)
        if(!about_two_data){
            return res.status(404).json({message: "About two not found"})
        }

        const result = {...about_two_data.toObject(), description:JSON.parse(about_two_data.description || '[]')}
        res.status(200).json({message: "About two fetched successfully", result:result})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

export const addAboutTwo = async(req,res)=>{
    try{
        const about_two_data = await about_two.create({
            heading: req.body.heading,
            description: req.body.description,
            file: req.file ? req.file.filename : null
        })

        const result = {...about_two_data.toObject(), description:JSON.parse(about_two_data.description || '[]')}
        
        res.status(200).json({message: "About two added successfully", result:result})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

export const editAboutTwo = async(req,res)=>{
    try{
        const existingAboutTwo = await about_two.findById(req.params.id);
        if(!existingAboutTwo){
            return res.status(404).json({message: "About two not found"})
        }

        const updatedAboutTwo = await about_two.findByIdAndUpdate(req.params.id, {
            heading: req.body.heading || existingAboutTwo.heading,
            description: req.body.description || existingAboutTwo.description,
            file: req.file ? req.file.filename : existingAboutTwo.file
        }, {new: true})

        const result = {...updatedAboutTwo.toObject(), description:JSON.parse(updatedAboutTwo.description || '[]')}

        res.status(200).json({message: "About two updated successfully", result:result})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

export const deleteAboutTwo = async (req, res) => {
    try {
        const deletedAboutTwo = await about_two.findByIdAndDelete(req.params.id);

        if (!deletedAboutTwo) {
            return res.status(404).json({ message: "About two not found" });
        }

        res.status(200).json({ message: "About two deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


