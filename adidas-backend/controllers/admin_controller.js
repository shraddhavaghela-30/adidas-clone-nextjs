    import { adminModel } from "../models/admin_model.js";
    import bcrypt from 'bcrypt'
    import jwt from 'jsonwebtoken'

    export const getAllAdmins = async (req, res) => {
        try {
            const admins = await adminModel.find();

            return res.status(200).json({
                success: true,
                message: "Admins fetched successfully",
                data: admins
            })
        } catch (error) {
            res.status(500).json({ message: "Server Error", error: error.message })
        }
    }

    export const getAdminById = async (req, res) => {
        try {
            const admin = await adminModel.findById(req.params.id);

            if (!admin) {
                return res.status(404).json({ message: "Admin not found" })
            }

            return res.status(200).json({
                success: true,
                message: "Admin fetched successfully",
                data: admin
            })
        } catch (error) {
            res.status(500).json({ message: "Server Error", error: error.message })
        }
    }


    export const getAdminByPhone = async(req, res) => {
        try{
    
            const{mobile_no, password} = req.body
            const admin = await adminModel.findOne({mobile_no: mobile_no});
    
            if(!admin){
                return res.status(404).json({message: "Admin not found"})
            }
            const hashedPassword = await bcrypt.hash(password, 10)
            await adminModel.updateOne(
                { mobile_no },
                {
                    $set: {
                        password: hashedPassword
                    }
                }
            );
    
            return res.status(200).json({
                success: true,
                message: "Admin updated successfully",
                data: admin
            })
        }catch(error){
            res.status(500).json({message: "Server Error", error: error.message})
        }
    }

    export const addAdmin = async (req, res) => {
        try {
            const existingAdmin = await adminModel.findOne({ email: req.body.email });

            if (existingAdmin) {
                return res.status(409).json({ message: "Email already exists" })
            }
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            const admin = await adminModel.create({
                file: req.file ? req.file.filename : null,
                name: req.body.name,
                mobile_no: req.body.mobile_no,
                email: req.body.email,
                password: hashedPassword || null,
                city: req.body.city,
                state: req.body.state,
                address: req.body.address,
                entry_by: req.body.entry_by 
            })

            return res.status(200).json({
                success: true,
                message: "Admin added successfully",
                data: admin
            })
        } catch (error) {
            res.status(500).json({ success: false, message: error.message })
        }
    }

    export const loginAdmin = async (req, res) => {
        try {
            const admin = await adminModel.findOne({ email: req.body.email })

            if (!admin) {
                return res.status(404).json({ message: "Admin not found" })
            }
            const isMatch = await bcrypt.compare(req.body.password, admin.password);
            if(!isMatch){
                return res.status(401).json({ message: "Invalid password" })
            } else {
                const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '7d' })
                return res.status(200).json({
                    success: true,
                    message: "Login successful",
                    data: admin,
                    token: token
                })
            }
        } catch (error) {
            return res.status(500).json({ message: "Server Error", error: error.message })
        }
    }

    export const updateAdmin = async (req, res) => {
        try {
            const existing = await adminModel.findById(req.params.id);

            if (!existing) {
                return res.status(404).json({ message: "Admin not found" })
            }
            let isMatch;
            if(req.body.oldPwd){
                isMatch = await bcrypt.compare(req.body.oldPwd, existing.password)
                if(!isMatch){
                    return res.status(400).json({message: "Invalid old password"})
                }
            }

            console.log("BODY:", req.body);
            console.log("OLD PASSWORD:", req.body.oldPwd);
            console.log("HASH PASSWORD:", existing.password);
            console.log("MATCH:", isMatch);

            const updated = await adminModel.findByIdAndUpdate(req.params.id, {
                $set: {
                    file: req.file ? req.file.filename : existing.file,
                    name: req.body.name || existing.name,
                    mobile_no: req.body.mobile_no || existing.mobile_no,
                    email: req.body.email || existing.email,
                    password: req.body.password && await bcrypt.hash(req.body.password, 10) || existing.password,
                    city: req.body.city || existing.city,
                    state: req.body.state || existing.state,
                    address: req.body.address || existing.address,
                    updated_by: req.body.updated_by
                }
            }, { new: true })

            return res.status(200).json({
                success: true,
                message: "Admin updated successfully",
                data: updated
            })
        } catch (error) {
            res.status(500).json({ message: "Server Error", error: error.message })
        }
    }

    export const deleteAdmin = async (req, res) => {
        try {
            const existing = await adminModel.findById(req.params.id);

            if (!existing) {
                return res.status(404).json({ message: "Admin not found" })
            }

            await adminModel.findByIdAndDelete(req.params.id);

            return res.status(200).json({
                success: true,
                message: "Admin deleted successfully"
            })
        } catch (error) {
            res.status(500).json({ message: "Server Error", error: error.message })
        }
    }
export const adminResetPassword = async (req, res) => {

  try {

    const admin = await adminModel.findOne({
     mobile_no : req.body.mobile_no
    });

    if (!admin) {

      return res.status(404).json({
        success: false,
        message: "Admin not found"
      });

    }

    const hashedPassword =
      await bcrypt.hash(req.body.password, 10);

    admin.password = hashedPassword;

    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully"
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};