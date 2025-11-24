import {User} from '../models/user.models.js';
import { asyncHandler } from '../config/asyncHandler.js';
import { ApiError } from '../config/ApiError.js';
import { ApiResponse } from '../config/ApiResponse.js';
import { Contact } from '../models/contact.models.js';
import mongoose from 'mongoose';

const registerUser = asyncHandler(async (req, res) => {
    const {name, email, password,confirmPassword} = req.body;
    if(password !== confirmPassword){
        throw new ApiError(400, "Password and Confirm Password do not match");
    }
    const existingUser = await User.findOne({email});
    if(existingUser){
        throw new ApiError(400, `User with this email : ${email} already exists`);
    }
    
    const user = await User.create({name, email, password});
    const createdUser = await User.findById(user._id).select("-password");
    if(!createdUser){
        throw new ApiError(500, "Unable to register user");
    }

    return res.status(201).json(
        new ApiResponse(201, createdUser, "User registered successfully")
    );
});

const loginUser = asyncHandler( async (req, res) => {
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        throw new ApiError(404, "User not found with this email");
    }
    const isMatch = await user.isPasswordMatch(password);
    if(!isMatch){
        throw new ApiError(400, "Invalid credentials");
    }
    const accessToken = await user.generateAccessToken();
    const loggedInUser = await User.findById(user._id).select("-password");
    const Options = {
        httpOnly: true,
    };

    return res.status(200)
    .cookie('accessToken', accessToken, Options)
    .json(
        new ApiResponse(200, {user: loggedInUser, accessToken}, "User logged in successfully")
    );
});

const logoutUser = asyncHandler(async (req, res) => {
    res.clearCookie('accessToken');
    return res
    .status(200)
    .json(new ApiResponse(200, "User logged out successfully", "User logged out successfully"));
});

const CurrentUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select("-password");
    if(!user){
        throw new ApiError(404, "User not found");
    }   
    return res
    .status(200)
    .json(new ApiResponse(200, user, "User fetched successfully"));
});

const getAllContacts = asyncHandler(async (req, res) => {
    if (!req.user || !req.user._id) {
        throw new ApiError(401, "Unauthorized");
    }
    const ownerId = req.user._id;
    
    const contacts = await Contact.find({ owner: ownerId });
    
    if(!contacts){
        return res.status(200).json(new ApiResponse(200, [], "No contacts found"));
    }
    return res
    .status(200)
    .json(new ApiResponse(200, contacts, "Contacts fetched successfully"));
});

export {registerUser, loginUser, logoutUser, CurrentUser, getAllContacts};