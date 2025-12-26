import express from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';

const route = express.Router();
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;


route.post('/user/signup',async (req,res) => {
    const {username,password} = req.body;

    const existingUser = await User.findOne({username});
    if(existingUser){
        return res.status(400).json({message:"User already exist"});
    }

    const hashedPass = await bcrypt.hash(password,10);
    const newUser = new User({username,password:hashedPass});

    await newUser.save();
    res.status(200).json({message:"registration of the user is successfull!"});
})

route.post("/user/login",async (req,res) =>{
    try {
        const {username , password} = req.body;

        const user = await User.findOne({username});
        if(!user){
            return res.status(400).json({message: "Invalid Credentials"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid Credentials"});
        }
        const token = jwt.sign({ id: user._id }, JWT_SECRET !, { expiresIn: "1h" });
        res.status(200).json({token});

    }catch(err){
        res.status(500).json({ message: "Server Error" , error : err });
        
    }
})

export default route;
