import React from 'react';
import { Music, Mail, Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';

function Footer() {
    return (
        <footer className="border-t border-zinc-800 bg-[#09090b] pt-16 pb-8 mt-auto relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[100px] bg-[#00e5ff] opacity-[0.02] blur-[80px] pointer-events-none"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Logo & About */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2.5 mb-6">
                            <div className="w-10 h-10 bg-[#00e5ff] rounded-xl flex items-center justify-center transform -rotate-6 shadow-[0_0_15px_rgba(0,229,255,0.3)]">
                                <Music className="text-black" size={20} />
                            </div>
                            <span className="text-xl font-extrabold text-white tracking-tight">BookMyFest</span>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                            Your ultimate destination to discover and register for the most exciting college fests and events happening across India.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e5ff] hover:border-[#00e5ff]/50 transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e5ff] hover:border-[#00e5ff]/50 transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e5ff] hover:border-[#00e5ff]/50 transition-colors">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#00e5ff] hover:border-[#00e5ff]/50 transition-colors">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Home</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Browse Fests</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Host an Event</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">About Us</a></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Categories</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Tech Hackathons</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Cultural Festivals</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Music Concerts</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Sports Meets</a></li>
                        </ul>
                    </div>

                    {/* Support/Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Support</h4>
                        <ul className="space-y-4 mb-6">
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Help Center</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-zinc-400 hover:text-[#00e5ff] text-sm font-medium transition-colors">Privacy Policy</a></li>
                        </ul>
                        <div className="flex items-center gap-2 text-zinc-400 text-sm">
                            <Mail size={16} />
                            <span>support@bookmyfest.com</span>
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-zinc-500 text-sm font-medium">
                        &copy; {new Date().getFullYear()} BookMyFest. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-zinc-600 text-xs">Made with 🤍 in India</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
