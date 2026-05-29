import express from 'express';
import {verifyToken} from '../middleware/authMiddleware.js'
import { upload } from '../middleware/multercode.js';
import {
    addProduct,
    deleteProduct,
    getAllProducts,
    getAllProductsFront,
    getProductById,
    getProductByIdFront,
    getProductsByCategory,
    updateProduct
 } from '../controllers/product_controller.js';

const product_route = express.Router();

product_route.get('/', verifyToken ,getAllProducts);
product_route.get('/public', getAllProductsFront);
product_route.get('/:id', verifyToken, getProductById);
product_route.get('/public/:id', getProductByIdFront);
product_route.get('/category/:category_id', getProductsByCategory);
product_route.post('/', upload.single('file'), verifyToken, addProduct);
product_route.put('/:id', upload.single('file'), verifyToken, updateProduct);
product_route.delete('/:id', verifyToken, deleteProduct);

export default product_route;