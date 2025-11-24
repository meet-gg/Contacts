import { Contact } from "../models/contact.models.js";
import { asyncHandler } from "../config/asyncHandler.js";
import { ApiResponse } from "../config/ApiResponse.js";
import { ApiError } from "../config/ApiError.js";
import { User } from "../models/user.models.js";
import { uploadonCloudinary } from "../config/cloudnary.js";

const createContact = asyncHandler(async (req, res) => {
    const { name, email, phone } = req.body;
    const ownerId = req.user._id;

    const existingContact = await Contact.findOne({ $or: [{ email }, { phone }] , owner: ownerId });
    console.log("existingContact:", existingContact);
    if (existingContact) {
        throw new ApiError(400, "Contact with this email or phone already exists");
    }
    // console.log("req.file:", req.file);
    const imageLocalPath=req.file?.path;
    if(!imageLocalPath){
        throw new ApiError(400,"image file is required");
    }
    const image = await uploadonCloudinary(imageLocalPath);
    // console.log("Uploaded image info:", image);
    if(!image){
        throw new ApiError(400,"image file is required");
    }

    const newContact = await Contact.create({
        name,
        email,
        phone,
        imageUrl: image.url,
        owner: ownerId
    });

    const contact = await Contact.findById(newContact._id);
    if (!contact) {
        throw new ApiError(500, "Unable to create contact");
    }

    // const owner = await User.findById(ownerId);
    // owner.contacts.push(contact._id);
    // await owner.save({validateBeforeSave:false});

    res
    .status(201)
    .json(new ApiResponse(201, contact, "Contact created successfully"));
});

const contactById = asyncHandler(async (req,res) => {
    const id = req.params.id;

    const contact = await Contact.findById(id);
    if (!contact) {
        throw new ApiError(404, "Contact not found");
    }
    res
    .status(200)
    .json(new ApiResponse(200, contact, "Contact retrieved"));
});

const updateContact = asyncHandler(async (req, res) => {
    const contactId = req.params.id;
    const { name, email, phone, removeImage } = req.body;
    const ownerId = req.user._id;

    const contact = await Contact.findById(contactId);
    if (!contact) {
        throw new ApiError(404, "Contact not found");
    }

    if (!contact.owner.equals(ownerId)) {
        throw new ApiError(403, "you don't own this contact");
    }

    if (email || phone) {
        const existedContact = await Contact.findOne({
            $or: [{ email }, { phone }],
            _id: { $ne: contactId },
            owner: ownerId
        });
        if (existedContact) {
            throw new ApiError(400, "Another contact with this email or phone already exists");
        }
    }

    let imageUrl = contact.imageUrl;
    if (req.file?.path) {
        const upload = await uploadonCloudinary(req.file.path);
        if (!upload) {
            throw new ApiError(400, "Failed to upload image");
        }
        imageUrl = upload.secure_url || upload.url;
    } else if (removeImage === "true" || removeImage === true) {
        imageUrl = null;
    }

    contact.name = name ?? contact.name;
    contact.email = email ?? contact.email;
    contact.phone = phone ?? contact.phone;
    contact.imageUrl = imageUrl;

    await contact.save({validateBeforeSave:false});

    res.status(200).json(new ApiResponse(200, contact, "Contact updated successfully"));
}); 

const deleteContact = asyncHandler(async (req, res) => {
    const contactId = req.params.id;
    const ownerId = req.user._id;
    const contact = await Contact.findById(contactId);
    if (!contact) {
        throw new ApiError(404, "Contact not found");
    }

    if (!contact.owner.equals(ownerId)) {
        throw new ApiError(403, "you don't own this contact");
    }

    await contact.deleteOne();

    res
    .status(200)
    .json(new ApiResponse(200, null, "Contact deleted successfully"));
});

export { createContact, contactById, updateContact, deleteContact };