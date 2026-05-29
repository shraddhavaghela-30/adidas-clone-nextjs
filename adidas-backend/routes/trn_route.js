import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
    addTrn,
    deleteTrn,
    getAllTrn,
    getTrnById,
    getTrnByMasterId,
    getTrnByProductId,
    updateTrn
} from "../controllers/trn_controller.js";

const trn_router = express.Router();

trn_router.get("/", verifyToken, getAllTrn);
trn_router.get("/:id", getTrnById);
trn_router.get("/master/:master_id", getTrnByMasterId);
trn_router.get("/product/:product_id", getTrnByProductId);
trn_router.post("/", addTrn);
trn_router.put("/:id", updateTrn);
trn_router.delete("/:id", deleteTrn);

export default trn_router;