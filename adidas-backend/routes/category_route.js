import express from 'express'
import {verifyToken} from '../middleware/authMiddleware.js'
import {
    addCategory,
    getAllCategories,
    getAllCategoriesFront,
    getCategoryById,
    getCategoryByIdFront,
    updateCategory,
    deleteCategory
} from '../controllers/category_controller.js'

const category_route = express.Router()

category_route.get('/', verifyToken, getAllCategories)
category_route.get('/public', getAllCategoriesFront)
category_route.get('/:id', verifyToken, getCategoryById)
category_route.get('/public/:id', getCategoryByIdFront)
category_route.post('/', verifyToken, addCategory)
category_route.put('/:id', verifyToken, updateCategory)
category_route.delete('/:id', verifyToken, deleteCategory)

export default category_route