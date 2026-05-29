import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

import dotenv from "dotenv";
dotenv.config();


import admin_route from './routes/admin_route.js'
import customer_route from './routes/customer_route.js'
import category_route from './routes/category_route.js'
import product_route from './routes/product_route.js'
import master_route from './routes/master_route.js'
import trn_route from './routes/trn_route.js'
import cart_route from './routes/cart_route.js'
import wishlist_route from './routes/wishlist_route.js'
import about_two_route from './routes/about_two_route.js'
import aboutOneroute from './routes/about_one_route.js'
import about_three_route from './routes/about_three_route.js'
import contact_route from './routes/contact_route.js'
import customer_contact_route from './routes/customer_contact_route.js'
import connectDB from './db.js'

const app = express()
app.use(express.json())
app.use(cors())

app.use(
    helmet({
        crossOriginResourcePolicy: {
        policy: "cross-origin",
        },
    })
)

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    message: {
        success: false,
        message: 'Too many requests'
    },
    standardHeaders: true,
    legacyHeaders: false
})
app.use(limiter)

app.use('/images', express.static('images'))
app.use('/backend/admin', admin_route)
app.use('/backend/customer', customer_route)
app.use('/backend/category', category_route)
app.use('/backend/product', product_route)
app.use('/backend/master', master_route)
app.use('/backend/trn', trn_route)
app.use('/backend/cart', cart_route)
app.use('/backend/wishlist', wishlist_route)
app.use('/backend/about_two', about_two_route)
app.use('/backend/about_one', aboutOneroute)
app.use('/backend/about_three', about_three_route)
app.use('/backend/contact',contact_route)
app.use('/backend/customer_contact', customer_contact_route)
connectDB()
app.listen(8000, () => {
    console.log('Server is running on port 8000')
})