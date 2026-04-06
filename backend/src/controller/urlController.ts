import {Request,Response} from "express";
import Url from "../models/Url.js";
import { nanoid } from "nanoid";
// Create short url
const createShortUrl = async (req: any , res:Response)=>{ 
try{
const {originalUrl}=req.body;
const userId = req.user.id;

if(!originalUrl)
{
    return res.status(400).json({message: "Original url required"});
}
const count = await Url.countDocuments({userId});
if(count > 10)
{
  return res.status(400).json({message:"Limit excedded"});  
}
const shortid = nanoid(8);
const newUrl = new Url({
    originalUrl,
    shortUrl: shortid,
    userId
});
await newUrl.save();
res.json({shortUrl: `http://localhost:5000/api/url/${shortid}`});

}
catch(err){
    res.status(500).json({message:"Server error"});
}
};

// redirect
const redirecturl= async (req:Request,res:Response) =>{
    const{shortid}=req.params;
    const url = await Url.findOne({shortUrl: shortid as string});
    if(!url)
    {
        return res.status(404).json({message:"Url not found"});
    }
    res.redirect(url.originalUrl);

    
};

//get count
const getstats= async (req:any,res:Response)=>{
    const userId =req.user.id;
    const count = await Url.countDocuments({userId})
    res.json({totalUrls: count});
}

export {createShortUrl,redirecturl,getstats};