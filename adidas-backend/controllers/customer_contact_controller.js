import { customerContact } from "../models/customer_contact_model.js";

export const addCustomerContact = async (req, res) => {
    try {
        const customer_contact = await customerContact.create({
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            email: req.body.email,
            phone: req.body.phone,
            message: req.body.message,
            entry_by: req.body.entry_by
        });
        res.status(201).json({success:true,message:"Customer contact added successfully",result:customer_contact});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const getAllCustomerContacts = async (req, res) => {
    try {
        const customerContacts = await customerContact.find();
        res.status(200).json({success:true,message:"Customer contacts fetched successfully",result:customerContacts});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

export const getCustomerContactById = async (req, res) => {
    try {
        const customerContact = await customerContact.findById(req.params.id);

        if(!customerContact){
            return res.status(404).json({success:false,message:"Customer contact not found"});
        }
        res.status(200).json({success:true,message:"Customer contact fetched successfully",result:customerContact});
    }catch(error){
        res.status(500).json({success:false,message:error.message});
    }
}

