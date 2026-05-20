import React from 'react';
import { Music, Search, User, ShieldAlert } from 'lucide-react';

function Navbar({ showAuth, showDashboard, user, onHome, onDashboard, onAuth, onLogout, onDeleteAccount, searchQuery, onSearchChange, searchResults, onResultSelect }) {
    return (
        <nav className="border-b border-zinc-800/50 bg-[#09090b]/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 relative">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={onHome}>
                        <div className="bg-[#00e5ff] text-black p-1.5 rounded-lg">
                            <Music size={20} />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-white">BookMyFest</span>
                    </div>

                    {/* Search Bar - Hidden on very small screens, centered on large */}
                    <div className="hidden md:flex flex-1 justify-center px-8 relative">
                        <div className="relative w-full max-w-lg">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-zinc-400" />
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-zinc-800 rounded-full bg-zinc-900/50 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] sm:text-sm transition-all"
                                placeholder="Search fests, colleges, events..."
                            />

                            {searchQuery.trim().length > 0 && (
                                <div className="absolute left-0 right-0 mt-2 bg-[#09090b] border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-50">
                                    {searchResults.length > 0 ? (
                                        <div className="divide-y divide-zinc-800">
                                            {searchResults.slice(0, 5).map((fest, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => onResultSelect(fest)}
                                                    className="w-full text-left px-4 py-3 hover:bg-zinc-900 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between gap-3">
                                                        <div>
                                                            <p className="text-sm font-semibold text-white">{fest.title}</p>
                                                            <p className="text-xs text-zinc-500 truncate">{fest.institution} · {fest.category}</p>
                                                        </div>
                                                        <span className="text-xs text-zinc-400">{fest.location}</span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="px-4 py-3 text-sm text-zinc-400">No matching fests found.</div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Side Nav Links */}
                    <div className="flex items-center gap-6">
                        <button onClick={onHome} className={`transition-colors text-sm font-medium ${!showAuth && !showDashboard ? "text-white" : "text-zinc-400 hover:text-zinc-300"}`}>Home</button>
                        <button onClick={onDashboard} className={`hidden sm:block transition-colors text-sm font-medium ${showDashboard && !showAuth ? "text-white" : "text-zinc-400 hover:text-zinc-300"}`}>Dashboard</button>

                        {user ? (
                            <div className="relative group">
                                <button className="bg-zinc-900 border border-zinc-800 hover:border-[#00e5ff]/50 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                                    <div className="w-6 h-6 bg-[#00e5ff] text-black rounded-full flex items-center justify-center text-[10px] font-bold">
                                        {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                    </div>
                                    {user.name}
                                </button>

                                {/* Dropdown */}
                                <div className="absolute right-0 mt-2 w-48 bg-[#09090b] border border-zinc-800 rounded-xl py-2 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right group-hover:translate-y-0 translate-y-1 z-[60]">
                                    <div className="px-4 py-2 border-b border-zinc-800/50 mb-1">
                                        <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Account</p>
                                    </div>
                                    <button
                                        onClick={onLogout}
                                        className="w-full text-left px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2"
                                    >
                                        <User size={14} />
                                        Logout
                                    </button>
                                    <button
                                        onClick={onDeleteAccount}
                                        className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-colors flex items-center gap-2"
                                    >
                                        <ShieldAlert size={14} />
                                        Delete Account
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={onAuth}
                                className="bg-[#00e5ff] hover:bg-[#00c9e0] text-black px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(0,229,255,0.3)]"
                            >
                                <User size={16} />
                                Sign In
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
