import express from "express";
import {
    addAboutTwo,
    editAboutTwo, 
    getAboutTwo, 
    getAboutTwoById, 
    deleteAboutTwo,
    getAboutTwoFront
 } from "../controllers/about_two_controller.js";
import { upload } from "../middleware/multercode.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const about_two_route = express.Router();

about_two_route.get('/', verifyToken, getAboutTwo);
about_two_route.get('/public', getAboutTwoFront);
about_two_route.get('/:id', verifyToken, getAboutTwoById);
about_two_route.post('/', verifyToken, upload.single('file'), addAboutTwo);
about_two_route.put('/:id', verifyToken, upload.single('file'), editAboutTwo);
about_two_route.delete('/:id', deleteAboutTwo);

export default about_two_route;