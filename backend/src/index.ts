import express from "express";
import { connectDB } from "./db/db";
import dotenv from 'dotenv';
import authRoute from "./Routes/auth";
import fetchRoute from "./Routes/fetchPatientdetails";
import predictRoute from "./Routes/predict";
import addRoute from "./Routes/addPatientDetails";
import cors from 'cors';

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

//Getting the routes
app.use('/auth/',authRoute);
app.use('/patient/',predictRoute);
app.use('/patient/',fetchRoute);
app.use('/patient/',addRoute);

connectDB().then(() =>{
    app.listen(3000 ,() =>{
        console.log("Server is up at port 3000");
    })
})

