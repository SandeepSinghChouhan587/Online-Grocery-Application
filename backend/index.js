const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv')
const connectDB  = require('./config/connectDB');
const connectCloudinary = require('./config/cloudinary');
const userRouter = require('./routes/user.routes');
const sellerRouter = require('./routes/seller.routes');
const productRouter = require('./routes/product.routes');
const cartRouter = require('./routes/cart.routes');
const orderRouter = require('./routes/order.routes');
const addressRouter = require('./routes/address.routes');

dotenv.config();

const app = express();

connectDB();
connectCloudinary();

const allowedOrigins = ['http://localhost:5173']

//middlware
app.use(express.json());
app.use(cors({ origin: allowedOrigins, credentials: true}));
app.use(cookieParser());

app.use('/api/user',userRouter);
app.use('/api/seller',sellerRouter);
app.use('/api/product',productRouter);
app.use('/api/cart',cartRouter);
app.use('/api/order',orderRouter);
app.use('/api/address',addressRouter);

app.get('/',(req,res)=>{
    res.send('Home Page')
})

const PORT = process.env.PORT || 4000;  

app.listen(PORT,()=>{
    console.log(`listening at http://localhost:${PORT} `)
});