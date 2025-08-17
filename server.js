import express from 'express';
import mongoose from 'mongoose';
import route from './routes/routes.js';
import dotenv from 'dotenv';

dotenv.config();

const app=express();
app.use(express.json());
const PORT=process.env.PORT || 5000;
const MONGO_URI=process.env.MONGO_URI;
mongoose.connect(MONGO_URI,{
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(()=>{
    console.log("Connected to MongoDB");
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch((error)=>{
    console.error("MongoDB connection error:", error);
}   );
app.use('/api/nifty',route);

app.get('/',(req,res)=>{
    res.send("Welcome to Nifty API");
})