import Fest from '../models/Fest.js';

// @desc    Create a new Fest
// @access  Private/Organizer
export const createFest = async (req, res) => {
    try {
        const {
            title,
            institution,
            category,
            date,
            location,
            color,
            description,
            events
        } = req.body;

        const fest = await Fest.create({
            organizer: req.user._id,
            title,
            institution,
            category,
            date,
            location,
            color,
            description,
            events: events || []
        });

        res.status(201).json(fest);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error handling Fest Creation' });
    }
};

// @desc    Get all Fests
// @access  Public
export const getAllFests = async (req, res) => {
    try {
        const fests = await Fest.find({}).sort({ createdAt: -1 });
        res.json(fests);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching fests' });
    }
};

// @desc    Get Fests by Organizer
// @access  Private/Organizer
export const getOrganizerFests = async (req, res) => {
    try {
        const fests = await Fest.find({ organizer: req.user._id });
        res.json(fests);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching your fests' });
    }
};

// @desc    Delete a Fest
// @access  Private/Organizer
export const deleteFest = async (req, res) => {
    try {
        const fest = await Fest.findById(req.params.id);

        if (!fest) {
            return res.status(404).json({ message: 'Fest not found' });
        }

        if (fest.organizer.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to delete this Fest' });
        }

        await fest.deleteOne();
        res.json({ message: 'Fest removed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error deleting Fest' });
    }
};
