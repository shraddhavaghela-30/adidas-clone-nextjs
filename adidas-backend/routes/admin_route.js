import express from 'express';
import {verifyToken} from '../middleware/authMiddleware.js';
import { upload } from '../middleware/multercode.js';
import {
    getAllAdmins,
    getAdminById,
    getAdminByPhone,
    addAdmin,
    loginAdmin,
    updateAdmin,
    deleteAdmin,
    adminResetPassword
} from '../controllers/admin_controller.js';

const admin_route = express.Router();

admin_route.get('/', verifyToken, getAllAdmins);
admin_route.post('/login', loginAdmin);
admin_route.put('/phone/:mobile_no', getAdminByPhone);
admin_route.get('/:id', verifyToken, getAdminById);
admin_route.post('/', verifyToken, upload.single("file"), addAdmin);
admin_route.put('/:id', verifyToken, upload.single("file"), updateAdmin);
admin_route.delete('/:id', verifyToken, deleteAdmin);
admin_route.post('/reset-password', adminResetPassword);

export default admin_route;