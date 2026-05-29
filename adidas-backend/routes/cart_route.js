import express from 'express'
import { verifyToken } from '../middleware/authMiddleware.js'
import { upload } from '../middleware/multercode.js'
import { 
    getCartByCustomer,
    getCartItem,
    getCartItems,
    addCartItem,
    updateCart,
    deleteCartItem,
    clearCart 
} from '../controllers/cart_controller.js'

const cart_route = express.Router()

cart_route.get("/", verifyToken, getCartItems)
cart_route.get("/:id", getCartItem)
cart_route.get("/customer/:customer_id", verifyToken, getCartByCustomer)
cart_route.post("/", upload.single("file"), verifyToken, addCartItem)
cart_route.put("/:id",upload.single("file"), verifyToken, updateCart)
cart_route.delete("/:id", verifyToken, deleteCartItem)
cart_route.delete("/customer/:customer_id", clearCart)

export default cart_route
