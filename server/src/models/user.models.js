import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },  
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    contacts: [{
        ref: 'Contact',
        type: mongoose.Schema.Types.ObjectId,
    }],
}, { timestamps: true });

userSchema.pre("save",async function(next) {
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password,10);
    // next();
})

userSchema.methods.isPasswordMatch = async function (password) {
    return await bcrypt.compare(password, this.password);
}

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        { id: this._id, email: this.email }
        , process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRY,
    });
}

const User = mongoose.model('User', userSchema);

export {User};