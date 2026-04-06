import { Request,Response,NextFunction } from "express";
export const isAuth =(req:any,res:Response,next:NextFunction)=>{
    if(!req.session.userId)
    {
        return res.status(401).json({message:"Unauthorized"});
    }
    req.user = {id: req.session.userId};
    next();
};