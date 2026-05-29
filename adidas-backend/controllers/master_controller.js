    import mongoose from "mongoose";
    import { masterModel } from "../models/master_model.js";
    import { trnModel } from '../models/trn_model.js'
    import { productModel } from "../models/product_model.js";
    import { customerModel } from "../models/customer_model.js";

    export const getAllMaster = async (req, res) => {
        try {
            const master = await masterModel.find().populate("customer_id", "name mobile_no email city state address");
            return res.status(200).json({ message: "Master fetched successfully", data: master });
        } catch (error) {
            return res.status(500).json({ message: "Failed to fetch master", error: error.message });
        }
    }

    export const getMasterById = async (req, res) => {
        try {
            const master = await masterModel.findById(req.params.id);
            if (!master) {
                return res.status(404).json({ message: 'Master not found' });
            }
            return res.status(200).json({ message: "Master fetched successfully", data: master });
        } catch (error) {
            return res.status(500).json({ message: "Failed to fetch master", error: error.message });
        }
    }

    export const getMasterByCustomerId = async (req, res) => {
        try {
            const master = await masterModel.find({ customer_id: req.params.customer_id })
            if (!master) {
                return res.status(404).json({ message: 'Master not found' });
            }
            return res.status(200).json({ message: "Master fetched successfully", data: master });
        } catch (error) {
            return res.status(500).json({ message: "Failed to fetch master", error: error.message });
        }
    }

    export const addMaster = async (req, res) => {
        try {
            const customerExists = await customerModel.findById(req.body.customer_id);
            if (!customerExists) {
                return res.status(400).json({ message: 'Invalid customer_id — customer not found' });
            }
            const order = await masterModel.create({
                customer_id: req.body.customer_id,
                order_date: req.body.order_date,
                total_items: req.body.total_items,
                amount: req.body.amount,
                discount: req.body.discount,
                coupons: req.body.coupons,
                delivery_charges: req.body.delivery_charges,
                total_amount: req.body.total_amount,
                total_discount: req.body.total_discount,
            });
            return res.status(201).json({ message: "Master added successfully", data: order });
        } catch (error) {
            return res.status(500).json({ message: "Failed to add master", error: error.message });
        }
    }

    export const getMaster = async (req, res) => {
        try {
            const master = await masterModel.findById(req.params.id);
            if (!master) {
                return res.status(404).json({ message: 'Master not found' });
            }
            return res.status(200).json({ message: "Master fetched successfully", data: master });
        } catch (error) {
            return res.status(500).json({ message: "Failed to fetch master", error: error.message });
        }
    }

    export const updateMaster = async (req, res) => {
        try {
            const customerExists = await customerModel.findById(req.body.customer_id);
            if (!customerExists) {
                return res.status(400).json({ message: 'Invalid customer_id — customer not found' });
            }
            const master = await masterModel.findByIdAndUpdate(req.params.id, {
                $set: {
                customer_id: req.body.customer_id || customerExists.customer_id,
                order_date: req.body.order_date || customerExists.order_date,
                total_items: req.body.total_items || customerExists.total_items,
                amount: req.body.amount || customerExists.amount,
                discount: req.body.discount || customerExists.discount,
                coupons: req.body.coupons || customerExists.coupons,
                delivery_charges: req.body.delivery_charges || customerExists.delivery_charges,
                total_amount: req.body.total_amount || customerExists.total_amount,
                total_discount: req.body.total_discount || customerExists.total_discount,
                } 
            }, { new: true });
            if (!master) {
                return res.status(404).json({ message: 'Master not found' });
            }
            return res.status(200).json({ message: "Master updated successfully", data: master });
        } catch (error) {
            return res.status(500).json({ message: "Failed to update master", error: error.message });
        }
    }

    export const deleteMaster = async (req, res) => {
        try {
            const master = await masterModel.findByIdAndDelete(req.params.id);
            if (!master) {
                return res.status(404).json({ message: 'Master not found' });
            }
            return res.status(200).json({ message: "Master deleted successfully" });
        } catch (error) {
            return res.status(500).json({ message: "Failed to delete master", error: error.message });
        }
    }

    export const placeOrder = async (req, res) => {
    try {

        // ================= REQUEST DATA =================

        const {
            customer_id,
            discount = 0,
            coupons = 0,
            delivery_charges = 0,
            products
        } = req.body;

        // ================= VALIDATION =================

        if (!customer_id) {
            return res.status(400).json({
                success: false,
                message: "customer_id is required"
            });
        }

        if (!products || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Products are required"
            });
        }

        // ================= CUSTOMER CHECK =================

        const customerExists = await customerModel.findById(customer_id);

        if (!customerExists) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        // ================= VARIABLES =================

        let total_items = 0;

        let amount = 0;

        const trnData = [];

        // ================= PRODUCT LOOP =================

        for (const item of products) {

            const product = await productModel.findById(item.product_id);

            // product exists or not

            if (!product) {

                return res.status(404).json({
                    success: false,
                    message: `Product not found: ${item.product_id}`
                });

            }

            // calculate product total

            const itemTotal =
                product.price * item.quantity;

            // total quantity

            total_items += item.quantity;

            // total amount

            amount += itemTotal;

            // prepare trn data

            trnData.push({

                product_id: item.product_id,

                price: product.price,

                quantity: item.quantity

            });

        }

        // ================= FINAL CALCULATIONS =================

        const total_discount =
            Number(discount) + Number(coupons);

        const total_amount =
            amount -
            total_discount +
            Number(delivery_charges);

        // ================= MASTER INSERT =================

        const master = await masterModel.create({

            customer_id,

            customer_name: customerExists.name,

            customer_email: customerExists.email,

            customer_phone: customerExists.mobile_no,

            customer_address: customerExists.address,

            order_date: new Date(),

            total_items,

            amount,

            discount,

            coupons,

            delivery_charges,

            total_discount,

            total_amount

        });

        // ================= MASTER ID =================

        const master_id = master._id;

        // ================= FINAL TRN DATA =================

        const finalTrnData = trnData.map((item) => ({

            ...item,

            master_id

        }));

        // ================= TRN INSERT =================

        const insertedTrn = await trnModel.insertMany(finalTrnData);

        // ================= SUCCESS RESPONSE =================

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            data: {
                master: {
                    master_id,
                    customer_id,
                    total_items,
                    amount,
                    discount,
                    coupons,
                    delivery_charges,
                    total_discount,
                    total_amount
                },
                items: insertedTrn
            }
        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};