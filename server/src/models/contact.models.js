import mongoose from 'mongoose';
const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        // unique: true,
    },
    phone: {
        type: String,
        required: true,
        // unique: true,
    },
    imageUrl: {
        type: String,
        // required: true,
    },
    owner: {
        ref: 'User',
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    }
}, { 
    timestamps: true
});

const Contact = mongoose.model('Contact', contactSchema);

export {Contact};