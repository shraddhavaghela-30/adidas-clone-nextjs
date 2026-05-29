import express from "express";
import {verifyToken} from '../middleware/authMiddleware.js'
import {
    addContact,
    getContactById,
    editContact,
    deleteContact,
    getAllContacts
} from "../controllers/contact_controller.js";

const contact_route = express.Router();

contact_route.post("/",verifyToken,addContact);
contact_route.get("/", getAllContacts);
contact_route.get("/:contactId",verifyToken,getContactById);
contact_route.put("/:contactId",verifyToken,editContact);
contact_route.delete("/:contactId",deleteContact);

export default contact_route;