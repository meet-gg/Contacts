import jwt from "jsonwebtoken";
import { asyncHandler } from "../config/asyncHandler.js";
import { ApiError } from "../config/ApiError.js";
import { User } from "../models/user.models.js";


export const verifyJWT = asyncHandler(async(req,res,next)=>{
    try {
        const token=req.cookies?.accessToken || req.header
        ("Authorization")?.replace("Bearer ","")
        // console.log(req.cookies)
        if(!token){
            throw new ApiError(400,"Unauthorized request")
        }
    
        const decodeToken=jwt.verify(token,process.env.JWT_SECRET)
    
        const user=await User.findById(decodeToken?.id)
        .select("-password -refreshToken")

        if(!user){
            throw new ApiError(401,"Invalid Access Token")
        }
        req.user=user;
        next();
    } catch (error) {
        throw new ApiError(401,error?.message || "Invalid access token")
    }
})