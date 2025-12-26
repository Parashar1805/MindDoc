import mongoose from "mongoose";

const uri = "mongodb://localhost:27017/minddoc"

export async function connectDB(){
    try{
        await mongoose.connect(uri);
        console.log("Successfully connected to the database");
    }catch(error){
        console.log("Failed to connect to the database");
        console.log(error);
    }

}