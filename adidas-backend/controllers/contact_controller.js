import { contact_model } from "../models/contact_model.js"

export const addContact = async (req, res) => {
    try {

        // check existing contact
        const existingContact = await contact_model.findOne();

        if (existingContact) {
            return res.status(400).json({
            success: false,
            message: "Contact already exists. Please update it."
        });
        }
        const contact = await contact_model.create({
            email1: req.body.email1,
            phone1: req.body.phone1,
            phone_desc: req.body.phone_desc,
            name: req.body.name,
            designation: req.body.designation,
            address: req.body.address,
            email2: req.body.email2,
            app_desc: req.body.app_desc,
            entry_by: req.body.entry_by || 0,
        });
        res.status(201).json({success:true,message:"Contact added successfully",result:contact});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const getAllContacts = async (req, res) => {
    try {
        const contact = await contact_model.findOne();
        if(!contact){
            return res.status(404).json({success:false,message:"Contact not found"});
        }
        res.status(200).json({success:true,message:"Contact fetched successfully",result:contact});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const getContactById = async (req, res) => {
    try {
        const contact = await contact_model.findById(req.params.contactId);
        if(!contact){
            return res.status(404).json({success:false,message:"Contact not found"});
        }
        res.status(200).json({success:true,message:"Contact fetched successfully",result:contact});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const editContact = async (req, res) => {
    try {
        const existingContact = await contact_model.findById(req.params.contactId);
        if(!existingContact){
            return res.status(404).json({success:false,message:"Contact not found"});
        }
        const contact = await contact_model.findByIdAndUpdate(req.params.contactId,
            {
            email1: req.body.email1 || existingContact.email1,
            phone1: req.body.phone1 || existingContact.phone1,
            phone_desc: req.body.phone_desc || existingContact.phone_desc,
            name: req.body.name || existingContact.name,
            designation: req.body.designation || existingContact.designation,
            address: req.body.address || existingContact.address,
            email2: req.body.email2 || existingContact.email2,
            app_desc: req.body.app_desc || existingContact.app_desc,
            update_by: req.body.update_by || 0
            },{new:true});
        res.status(200).json({success:true,message:"Contact updated successfully",result:contact});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const deleteContact = async (req, res) => {
    try {
        const existingContact = await contact_model.findById(req.params.contactId);
        if(!existingContact){
            return res.status(404).json({success:false,message:"Contact not found"});
        }
        const contact = await contact_model.findByIdAndDelete(req.params.contactId);
        res.status(200).json({success:true,message:"Contact deleted successfully",result:contact});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}
