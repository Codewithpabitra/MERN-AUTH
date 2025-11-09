import express from "express";
import cors from 'cors';
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import autheRouter from "./routes/authroutes.js";
import userRouter from "./routes/userRoutes.js";


const app = express();
const port = process.env.PORT || 4000;
connectDB();

const allowedOrigins = ['http://localhost:5173'] // you can add anotehr URL also in this array 

app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: allowedOrigins, credentials: true}));

// API Endpoints 
app.get('/', (req,res) => {
    res.send('API Working');
})
app.use('/api/auth',autheRouter)
app.use('/api/user',userRouter)

app.listen(port, () => {
    console.log(`Server started on PORT: ${port}`);
})