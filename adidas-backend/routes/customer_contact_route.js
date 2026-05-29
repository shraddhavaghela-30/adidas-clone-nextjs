import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { 
    addCustomerContact,
    getAllCustomerContacts,
    getCustomerContactById
} from "../controllers/customer_contact_controller.js";

const customer_contact_route = express.Router();

customer_contact_route.post("/", addCustomerContact);
customer_contact_route.get("/", verifyToken, getAllCustomerContacts);
customer_contact_route.get("/:id", getCustomerContactById);

export default customer_contact_route;