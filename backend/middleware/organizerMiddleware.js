// @desc    Middleware to ensure user is an organizer
// @access  Private
export const isOrganizer = (req, res, next) => {
    if (req.user && req.user.role === 'organizer') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an organizer' });
    }
};
