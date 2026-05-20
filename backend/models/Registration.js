import mongoose from 'mongoose';

const RegistrationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    festName: {
        type: String,
        required: true,
    },
    eventName: {
        type: String,
        required: true,
    },
    teamName: {
        type: String,
        required: true,
    },
    teamMembers: [
        {
            name: { type: String, required: true }
        }
    ],
    contactEmail: {
        type: String,
        required: true,
    },
    contactPhone: {
        type: String,
        required: true,
    },
    transactionId: {
        type: String,
    },
    isFree: {
        type: Boolean,
        default: false,
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'completed'],
        default: 'pending',
    }
}, { timestamps: true });

const Registration = mongoose.model('Registration', RegistrationSchema);
export default Registration;
