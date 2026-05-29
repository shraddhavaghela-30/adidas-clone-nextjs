import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
    getAllMaster,
    getMasterById,
    getMasterByCustomerId,
    addMaster,
    updateMaster,
    deleteMaster,
    placeOrder
} from "../controllers/master_controller.js";
const master_route = express.Router();

master_route.get("/", verifyToken, getAllMaster);
master_route.get("/:id", getMasterById);
master_route.get("/customer/:customer_id", getMasterByCustomerId);
master_route.post("/", addMaster);
master_route.put("/:id", updateMaster);
master_route.delete("/:id", deleteMaster);
master_route.post("/place-order", verifyToken, placeOrder);

export default master_route;