import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
    name: { type: String, required: true },
    time: { type: String, required: true },
    venue: { type: String, required: true },
    price: { type: String, required: true },
    type: { type: String, required: true }
});

const FestSchema = new mongoose.Schema({
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    title: { type: String, required: true },
    institution: { type: String, required: true },
    category: { type: String, required: true },
    date: { type: String, required: true },
    location: { type: String, required: true },
    color: { type: String, required: true },
    description: { type: String, required: true },
    bgClass: { type: String, default: 'bg-zinc-800' },
    overlayClass: { type: String, default: 'bg-black/50' },
    gradient: { type: String, default: 'bg-gradient-to-br from-zinc-800 to-black' },
    events: [EventSchema],
}, { timestamps: true });

const Fest = mongoose.model('Fest', FestSchema);
export default Fest;
