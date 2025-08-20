import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { connectDB } from './src/db.js';
import productsRouter from './src/routes/products.js';
import cartRouter from './src/routes/cart.js';

const app = express();

const ORIGIN = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: ORIGIN,
  credentials: true
}));

app.get('/', (req,res)=> res.json({status:'ok', message:'Ecommerce Premium API'}));

app.use('/api/products', productsRouter);
app.use('/api/cart', cartRouter);

const PORT = process.env.PORT || 5000;

connectDB().then(()=>{
  app.listen(PORT, ()=>{
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}).catch(err=>{
  console.error('DB connection error:', err);
  process.exit(1);
});
