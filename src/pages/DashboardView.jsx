import React, { useState, useEffect } from 'react';
import { LayoutDashboard, TicketCheck, Ticket, CalendarPlus, PlusCircle, Users, TrendingUp, AlertCircle, Loader2 } from 'lucide-react';

function DashboardView({ onNavigateHome }) {
    const [activeTab, setActiveTab] = useState('Overview');
    const [registrations, setRegistrations] = useState([]);
    const [isLoadingRegistrations, setIsLoadingRegistrations] = useState(false);
    const [errorRegistrations, setErrorRegistrations] = useState('');

    const [isSubmittingFest, setIsSubmittingFest] = useState(false);
    const [createFestSuccess, setCreateFestSuccess] = useState('');
    const [createFestError, setCreateFestError] = useState('');
    const [festForm, setFestForm] = useState({
        title: '', institution: '', category: 'Technology', date: '', 
        location: '', color: '#00e5ff', description: '',
        eventName: '', eventTime: '', eventVenue: '', eventPrice: 'Free', eventType: 'Competition'
    });

    const [myFests, setMyFests] = useState([]);
    const [isLoadingMyFests, setIsLoadingMyFests] = useState(false);
    const [errorMyFests, setErrorMyFests] = useState('');

    useEffect(() => {
        // Always try to fetch registrations on component mount to populate Overview count
        fetchRegistrations();

        const role = localStorage.getItem('role');
        if (role === 'organizer') {
            fetchMyFests();
        }
    }, []);

    const fetchMyFests = async () => {
        setIsLoadingMyFests(true);
        setErrorMyFests('');
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const res = await fetch('http://localhost:5000/api/fests/myfests', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!res.ok) throw new Error('Failed to fetch your fests');

            const data = await res.json();
            setMyFests(data);
        } catch (err) {
            setErrorMyFests(err.message);
        } finally {
            setIsLoadingMyFests(false);
        }
    };

    const handleDeleteFest = async (festId) => {
        if (!window.confirm('Are you sure you want to delete this festival? This cannot be undone.')) return;
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/fests/${festId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to delete fest');
            }
            setMyFests(prev => prev.filter(f => f._id !== festId));
        } catch (err) {
            alert(err.message);
        }
    };

    const fetchRegistrations = async () => {
        setIsLoadingRegistrations(true);
        setErrorRegistrations('');
        try {
            const token = localStorage.getItem('token');
            if (!token) throw new Error('Not logged in. Please log in to view dashboard data.');

            const res = await fetch('http://localhost:5000/api/registrations', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!res.ok) throw new Error('Failed to fetch registrations');

            const data = await res.json();
            setRegistrations(data);
        } catch (err) {
            setErrorRegistrations(err.message);
        } finally {
            setIsLoadingRegistrations(false);
        }
    };

    const handleCreateFest = async (e) => {
        e.preventDefault();
        setIsSubmittingFest(true);
        setCreateFestError('');
        setCreateFestSuccess('');
        
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/fests', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: festForm.title,
                    institution: festForm.institution,
                    category: festForm.category,
                    date: festForm.date,
                    location: festForm.location,
                    color: festForm.color,
                    description: festForm.description,
                    events: [{
                        name: festForm.eventName,
                        time: festForm.eventTime,
                        venue: festForm.eventVenue,
                        price: festForm.eventPrice,
                        type: festForm.eventType
                    }]
                })
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to create Fest');
            }

            setCreateFestSuccess('Your fest has been published successfully!');
            setFestForm({
                title: '', institution: '', category: 'Technology', date: '', 
                location: '', color: '#00e5ff', description: '',
                eventName: '', eventTime: '', eventVenue: '', eventPrice: 'Free', eventType: 'Competition'
            });
            fetchMyFests(); // Refresh data!
            setTimeout(() => setCreateFestSuccess(''), 5000);
        } catch (err) {
            setCreateFestError(err.message);
        } finally {
            setIsSubmittingFest(false);
        }
    };

    const userRole = localStorage.getItem('role') || 'student';

    const sidebarLinks = [
        { name: 'Overview', icon: <LayoutDashboard size={18} /> },
        { name: 'My Registrations', icon: <TicketCheck size={18} /> },
        { name: 'My Fests', icon: <CalendarPlus size={18} /> },
    ];

    if (userRole === 'organizer') {
        sidebarLinks.push({ name: 'Create Fest', icon: <PlusCircle size={18} /> });
    }

    const upcomingEvents = [
        { name: 'Battle of Bands', fest: 'Resonance 2026', date: 'Mar 15-17, 2026', status: 'Confirmed', statusColor: 'text-green-500 bg-green-500/10' },
        { name: 'Classical Dance Competition', fest: 'Nrityanjali', date: 'Feb 28 - Mar 1, 2026', status: 'Pending', statusColor: 'text-yellow-500 bg-yellow-500/10' },
        { name: 'Robo Wars', fest: 'TechnoVerse', date: 'Mar 8-10, 2026', status: 'Confirmed', statusColor: 'text-green-500 bg-green-500/10' },
    ];

    return (
        <div className="flex-1 flex w-full animate-in fade-in duration-500">

            {/* Sidebar */}
            <div className="w-64 shrink-0 border-r border-zinc-800 bg-[#09090b] flex flex-col py-6">
                <nav className="flex-1 px-4 space-y-2">
                    {sidebarLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => setActiveTab(link.name)}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all ${activeTab === link.name
                                ? 'bg-[#00e5ff]/10 text-[#00e5ff] shadow-[inset_0_0_20px_rgba(0,229,255,0.05)]'
                                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                                }`}
                        >
                            {link.icon}
                            {link.name}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8 sm:p-12 max-w-7xl overflow-y-auto">

                {activeTab === 'Overview' && (
                    <>
                        {/* Header */}
                        <div className="mb-10 animate-in slide-in-from-bottom-4 fade-in duration-500 delay-100">
                            <h1 className="text-2xl font-bold text-white mb-2">Overview</h1>
                            <p className="text-zinc-400 text-sm">Quick snapshot of your BookMyFest activity</p>
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-in slide-in-from-bottom-4 fade-in duration-500 delay-150">

                            <div className="bg-[#09090b] border border-zinc-800 rounded-2xl p-6 shadow-sm hover:border-zinc-700 transition-colors cursor-pointer" onClick={() => setActiveTab('My Registrations')}>
                                <div className="w-10 h-10 rounded-full bg-[#00e5ff]/10 flex items-center justify-center mb-4 border border-[#00e5ff]/20">
                                    <TicketCheck className="text-[#00e5ff]" size={20} />
                                </div>
                                <h3 className="text-3xl font-extrabold text-white mb-1">{registrations.length}</h3>
                                <p className="text-zinc-500 text-sm font-medium">Registrations</p>
                            </div>

                            <div className="bg-[#09090b] border border-zinc-800 rounded-2xl p-6 shadow-sm hover:border-zinc-700 transition-colors">
                                <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center mb-4 border border-purple-500/20">
                                    <CalendarPlus className="text-purple-400" size={20} />
                                </div>
                                <h3 className="text-3xl font-extrabold text-white mb-1">{myFests.length}</h3>
                                <p className="text-zinc-500 text-sm font-medium">Organized</p>
                            </div>

                            <div className="bg-[#09090b] border border-zinc-800 rounded-2xl p-6 shadow-sm hover:border-zinc-700 transition-colors">
                                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center mb-4 border border-green-500/20">
                                    <Users className="text-green-400" size={20} />
                                </div>
                                <h3 className="text-3xl font-extrabold text-white mb-1">0</h3>
                                <p className="text-zinc-500 text-sm font-medium">Total Attendees</p>
                            </div>

                            <div className="bg-[#09090b] border border-zinc-800 rounded-2xl p-6 shadow-sm hover:border-zinc-700 transition-colors">
                                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center mb-4 border border-yellow-500/20">
                                    <TrendingUp className="text-yellow-400" size={20} />
                                </div>
                                <h3 className="text-3xl font-extrabold text-white mb-1">1</h3>
                                <p className="text-zinc-500 text-sm font-medium">Active Fests</p>
                            </div>

                        </div>

                        {/* Upcoming Events List */}
                        <div className="animate-in slide-in-from-bottom-4 fade-in duration-500 delay-200">
                            <h2 className="text-lg font-bold text-white mb-6">Upcoming Events</h2>
                            <div className="space-y-4">
                                {upcomingEvents.map((event, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-5 rounded-2xl bg-[#09090b] border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all cursor-pointer">
                                        <div>
                                            <h4 className="text-white font-semibold mb-1">{event.name}</h4>
                                            <p className="text-zinc-500 text-xs font-medium">{event.fest} - {event.date}</p>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${event.statusColor}`}>
                                            {event.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'My Registrations' && (
                    <div className="animate-in slide-in-from-right-4 fade-in duration-500">
                        <div className="mb-10">
                            <h1 className="text-2xl font-bold text-white mb-2">My Registrations</h1>
                            <p className="text-zinc-400 text-sm">View all the events your team has successfully signed up for.</p>
                        </div>

                        {isLoadingRegistrations ? (
                            <div className="flex justify-center py-20">
                                <Loader2 className="animate-spin text-[#00e5ff]" size={40} />
                            </div>
                        ) : errorRegistrations ? (
                            <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-2xl flex items-center gap-3 text-red-500">
                                <AlertCircle size={24} />
                                <p>{errorRegistrations}</p>
                            </div>
                        ) : registrations.length === 0 ? (
                            <div className="bg-[#09090b] border border-zinc-800 p-12 rounded-2xl flex flex-col items-center justify-center text-center">
                                <TicketCheck size={64} className="text-zinc-800 mb-6" />
                                <h3 className="text-xl font-bold text-white mb-2">No Registrations Yet</h3>
                                <p className="text-zinc-500">You haven't signed up for any events yet. Head back home to explore fests!</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {registrations.map(reg => (
                                    <div key={reg._id} className="bg-[#09090b] border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-all group relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${reg.paymentStatus === 'completed' ? 'bg-[#00e5ff]/10 text-[#00e5ff]' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                                {reg.paymentStatus}
                                            </span>
                                        </div>
                                        
                                        <p className="text-xs font-bold text-zinc-500 mb-2 tracking-wider uppercase">{reg.festName}</p>
                                        <h3 className="text-xl font-bold text-white mb-6 pr-20 line-clamp-2 leading-tight">{reg.eventName}</h3>
                                        
                                        <div className="space-y-3 pt-4 border-t border-zinc-800/80">
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-zinc-500 flex items-center gap-1.5"><Users size={14}/> Team Name</span>
                                                <span className="text-white font-medium">{reg.teamName}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-zinc-500">Members</span>
                                                <span className="text-white font-medium">{reg.teamMembers.length}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-zinc-500">Code</span>
                                                <span className="text-zinc-400 font-mono text-xs bg-zinc-900 px-2 py-0.5 rounded">{reg.transactionId || (reg._id.substring(0, 8))}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
                
                {activeTab === 'Create Fest' && userRole === 'organizer' && (
                    <div className="animate-in slide-in-from-right-4 fade-in duration-500 max-w-4xl">
                        <div className="mb-10">
                            <h1 className="text-2xl font-bold text-white mb-2">Create New Fest</h1>
                            <p className="text-zinc-400 text-sm">Set up your college festival and start accepting registrations.</p>
                        </div>
                        
                        {createFestSuccess && (
                            <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/50 text-green-500 font-medium">
                                {createFestSuccess}
                            </div>
                        )}
                        {createFestError && (
                            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-500 font-medium flex items-center gap-2">
                                <AlertCircle size={18} /> {createFestError}
                            </div>
                        )}

                        <form onSubmit={handleCreateFest} className="space-y-8 bg-[#09090b] border border-zinc-800 p-8 rounded-2xl">
                            
                            {/* General Details */}
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><CalendarPlus size={18} className="text-[#00e5ff]" /> General Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-zinc-300 mb-2">Fest Title*</label>
                                        <input type="text" required value={festForm.title} onChange={e => setFestForm({...festForm, title: e.target.value})} placeholder="e.g. TechnoVerse 2026" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00e5ff] transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-zinc-300 mb-2">Institution/College*</label>
                                        <input type="text" required value={festForm.institution} onChange={e => setFestForm({...festForm, institution: e.target.value})} placeholder="e.g. IIT Delhi" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00e5ff] transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-zinc-300 mb-2">Category*</label>
                                        <select required value={festForm.category} onChange={e => setFestForm({...festForm, category: e.target.value})} className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00e5ff] transition-all appearance-none cursor-pointer">
                                            <option value="Technology">Technology</option>
                                            <option value="Cultural">Cultural</option>
                                            <option value="Business">Business</option>
                                            <option value="Arts & Design">Arts & Design</option>
                                            <option value="Sports">Sports</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-zinc-300 mb-2">Date Frame*</label>
                                        <input type="text" required value={festForm.date} onChange={e => setFestForm({...festForm, date: e.target.value})} placeholder="e.g. Oct 15-18, 2026" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00e5ff] transition-all" />
                                    </div>
                                </div>
                            </div>

                            {/* Aesthetics */}
                            <div className="pt-6 border-t border-zinc-800/80">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><LayoutDashboard size={18} className="text-[#00e5ff]" /> Presentation</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-zinc-300 mb-2">Location/City*</label>
                                        <input type="text" required value={festForm.location} onChange={e => setFestForm({...festForm, location: e.target.value})} placeholder="e.g. New Delhi, NCR" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00e5ff] transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-zinc-300 mb-2">Theme Color* (Hex)</label>
                                        <div className="flex gap-3">
                                            <input type="color" value={festForm.color} onChange={e => setFestForm({...festForm, color: e.target.value})} className="h-11 w-11 rounded-lg border border-zinc-800 cursor-pointer bg-[#18181b] p-1" />
                                            <input type="text" required value={festForm.color} onChange={e => setFestForm({...festForm, color: e.target.value})} className="flex-1 bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00e5ff] transition-all uppercase font-mono" />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-zinc-300 mb-2">Description*</label>
                                        <textarea required value={festForm.description} onChange={e => setFestForm({...festForm, description: e.target.value})} placeholder="Write a short pitch or description about your fest..." rows="3" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00e5ff] transition-all resize-none"></textarea>
                                    </div>
                                </div>
                            </div>

                            {/* Add Initial Event */}
                            <div className="pt-6 border-t border-zinc-800/80">
                                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><Ticket size={18} className="text-[#00e5ff]" /> Add Main Event</h3>
                                <p className="text-zinc-500 text-sm mb-4">Every fest needs at least one flagship event to accept team registrations.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-900 rounded-xl border border-zinc-800 p-5">
                                    <div>
                                        <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Event Name*</label>
                                        <input type="text" required value={festForm.eventName} onChange={e => setFestForm({...festForm, eventName: e.target.value})} placeholder="e.g. Hackathon Pro" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00e5ff]" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Event Time*</label>
                                        <input type="text" required value={festForm.eventTime} onChange={e => setFestForm({...festForm, eventTime: e.target.value})} placeholder="e.g. 10:00 AM - 6:00 PM" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00e5ff]" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Event Venue*</label>
                                        <input type="text" required value={festForm.eventVenue} onChange={e => setFestForm({...festForm, eventVenue: e.target.value})} placeholder="e.g. Main Auditorium" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00e5ff]" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Type*</label>
                                            <input type="text" required value={festForm.eventType} onChange={e => setFestForm({...festForm, eventType: e.target.value})} placeholder="e.g. Competition" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00e5ff]" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Price (₹ or Free)*</label>
                                            <input type="text" required value={festForm.eventPrice} onChange={e => setFestForm({...festForm, eventPrice: e.target.value})} placeholder="e.g. Free or 500" className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00e5ff]" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <button
                                type="submit"
                                disabled={isSubmittingFest}
                                className="w-full py-4 mt-4 text-black font-bold rounded-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
                                style={{ backgroundColor: festForm.color || '#00e5ff', boxShadow: `0 0 15px ${(festForm.color || '#00e5ff')}33` }}
                            >
                                {isSubmittingFest ? 'Publishing Fest...' : 'Launch Festival'}
                            </button>

                        </form>
                    </div>
                )}
                
                {activeTab === 'My Fests' && userRole === 'organizer' && (
                    <div className="animate-in slide-in-from-right-4 fade-in duration-500">
                        <div className="mb-10">
                            <h1 className="text-2xl font-bold text-white mb-2">My Fests</h1>
                            <p className="text-zinc-400 text-sm">Festivals you are currently managing.</p>
                        </div>

                        {isLoadingMyFests ? (
                            <div className="flex justify-center py-20">
                                <Loader2 className="animate-spin text-[#00e5ff]" size={40} />
                            </div>
                        ) : errorMyFests ? (
                            <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-2xl flex items-center gap-3 text-red-500">
                                <AlertCircle size={24} />
                                <p>{errorMyFests}</p>
                            </div>
                        ) : myFests.length === 0 ? (
                            <div className="bg-[#09090b] border border-zinc-800 p-12 rounded-2xl flex flex-col items-center justify-center text-center">
                                <PlusCircle size={64} className="text-zinc-800 mb-6" />
                                <h3 className="text-xl font-bold text-white mb-2">No Fests Created</h3>
                                <p className="text-zinc-500">You haven't launched any festivals yet. Check out the Create Fest tab!</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {myFests.map(fest => (
                                    <div key={fest._id} className="bg-[#09090b] border border-zinc-800 p-6 rounded-2xl flex justify-between items-center group hover:border-zinc-700 transition">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: fest.color || '#00e5ff' }}></span>
                                                <h3 className="text-xl font-bold text-white leading-tight">{fest.title}</h3>
                                            </div>
                                            <p className="text-zinc-400 text-sm font-medium mb-3">{fest.institution}</p>
                                            
                                            <div className="flex gap-4 text-xs font-semibold text-zinc-500">
                                                <span className="bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-800">{fest.date}</span>
                                                <span className="bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-800">{fest.events ? fest.events.length : 0} Events</span>
                                                <span className="bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-800 capitalize">{fest.category}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2 shrink-0">
                                            <button className="px-4 py-2 bg-zinc-900 text-white font-medium text-xs rounded-lg border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition">Edit</button>
                                            <button onClick={() => handleDeleteFest(fest._id)} className="px-4 py-2 bg-red-500/10 text-red-500 font-medium text-xs rounded-lg border border-red-500/20 hover:bg-red-500/20 transition">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

            </div>

        </div>
    );
}

export default DashboardView;
