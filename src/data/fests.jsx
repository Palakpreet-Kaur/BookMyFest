import React from 'react';
import { Music, Monitor, PersonStanding, Palette, Trophy } from 'lucide-react';

export const featuredFests = [
    {
        title: "HackMatrix",
        institution: "NIT Trichy",
        category: "Tech",
        date: "Apr 5-6, 2026",
        location: "Tiruchirappalli, Tamil Nadu",
        color: "#00e5ff",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
        bgClass: "bg-[#001420]",
        overlayClass: "bg-[linear-gradient(to_right,#00e5ff11_1px,transparent_1px),linear-gradient(to_bottom,#00e5ff11_1px,transparent_1px)] bg-[size:4rem_4rem]",
        icon: <Monitor size={16} />,
        about: "HackMatrix is a 36-hour hackathon that challenges participants to build innovative solutions. With mentorship from industry leaders, workshops on cutting-edge tech, and prizes worth 5 lakhs, this is where future startups are born.",
        events: [
            { name: "36-Hour Hackathon", description: "Build, innovate, and pitch your startup idea", time: "Apr 5, 10:00 AM", venue: "CS Block", price: "300" },
            { name: "AI/ML Workshop", description: "Hands-on workshop on building AI applications", time: "Apr 5, 2:00 PM", venue: "Seminar Hall", price: "150" },
            { name: "Demo Day & Awards", description: "Final presentations and prize distribution", time: "Apr 6, 4:00 PM", venue: "Main Hall", price: "Free" }
        ]
    },
    {
        title: "Rhythm 2026",
        institution: "IIT Bombay",
        category: "Dance",
        date: "Mar 15-18, 2026",
        location: "Mumbai, Maharashtra",
        color: "#ff5555",
        image: "https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=2070&auto=format&fit=crop",
        bgClass: "bg-[#1a0008]",
        overlayClass: "bg-[radial-gradient(circle_at_center,#ff555544,#0000_70%)]",
        icon: <PersonStanding size={16} />,
        about: "Rhythm is the ultimate dance festival bringing together the best dance crews from colleges worldwide.",
        events: [
            { name: "Group Dance Competition", description: "Showcase sync and choreography", time: "Mar 15, 5:00 PM", venue: "Main Stage", price: "500" },
            { name: "Solo Face-off", description: "1v1 freestyle battles", time: "Mar 16, 2:00 PM", venue: "Amphitheatre", price: "150" }
        ]
    },
    {
        title: "SoundWave",
        institution: "VIT Vellore",
        category: "Music",
        date: "Apr 12-13, 2026",
        location: "Vellore, Tamil Nadu",
        color: "#ff007f",
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop",
        bgClass: "bg-[#1a0010]",
        overlayClass: "bg-[radial-gradient(ellipse_at_top,#ff007f33,#0000_70%),radial-gradient(ellipse_at_bottom,#00e5ff33,#0000_70%)]",
        icon: <Music size={16} />,
        about: "SoundWave brings you two days of pure musical bliss with genres ranging from classical to heavy metal.",
        events: [
            { name: "Acoustic Evening", description: "Soulful unplugged sessions", time: "Apr 12, 6:00 PM", venue: "Library Lawns", price: "Free" },
            { name: "Rock Night", description: "Headbanging rock concert", time: "Apr 13, 8:00 PM", venue: "Main Grounds", price: "400" }
        ]
    }
];

export const trendingFests = [
    {
        title: "Resonance 2026",
        institution: "IIT Bombay",
        category: "Music",
        date: "Mar 15-17, 2026",
        location: "Mumbai, Maharashtra",
        color: "#00e5ff",
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2000&auto=format&fit=crop",
        gradient: "bg-[radial-gradient(ellipse_at_top,#ff007f33,#0000_70%),radial-gradient(ellipse_at_bottom,#00e5ff33,#0000_70%)]",
        about: "Resonance is the flagship music festival of IIT Bombay, featuring top artists from across the country. Three days of non-stop performances, DJ nights, battle of bands, and open mic sessions that bring the campus alive with rhythm and melody.",
        events: [
            { name: "Battle of Bands", description: "Campus bands compete for the ultimate title", time: "Mar 15, 6:00 PM", venue: "Main Auditorium", price: "200" },
            { name: "DJ Night ft. Nucleya", description: "EDM night with India's top DJ", time: "Mar 16, 9:00 PM", venue: "Open Air Theatre", price: "500" },
            { name: "Unplugged Session", description: "Acoustic performances and singer-songwriter showcase", time: "Mar 17, 4:00 PM", venue: "Amphitheatre", price: "Free" }
        ]
    },
    {
        title: "HackMatrix",
        institution: "NIT Trichy",
        category: "Tech",
        date: "Apr 5-6, 2026",
        location: "Tiruchirappalli, Tamil Nadu",
        color: "#00e5ff",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
        gradient: "bg-[#001420]",
        overlay: "bg-[linear-gradient(to_right,#00e5ff11_1px,transparent_1px),linear-gradient(to_bottom,#00e5ff11_1px,transparent_1px)] bg-[size:1rem_1rem]",
        about: "HackMatrix is a 36-hour hackathon that challenges participants to build innovative solutions. With mentorship from industry leaders, workshops on cutting-edge tech, and prizes worth 5 lakhs, this is where future startups are born.",
        events: [
            { name: "36-Hour Hackathon", description: "Build, innovate, and pitch your startup idea", time: "Apr 5, 10:00 AM", venue: "CS Block", price: "300" },
            { name: "AI/ML Workshop", description: "Hands-on workshop on building AI applications", time: "Apr 5, 2:00 PM", venue: "Seminar Hall", price: "150" },
            { name: "Demo Day & Awards", description: "Final presentations and prize distribution", time: "Apr 6, 4:00 PM", venue: "Main Hall", price: "Free" }
        ]
    },
    {
        title: "Nrityanjali",
        institution: "Delhi University",
        category: "Dance",
        date: "Feb 28 - Mar 1, 2026",
        location: "New Delhi",
        color: "#ff5555",
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=2069&auto=format&fit=crop",
        gradient: "bg-[radial-gradient(circle_at_center,#ff555544,#0000_70%)]",
        about: "Nrityanjali celebrates the art of dance in all its forms. From classical Bharatanatyam to contemporary hip-hop, this festival is a melting pot of movement, expression, and energy that draws the best dancers from colleges across India.",
        events: [
            { name: "Classical Dance Competition", description: "Solo and group classical dance performances", time: "Feb 28, 10:00 AM", venue: "Kamani Auditorium", price: "100" },
            { name: "Street Dance Battle", description: "Freestyle and crew battles", time: "Feb 28, 5:00 PM", venue: "Open Ground", price: "150" },
            { name: "Flash Mob Finale", description: "Grand finale with a mass flash mob performance", time: "Mar 1, 3:00 PM", venue: "Central Lawn", price: "Free" }
        ]
    },
    {
        title: "Sanskriti",
        institution: "BITS Pilani",
        category: "Cultural",
        date: "Mar 22-24, 2026",
        location: "Pilani, Rajasthan",
        color: "#ffaa00",
        image: "https://daijiworld.ap-south-1.linodeobjects.com/Linode/images3/christ100924_2.jpg",
        gradient: "bg-[linear-gradient(45deg,#ffaa0033,#0000_70%)]",
        about: "Sanskriti is the annual cultural extravaganza of BITS Pilani. Spanning three days, it features everything from theatrical performances to art exhibitions, literary debates, and fashion shows, making it one of the most diverse college fests in India.",
        events: [
            { name: "Nukkad Natak", description: "Street play competition on social themes", time: "Mar 22, 11:00 AM", venue: "Central Lawns", price: "Free" },
            { name: "Art Exhibition", description: "Showcase of student artwork and installations", time: "Mar 23, 10:00 AM", venue: "Design Studio", price: "50" },
            { name: "Fashion Show", description: "Themed fashion walk by college designers", time: "Mar 24, 7:00 PM", venue: "Main Auditorium", price: "200" }
        ]
    },
    {
        title: "SoundWave",
        institution: "VIT Vellore",
        category: "Music",
        date: "Apr 12-13, 2026",
        location: "Vellore, Tamil Nadu",
        color: "#00e5ff",
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop",
        gradient: "bg-[radial-gradient(circle_at_top,#00e5ff33,#0000_80%)]",
        about: "SoundWave brings two days of electrifying music to VIT Vellore. Featuring indie bands, Bollywood playback singers, and an epic EDM night, this fest is a must-visit for every music lover in the south.",
        events: [
            { name: "Indie Music Night", description: "Performances by top indie artists", time: "Apr 12, 6:00 PM", venue: "Anna Auditorium", price: "250" },
            { name: "Bollywood Night", description: "Sing along to your favorite Bollywood hits", time: "Apr 13, 7:00 PM", venue: "Open Air Stadium", price: "300" }
        ]
    },
    {
        title: "TechnoVerse",
        institution: "IIIT Hyderabad",
        category: "Tech",
        date: "Mar 8-10, 2026",
        location: "Hyderabad, Telangana",
        color: "#00e5ff",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop",
        gradient: "bg-[radial-gradient(ellipse_at_top_right,#00e5ff33,#0000_80%)]",
        about: "TechnoVerse is a three-day tech fest featuring robotics competitions, coding challenges, cybersecurity CTFs, and talks from tech industry leaders. Whether you are a coder, maker, or innovator, this fest has something for you.",
        events: [
            { name: "Robo Wars", description: "Build and battle your robots", time: "Mar 8, 11:00 AM", venue: "Tech Arena", price: "400" },
            { name: "CTF Challenge", description: "Capture the Flag cybersecurity competition", time: "Mar 9, 10:00 AM", venue: "Cyber Lab", price: "Free" },
            { name: "Startup Pitch", description: "Pitch your idea to real investors", time: "Mar 10, 2:00 PM", venue: "Innovation Hub", price: "100" }
        ]
    }
];

export const filterCategories = [
    { name: 'All', icon: null },
    { name: 'Music', icon: <Music size={16} /> },
    { name: 'Tech', icon: <Monitor size={16} /> },
    { name: 'Dance', icon: <PersonStanding size={16} /> },
    { name: 'Cultural', icon: <Palette size={16} /> },
    { name: 'Sports', icon: <Trophy size={16} /> },
];
