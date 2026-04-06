import { Request,Response } from "express";
import User from "../models/Users.js";
import bcrypt from "bcrypt";

// Register
const register = async (req:Request,res:Response)=>{
    const {email,password}=req.body;
    const existing = await User.findOne({email});
    if(existing){
        return res.status(400).json({message:"user already exists"});

    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({email,password:hashedPassword});
    await newUser.save();
    res.status(201).json({message:"user created successfully"});

};
// Login    
const Login = async (req:Request,res:Response)=>{
    const{email,password}=req.body;
    const user = await User.findOne({email});
    if(!user)
    {
        return res.status(400).json({message:"Invalid credentials"});
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch)
    {
        return res.status(400).json({message:"Invalid credentials"});
    }

    req.session.userId = user._id;      
    res.json({message:"Login successful"});
};
// Logout
const logout = (req: Request, res: Response) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: "Logout failed" });
        }
        res.json({ message: "Logout successful" });
    });
};
export {register,Login,logout};