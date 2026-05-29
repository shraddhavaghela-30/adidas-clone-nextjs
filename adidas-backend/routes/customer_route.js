import express from 'express';
import {verifyToken} from '../middleware/authMiddleware.js'
import {
    getAllCustomers,
    getCustomerById,
    getCustomerByEmail,
    addCustomer,
    loginCustomer,
    updateCustomer,
    deleteCustomer
} from '../controllers/customer_controller.js';

const customer_route = express.Router();

customer_route.get('/', verifyToken, getAllCustomers);
customer_route.get('/:id', getCustomerById);
customer_route.put('/email/:email', getCustomerByEmail);
customer_route.post('/', addCustomer);
customer_route.post('/login', loginCustomer);
customer_route.put('/:id', verifyToken, updateCustomer);
customer_route.delete('/:id', deleteCustomer);

export default customer_route;