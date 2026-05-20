import Registration from '../models/Registration.js';

// @desc    Register for an event
// @access  Private
export const createRegistration = async (req, res) => {
    try {
        const {
            festName,
            eventName,
            teamName,
            teamMembers,
            contactEmail,
            contactPhone,
            transactionId,
            isFree,
            paymentStatus
        } = req.body;

        const registration = await Registration.create({
            user: req.user._id,
            festName,
            eventName,
            teamName,
            teamMembers,
            contactEmail,
            contactPhone,
            transactionId,
            isFree,
            paymentStatus
        });

        res.status(201).json(registration);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error handling registration' });
    }
};

// @desc    Get user registrations
// @access  Private
export const getUserRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find({ user: req.user._id });
        res.json(registrations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching registrations' });
    }
};
