import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import 
{
    getAboutThree, 
    getAboutThreeFront,
    getSingleAboutThree,
    addAboutThree, 
    editAboutThree, 
    deleteAboutThree 
} from "../controllers/about_three_controller.js";
import {upload} from "../middleware/multercode.js";

const about_three_route = express.Router();

about_three_route.get("/", verifyToken, getAboutThree);
about_three_route.get("/public", getAboutThreeFront);
about_three_route.get("/:id", verifyToken, getSingleAboutThree);
about_three_route.post("/", verifyToken, upload.single("file"),addAboutThree);
about_three_route.put("/:id", verifyToken, upload.single("file"),editAboutThree);
about_three_route.delete("/:id", deleteAboutThree);

export default about_three_route;