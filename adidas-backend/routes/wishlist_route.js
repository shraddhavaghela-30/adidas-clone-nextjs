import express from 'express'
import { verifyToken } from '../middleware/authMiddleware.js'
import {
    getWishlistItem,
    getWishlists,
    getWishlistByCustomer,
    addWishlistItem,
    updateWishlistItem,
    deleteWishlistItem,
    clearWishlist
} from '../controllers/wishlist_controller.js'
import { upload } from '../middleware/multercode.js'

const wishlist_route = express.Router()

wishlist_route.get('/:id', getWishlistItem)
wishlist_route.get('/', verifyToken, getWishlists)
wishlist_route.get('/customer/:customer_id', verifyToken, getWishlistByCustomer)
wishlist_route.post('/', upload.single('file'), verifyToken, addWishlistItem)
wishlist_route.put('/:id', upload.single('file'), verifyToken, updateWishlistItem)
wishlist_route.delete('/:id', verifyToken, deleteWishlistItem)
wishlist_route.delete('/customer/:customer_id', clearWishlist)

export default wishlist_route