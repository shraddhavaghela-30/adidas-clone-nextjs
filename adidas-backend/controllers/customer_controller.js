import { customerModel } from "../models/customer_model.js";
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";
import { sendMail } from "../middleware/mailfunction.js";

export const getAllCustomers = async(req, res) => {
    try{
        const customers = await customerModel.find();

        return res.status(200).json({
            success: true,
            message: "Customers fetched successfully",
            data: customers
        })
    }catch(error){
        res.status(500).json({message: "Server Error", error: error.message})
    }
}

export const getCustomerById = async(req, res) => {
    try{
        const customer = await customerModel.findById(req.params.id);

        if(!customer){
            return res.status(404).json({message: "Customer not found"})
        }

        return res.status(200).json({
            success: true,
            message: "Customer fetched successfully",
            data: customer
        })
    }catch(error){
        res.status(500).json({message: "Server Error", error: error.message})
    }
}

export const getCustomerByEmail = async(req, res) => {
    try{

        const{email, password} = req.body
        const customer = await customerModel.findOne({email: email});

        if(!customer){
            return res.status(404).json({message: "Customer not found"})
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        await customerModel.updateOne(
            { email },
            {
                $set: {
                    password: hashedPassword
                }
            }
        );

        return res.status(200).json({
            success: true,
            message: "Customer updated successfully",
            data: customer
        })
    }catch(error){
        res.status(500).json({message: "Server Error", error: error.message})
    }
}

export const addCustomer = async(req, res) => {
    try{
        const existingCustomer = await customerModel.findOne({email: req.body.email});

        if(existingCustomer){
            return res.status(409).json({message: "Email already exists"})
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const customer = await customerModel.create({
            name: req.body.name,
            email: req.body.email,
            mobile_no: req.body.mobile_no,
            password: hashedPassword,
            city: req.body.city,
            state: req.body.state,
            address: req.body.address,
            entry_by: req.body.update_by
        })

        await sendMail(customer.email, customer.name);

        return res.status(200).json({
            success: true,
            message: "Customer added successfully",
            data: customer
        })
    }catch(error){
        res.status(500).json({message: "Server Error", error: error.message})
    }
}

export const loginCustomer = async(req, res) => {
    try{
        const customer = await customerModel.findOne({email: req.body.email});

        if(!customer){
            return res.status(404).json({message: "Email not found"})
        }

        const isMatch = await bcrypt.compare(req.body.password, customer.password);

        if(!isMatch){
            return res.status(401).json({message: "Invalid password"})
        }
       else{
         const token = jwt.sign({ id: customer._id, email: customer.email }, process.env.JWT_SECRET, { expiresIn: '7d' })
        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: customer,
            token: token
        })
       }
    }catch(error){
        res.status(500).json({message: "Server Error", error: error.message})
    }
}

export const updateCustomer = async(req, res) => {
    try{
        const existingCustomer = await customerModel.findById(req.params.id);

        if(!existingCustomer){
            return res.status(404).json({message: "Customer not found"})
        }

        const isMatch = await bcrypt.compare(req.body.currentPassword, existingCustomer.password)
        if(!isMatch){
            return res.status(401).json({message: "Invalid current password"})
        }

        const updatedCustomer = await customerModel.findByIdAndUpdate(req.params.id, {
            $set: {
                name: req.body.name || existingCustomer.name,
                email: req.body.email || existingCustomer.email,
                mobile_no: req.body.mobile_no || existingCustomer.mobile_no,
                password: req.body.password && await bcrypt.hash(req.body.password, 10) || existingCustomer.password,
                city: req.body.city || existingCustomer.city,
                state: req.body.state || existingCustomer.state,
                address: req.body.address || existingCustomer.address,
                updated_by: req.body.update_by || existingCustomer.updated_by
            }
        }, {new: true})

        return res.status(200).json({
            success: true,
            message: "Customer updated successfully",
            data: updatedCustomer
        })
    }catch(error){
        res.status(500).json({message: "Server Error", error: error.message})
    }
}

export const deleteCustomer = async(req, res) => {
    try{
        const existingCustomer = await customerModel.findById(req.params.id);

        if(!existingCustomer){
            return res.status(404).json({message: "Customer not found"})
        }

        await customerModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Customer deleted successfully"
        })
    }catch(error){
        res.status(500).json({message: "Server Error", error: error.message})
    }
}