import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
    addAboutOne,
    getAboutOneById,
    deleteAboutOne,
    editAboutOne,
    getAboutOne,
    getAboutOneFront
} from "../controllers/about_one_controller.js";
import { upload } from "../middleware/multercode.js";

const aboutOneroute = express.Router();

aboutOneroute.get('/', verifyToken, getAboutOne);
aboutOneroute.get('/public', getAboutOneFront);
aboutOneroute.get('/:id',verifyToken, getAboutOneById);
aboutOneroute.post('/', verifyToken, upload.single('file'), addAboutOne);
aboutOneroute.put('/:id', verifyToken, upload.single('file'), editAboutOne);
aboutOneroute.delete('/:id', deleteAboutOne);

export default aboutOneroute;