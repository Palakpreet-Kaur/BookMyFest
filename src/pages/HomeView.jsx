import React from 'react';
import { Sparkles, Calendar, MapPin, ChevronLeft, ChevronRight, Search } from 'lucide-react';

function HomeView({
    featuredFests,
    currentSlide,
    handlePrev,
    handleNext,
    setCurrentSlide,
    setSelectedFest,
    activeFilter,
    setActiveFilter,
    filterCategories,
    filteredTrendingFests,
    searchQuery
}) {
    const currentFest = featuredFests && featuredFests.length > 0 ? featuredFests[currentSlide] : null;

    if (!currentFest) return <div className="min-h-screen bg-[#09090b] text-white p-10">Loading...</div>;

    return (
        <main className="relative flex-1">
            {/* Background glow effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-[#00e5ff] opacity-[0.03] blur-[120px] rounded-full pointer-events-none"></div>

            {/* Hero Section */}
            <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col items-center text-center animate-in fade-in duration-500">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-sm font-medium mb-8">
                    <Sparkles className="h-4 w-4 text-[#00e5ff]" />
                    <span className="text-zinc-300">Discover 200+ College Fests</span>
                </div>

                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6">
                    <span className="block text-white mb-2">Your Gateway to</span>
                    <span className="block text-[#00e5ff] drop-shadow-[0_0_15px_rgba(0,229,255,0.3)]">Campus Experiences</span>
                </h1>

                <p className="mt-4 text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto font-medium leading-relaxed">
                    Find and register for the hottest college festivals, hackathons, dance competitions, and cultural events happening across India.
                </p>
            </section>

            {/* Featured Fests Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-700">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold tracking-tight text-white">Featured Fests</h2>
                </div>

                <div
                    className="relative group w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 transition-all duration-500 cursor-pointer"
                    onClick={() => setSelectedFest(currentFest)}
                >
                    <div className="relative w-full aspect-[21/9] sm:aspect-[24/9] md:aspect-[3/1] bg-zinc-800/50">
                        {currentFest.image ? (
                            <img src={currentFest.image} alt={currentFest.title} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                        ) : (
                            <>
                                <div className={`absolute inset-0 transition-colors duration-700 ${currentFest.bgClass}`}></div>
                                <div className={`absolute inset-0 transition-opacity duration-700 ${currentFest.overlayClass}`}></div>
                            </>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent"></div>

                        <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end z-20">
                            <style dangerouslySetInnerHTML={{
                                __html: `
                @keyframes slideUpFade {
                  from { opacity: 0; transform: translateY(10px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-up-fade { animation: slideUpFade 0.5s ease-out forwards; }
              `}} />

                            <div key={currentSlide} className="animate-slide-up-fade flex flex-col justify-end w-full h-full">
                                <div className="mb-4">
                                    <span
                                        className="px-3 py-1 text-xs font-semibold rounded-full bg-opacity-10 backdrop-blur-sm"
                                        style={{ backgroundColor: `${currentFest.color}22`, color: currentFest.color, border: `1px solid ${currentFest.color}33` }}
                                    >
                                        {currentFest.category}
                                    </span>
                                </div>

                                <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">{currentFest.title}</h3>
                                <p className="text-lg text-zinc-300 font-medium mb-4">{currentFest.institution}</p>

                                <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-6">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} className="text-zinc-500" />
                                        <span>{currentFest.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin size={16} className="text-zinc-500" />
                                        <span>{currentFest.location}</span>
                                    </div>
                                </div>

                                <button
                                    className="w-max px-6 py-2.5 text-black font-semibold rounded-full transition-all hover:scale-105 active:scale-95"
                                    style={{ backgroundColor: currentFest.color, boxShadow: `0 0 15px ${currentFest.color}44` }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedFest(currentFest);
                                    }}
                                >
                                    View Details
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-zinc-700/50 flex items-center justify-center text-white hover:bg-black/80 transition-transform active:scale-90 z-30"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); handleNext(); }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-zinc-700/50 flex items-center justify-center text-white hover:bg-black/80 transition-transform active:scale-90 z-30"
                        >
                            <ChevronRight size={20} />
                        </button>

                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30">
                            {featuredFests.map((fest, index) => (
                                <button
                                    key={index}
                                    onClick={(e) => { e.stopPropagation(); setCurrentSlide(index); }}
                                    className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${index === currentSlide ? "w-6" : "w-1.5 bg-zinc-600 hover:bg-zinc-500"}`}
                                    style={index === currentSlide ? { backgroundColor: fest.color, boxShadow: `0 0 8px ${fest.color}88` } : {}}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Trending Fests Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-12 animate-in fade-in duration-700">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <h2 className="text-2xl font-bold tracking-tight text-white">Trending Fests</h2>
                    <div className="flex flex-wrap items-center gap-3">
                        {filterCategories.map((cat) => (
                            <button
                                key={cat.name}
                                onClick={() => setActiveFilter(cat.name)}
                                className={`px-5 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors border ${activeFilter === cat.name
                                    ? `bg-[#00e5ff] text-black border-transparent font-semibold`
                                    : `bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700`}`}
                            >
                                {cat.icon} {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {filteredTrendingFests.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 animate-in fade-in duration-500">
                        {filteredTrendingFests.map((fest, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedFest(fest)}
                                className="group relative rounded-[20px] overflow-hidden bg-zinc-900 border border-zinc-800 transition-all hover:border-zinc-700 hover:shadow-2xl flex flex-col h-[400px] cursor-pointer"
                                style={{ '--hover-shadow-color': `${fest.color}11` }}
                            >
                                <div className="relative h-48 sm:h-[55%] w-full bg-zinc-800 shrink-0 overflow-hidden">
                                    {fest.image ? (
                                        <img src={fest.image} alt={fest.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" />
                                    ) : (
                                        <>
                                            <div className={`absolute inset-0 ${fest.gradient} group-hover:scale-105 transition-transform duration-700`}></div>
                                            {fest.overlay && <div className={`absolute inset-0 ${fest.overlay}`}></div>}
                                        </>
                                    )}
                                    <div className="absolute top-4 right-4 z-20">
                                        <span
                                            className="px-3 py-1 text-xs font-semibold rounded-full bg-opacity-10 backdrop-blur-sm"
                                            style={{ backgroundColor: `${fest.color}22`, color: fest.color }}
                                        >
                                            {fest.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-5 flex-1 flex flex-col justify-between z-10 bg-zinc-900">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1 transition-colors">{fest.title}</h3>
                                        <p className="text-zinc-400 text-sm font-medium mb-4">{fest.institution}</p>
                                        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
                                            <div className="flex items-center gap-1.5"><Calendar size={14} /><span>{fest.date}</span></div>
                                            <div className="flex items-center gap-1.5"><MapPin size={14} /><span>{fest.location}</span></div>
                                        </div>
                                    </div>
                                    <button
                                        className="w-max px-4 py-1.5 mt-4 text-xs font-semibold rounded-full transition-colors border"
                                        style={{ backgroundColor: `${fest.color}11`, color: fest.color, borderColor: `${fest.color}33` }}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 mt-8 animate-in fade-in duration-500">
                        <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-500 mb-4 border border-zinc-800">
                            <Search size={28} />
                        </div>
                        <h3 className="text-lg font-semibold text-zinc-300 mb-1">No fests found</h3>
                        <p className="text-zinc-500 text-sm text-center max-w-sm">
                            {searchQuery ? `No fests match "${searchQuery}"` : "Try selecting a different category."}
                        </p>
                    </div>
                )}
            </section>
        </main>
    );
}

export default HomeView;
