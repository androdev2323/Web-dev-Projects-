import express, { json } from "express";
const app = express();
import { connect } from 'mongoose';
import { default as AdminRouter } from "./Routes/AdminRoutes.js";
import { default as UserRouter } from "./Routes/UserRoutes.js";
import dotenv from "dotenv";
dotenv.config();


const MONGO_URI = process.env.MONGO_URI;
connect(MONGO_URI).then(() => console.log('MongoDB connected successfully'))

app.use(express.json());
app.use("/admin",AdminRouter)
app.use("/user",UserRouter)
app.listen(80,()=>{
    console.log("Server is started")
})