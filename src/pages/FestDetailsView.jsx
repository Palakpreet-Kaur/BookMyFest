import React from 'react';
import { ChevronLeft, Calendar, MapPin, Trophy } from 'lucide-react';

function FestDetailsView({ fest, onBack, onRegisterEvent }) {
    if (!fest) return null;

    return (
        <main className="relative flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full animate-in fade-in duration-500">
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-6 w-max"
            >
                <ChevronLeft size={16} />
                Back to fests
            </button>

            {/* Banner Container */}
            <div className="relative w-full aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 mb-12">
                {fest.image ? (
                    <img src={fest.image} alt={fest.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                ) : (
                    <>
                        <div className={`absolute inset-0 transition-colors duration-700 ${fest.gradient || fest.bgClass}`}></div>
                        {fest.overlay && <div className={`absolute inset-0 transition-opacity duration-700 ${fest.overlay}`}></div>}
                        {fest.overlayClass && <div className={`absolute inset-0 transition-opacity duration-700 ${fest.overlayClass}`}></div>}
                    </>
                )}

                {/* Darker gradients for high contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 md:via-[#09090b]/40 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/90 via-[#09090b]/40 to-transparent"></div>

                <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end z-20">
                    <div className="mb-4">
                        <span
                            className="px-3 py-1 text-xs font-semibold rounded-full bg-opacity-10 backdrop-blur-md"
                            style={{ backgroundColor: `${fest.color}22`, color: fest.color }}
                        >
                            {fest.category}
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-2 tracking-tight">{fest.title}</h1>
                    <p className="text-xl text-zinc-300 font-medium mb-8">{fest.institution}</p>

                    {/* Event Meta Badges on the Banner */}
                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                        <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-zinc-800/80 text-white">
                            <Calendar size={18} className="text-[#00e5ff]" />
                            <span>{fest.date}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-zinc-800/80 text-white">
                            <MapPin size={18} className="text-[#00e5ff]" />
                            <span>{fest.location}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-zinc-800/80 text-white">
                            <Trophy size={18} className="text-[#00e5ff]" />
                            <span>{fest.events?.length || 0} Events</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl space-y-12">
                {/* About Section */}
                <section className="animate-in slide-in-from-bottom-4 fade-in duration-500 delay-100 fill-mode-both">
                    <h2 className="text-2xl font-bold text-white mb-4">About</h2>
                    <p className="text-zinc-400 text-lg leading-relaxed font-normal">
                        {fest.about || "Join us for an unforgettable experience featuring the best talent, workshops, and competitions."}
                    </p>
                </section>

                {/* Events Section */}
                <section className="animate-in slide-in-from-bottom-4 fade-in duration-500 delay-200 fill-mode-both">
                    <h2 className="text-2xl font-bold text-white mb-6">Events</h2>
                    <div className="space-y-4">
                        {fest.events?.map((event, idx) => (
                            <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 rounded-[20px] bg-zinc-900/40 border border-zinc-800/70 hover:bg-zinc-900/80 hover:border-zinc-700 transition-all">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-white">{event.name}</h3>
                                        <span
                                            className="px-2.5 py-0.5 text-[10px] font-bold tracking-wider rounded-full backdrop-blur-md"
                                            style={{ backgroundColor: `${fest.color}22`, color: fest.color }}
                                        >
                                            {fest.category}
                                        </span>
                                    </div>
                                    <p className="text-zinc-400 text-sm mb-4 font-normal">{event.description}</p>

                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-500 font-medium">
                                        <div className="flex items-center gap-1.5"><Calendar size={14} /><span>{event.time}</span></div>
                                        <div className="flex items-center gap-1.5"><MapPin size={14} /><span>{event.venue}</span></div>
                                        <div className="flex items-center gap-1.5 font-semibold text-zinc-300">
                                            {event.price === 'Free' ? 'Free' : `₹ ${event.price}`}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => onRegisterEvent(event)}
                                    className="w-full sm:w-max px-6 py-2.5 bg-[#00e5ff] hover:bg-[#00c9e0] text-black font-semibold rounded-lg shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all active:scale-[0.98] shrink-0"
                                >
                                    Register
                                </button>
                            </div>
                        ))}

                        {(!fest.events || fest.events.length === 0) && (
                            <div className="p-8 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-[20px]">
                                <p>Events schedule to be announced soon.</p>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}

export default FestDetailsView;
