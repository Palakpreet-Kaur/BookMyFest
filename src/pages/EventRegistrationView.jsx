import React, { useState } from 'react';
import { ChevronLeft, AlertCircle, Users, Mail, Phone, Calendar, Building, MapPin, Smartphone, CreditCard, Landmark, CheckCircle2, Ticket, X } from 'lucide-react';

function EventRegistrationView({ fest, event, onBack }) {
    const isFree = event.price.toLowerCase() === 'free';
    const [step, setStep] = useState('form'); // 'form', 'payment', 'success'
    const [teamName, setTeamName] = useState('');
    const [teamMembers, setTeamMembers] = useState([{ id: 1, name: '' }]);
    const [contactEmail, setContactEmail] = useState('');
    const [contactPhone, setContactPhone] = useState('');
    const [showWarning, setShowWarning] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [isLoading, setIsLoading] = useState(false);
    const [registrationCode, setRegistrationCode] = useState('');

    const handleAddMember = () => {
        setTeamMembers([...teamMembers, { id: Date.now(), name: '' }]);
    };

    const handleRemoveMember = (id) => {
        setTeamMembers(teamMembers.filter(m => m.id !== id));
    };

    const handleMemberChange = (id, value) => {
        setTeamMembers(teamMembers.map(m => m.id === id ? { ...m, name: value } : m));
    };

    const handleProceed = (e) => {
        e.preventDefault();
        
        const token = localStorage.getItem('token');
        if (!token) {
            setShowWarning('You must be logged in to register for an event.');
            setTimeout(() => setShowWarning(''), 3000);
            return;
        }

        if (teamMembers.some(m => !m.name.trim())) {
            setShowWarning('Please fill in all team member names');
            setTimeout(() => setShowWarning(''), 3000);
            return;
        }
        
        if (isFree) {
            submitRegistration(true);
        } else {
            setStep('payment');
        }
    };

    const handlePay = (e) => {
        e.preventDefault();
        submitRegistration(false);
    };

    const submitRegistration = async (isEventFree) => {
        setIsLoading(true);
        setShowWarning('');
        const token = localStorage.getItem('token');
        
        try {
            const response = await fetch('http://localhost:5000/api/registrations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    festName: fest.title,
                    eventName: event.name,
                    teamName,
                    teamMembers: teamMembers.map(m => ({ name: m.name })),
                    contactEmail,
                    contactPhone,
                    transactionId: isEventFree ? null : "TXN-" + Math.floor(Math.random() * 100000000).toString().padStart(8, '0'),
                    isFree: isEventFree,
                    paymentStatus: isEventFree ? 'completed' : 'pending' 
                })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Registration failed');
            }
            
            const data = await response.json();
            setRegistrationCode(data.transactionId || data._id);
            setStep('success');
        } catch (error) {
            setShowWarning(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full animate-in fade-in duration-500">

            {/* Toast Warning */}
            {showWarning && (
                <div className="fixed top-20 right-8 z-50 bg-[#09090b] border border-red-500 rounded-lg p-4 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
                    <AlertCircle className="text-red-500" size={18} />
                    <span className="text-white text-sm font-semibold tracking-wide">{showWarning}</span>
                </div>
            )}

            {step === 'form' && (
                <>
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-10 w-max"
                    >
                        <ChevronLeft size={16} />
                        Back to {fest.title}
                    </button>

                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                        {/* Left Side Form */}
                        <div className="flex-1">
                            <h1 className="text-3xl font-extrabold text-white mb-2">Event Registration</h1>
                            <p className="text-zinc-400 mb-10">Fill in your team details to register for this event</p>

                            <form className="space-y-6" onSubmit={handleProceed}>

                                {/* Team Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">Team Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={teamName}
                                        onChange={(e) => setTeamName(e.target.value)}
                                        placeholder="e.g. The Avengers"
                                        className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                    />
                                </div>

                                {/* Team Members */}
                                <div>
                                    <div className="flex justify-between items-end mb-4">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-white">
                                            <Users size={16} className="text-[#00e5ff]" /> Team Members
                                        </label>
                                        <button type="button" onClick={handleAddMember} className="text-xs font-bold text-[#00e5ff] hover:text-[#00c9e0] transition-colors">+ Add Member</button>
                                    </div>

                                    <div className="space-y-3">
                                        {teamMembers.map((member, idx) => (
                                            <div key={member.id} className="flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                                                <input
                                                    type="text"
                                                    value={member.name}
                                                    onChange={(e) => handleMemberChange(member.id, e.target.value)}
                                                    placeholder={`Member ${idx + 1} name`}
                                                    className="flex-1 bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveMember(member.id)}
                                                    className="p-3 bg-[#18181b] border border-zinc-800 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors shrink-0"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Contact Email */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-white mb-2">
                                        <Mail size={16} className="text-[#00e5ff]" /> Contact Email
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={contactEmail}
                                        onChange={(e) => setContactEmail(e.target.value)}
                                        placeholder="team@college.edu"
                                        className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                    />
                                </div>

                                {/* Contact Phone */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-white mb-2">
                                        <Phone size={16} className="text-[#00e5ff]" /> Contact Phone
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        value={contactPhone}
                                        onChange={(e) => setContactPhone(e.target.value)}
                                        placeholder="+91 98765 43210"
                                        className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                    />
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-4 bg-[#00e5ff] hover:bg-[#00c9e0] text-black font-bold rounded-lg shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all active:scale-[0.98] disabled:opacity-50"
                                    >
                                        {isLoading ? 'Processing...' : (isFree ? 'Register (Free)' : 'Proceed to Payment')}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Right Side Summary */}
                        <div className="lg:w-[400px]">
                            <div className="bg-[#09090b] border border-zinc-800 rounded-2xl p-6 sticky top-24 shadow-2xl overflow-hidden relative">
                                <div className="absolute -inset-4 bg-[#00e5ff] opacity-[0.02] blur-xl rounded-2xl pointer-events-none -z-10"></div>

                                <h3 className="text-sm font-bold text-zinc-400 mb-6 pb-2 border-b border-zinc-800/80">Event Summary</h3>

                                <div className="mb-8">
                                    <p className="text-sm font-bold mb-1" style={{ color: fest.color }}>{fest.title}</p>
                                    <h2 className="text-2xl font-bold text-white leading-tight">{event.name}</h2>
                                </div>

                                <div className="space-y-4 mb-8 text-sm text-zinc-400 font-medium">
                                    <div className="flex items-center gap-3">
                                        <Calendar size={18} className="text-[#00e5ff]" />
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Building size={18} className="text-[#00e5ff]" />
                                        <span>{event.venue}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <MapPin size={18} className="text-[#00e5ff]" />
                                        <span>{fest.location}</span>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-zinc-800/80 flex items-center justify-between">
                                    <span className="text-zinc-400 font-medium">Fee</span>
                                    <span className={`text-xl font-bold ${isFree ? 'text-[#00e5ff]' : 'text-white'}`}>
                                        {isFree ? 'Free' : `₹ ${event.price}`}
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>
                </>
            )}

            {step === 'payment' && (
                <>
                    <button
                        onClick={() => setStep('form')}
                        className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-10 w-max"
                    >
                        <ChevronLeft size={16} />
                        Back to {fest.title}
                    </button>

                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                        {/* Left Side Form */}
                        <div className="flex-1">
                            <h1 className="text-3xl font-extrabold text-white mb-2">Payment</h1>
                            <p className="text-zinc-400 mb-10">Choose your payment method</p>

                            <form className="space-y-6" onSubmit={handlePay}>

                                {/* Payment Methods */}
                                <div className="space-y-4">
                                    <label
                                        className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'upi' ? 'bg-[#00e5ff]/5 border-[#00e5ff]' : 'bg-[#09090b] border-zinc-800 hover:border-zinc-700'}`}
                                        onClick={() => setPaymentMethod('upi')}
                                    >
                                        <div className={`p-2 rounded-lg ${paymentMethod === 'upi' ? 'bg-[#00e5ff]/10 text-[#00e5ff]' : 'bg-zinc-800 text-zinc-400'}`}>
                                            <Smartphone size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-white mb-1">UPI</div>
                                            <div className="text-sm text-zinc-500 font-medium">Google Pay, PhonePe, Paytm</div>
                                        </div>
                                        <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 mt-1 border-[#00e5ff]">
                                            {paymentMethod === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-[#00e5ff]"></div>}
                                            {paymentMethod !== 'upi' && <div className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-700"></div>}
                                        </div>
                                    </label>

                                    <label
                                        className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'card' ? 'bg-[#00e5ff]/5 border-[#00e5ff]' : 'bg-[#09090b] border-zinc-800 hover:border-zinc-700'}`}
                                        onClick={() => setPaymentMethod('card')}
                                    >
                                        <div className={`p-2 rounded-lg ${paymentMethod === 'card' ? 'bg-[#00e5ff]/10 text-[#00e5ff]' : 'bg-zinc-800 text-zinc-400'}`}>
                                            <CreditCard size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-white mb-1">Card</div>
                                            <div className="text-sm text-zinc-500 font-medium">Credit or Debit Card</div>
                                        </div>
                                        <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 mt-1 border-[#00e5ff]">
                                            {paymentMethod === 'card' && <div className="w-2.5 h-2.5 rounded-full bg-[#00e5ff]"></div>}
                                            {paymentMethod !== 'card' && <div className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-700"></div>}
                                        </div>
                                    </label>

                                    <label
                                        className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'netbanking' ? 'bg-[#00e5ff]/5 border-[#00e5ff]' : 'bg-[#09090b] border-zinc-800 hover:border-zinc-700'}`}
                                        onClick={() => setPaymentMethod('netbanking')}
                                    >
                                        <div className={`p-2 rounded-lg ${paymentMethod === 'netbanking' ? 'bg-[#00e5ff]/10 text-[#00e5ff]' : 'bg-zinc-800 text-zinc-400'}`}>
                                            <Landmark size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-white mb-1">Net Banking</div>
                                            <div className="text-sm text-zinc-500 font-medium">All major banks supported</div>
                                        </div>
                                        <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 mt-1 border-[#00e5ff]">
                                            {paymentMethod === 'netbanking' && <div className="w-2.5 h-2.5 rounded-full bg-[#00e5ff]"></div>}
                                            {paymentMethod !== 'netbanking' && <div className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-700"></div>}
                                        </div>
                                    </label>
                                </div>

                                {paymentMethod === 'upi' && (
                                    <div className="animate-in fade-in slide-in-from-top-2 pt-4">
                                        <label className="block text-sm font-semibold text-white mb-2">UPI ID</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="yourname@upi"
                                            className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                        />
                                    </div>
                                )}

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-4 bg-[#00e5ff] hover:bg-[#00c9e0] text-black font-bold rounded-lg shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all active:scale-[0.98] disabled:opacity-50"
                                    >
                                        {isLoading ? 'Processing...' : `Pay ₹ ${event.price}`}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Right Side Summary */}
                        <div className="lg:w-[400px]">
                            <div className="bg-[#09090b] border border-zinc-800 rounded-2xl p-6 sticky top-24 shadow-2xl overflow-hidden relative">
                                <h3 className="text-sm font-bold text-zinc-400 mb-6 pb-2 border-b border-zinc-800/80">Payment Summary</h3>

                                <div className="mb-8">
                                    <p className="text-sm font-bold mb-1 border-transparent" style={{ color: fest.color }}>{fest.title}</p>
                                    <h2 className="text-2xl font-bold text-white leading-tight mb-2">{event.name}</h2>
                                    <p className="text-sm text-zinc-400 font-medium">{event.time}</p>
                                </div>

                                <div className="space-y-4 mb-8 text-sm text-zinc-400 font-medium">
                                    <div className="flex items-center justify-between">
                                        <span>Event Fee</span>
                                        <span className="text-white">₹ {event.price}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>Platform Fee</span>
                                        <span className="text-white">Free</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>Tax</span>
                                        <span className="text-white">Included</span>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-zinc-800/80 flex items-center justify-between">
                                    <span className="text-white font-bold text-lg">Total</span>
                                    <span className="text-2xl font-bold text-[#00e5ff]">
                                        ₹ {event.price}
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>
                </>
            )}

            {step === 'success' && (
                <div className="flex flex-col items-center justify-center py-12 max-w-lg mx-auto animate-in zoom-in-95 fade-in duration-500">

                    <div className="relative mb-8">
                        <div className="absolute inset-0 bg-green-500 opacity-20 blur-xl rounded-full"></div>
                        <CheckCircle2 size={72} className="text-green-500 relative z-10 bg-[#09090b] rounded-full" />
                    </div>

                    <h1 className="text-3xl font-extrabold text-white mb-3 text-center">Payment Successful!</h1>
                    <p className="text-zinc-400 text-base text-center mb-4">You have been registered for {event.name} at {fest.title}</p>
                    <p className="text-zinc-500 text-sm font-medium mb-10">Registration Code: {registrationCode || 'N/A'}</p>

                    {/* Ticket Card */}
                    <div className="w-full bg-[#09090b] border border-zinc-800 flex flex-col rounded-2xl overflow-hidden shadow-2xl mb-10 relative group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#00e5ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="p-8 text-center border-b border-dashed border-zinc-800 relative">
                            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-[#09090b] rounded-full border-r border-t border-zinc-800"></div>
                            <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-[#09090b] rounded-full border-l border-t border-zinc-800"></div>
                            <p className="text-sm font-bold mb-2" style={{ color: fest.color }}>{fest.title}</p>
                            <h2 className="text-2xl font-bold text-white leading-tight">{event.name}</h2>
                        </div>
                        <div className="p-8 flex items-center justify-between relative">
                            <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#09090b] rounded-full border-r border-b border-zinc-800"></div>
                            <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#09090b] rounded-full border-l border-b border-zinc-800"></div>

                            <div className="space-y-2 text-sm text-zinc-400 font-medium">
                                <p>{event.time}</p>
                                <p>{event.venue}</p>
                            </div>

                            <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center shrink-0">
                                <Ticket className="text-[#00e5ff]" size={28} />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 w-full">
                        <button
                            onClick={onBack}
                            className="w-full py-4 bg-[#00e5ff] hover:bg-[#00c9e0] text-black font-bold rounded-lg shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all active:scale-[0.98]"
                        >
                            Go to Dashboard
                        </button>
                        <button
                            onClick={onBack}
                            className="w-full py-4 bg-[#18181b] hover:bg-zinc-800 border border-zinc-800 text-white font-bold rounded-lg transition-all active:scale-[0.98]"
                        >
                            Back to Home
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
}

export default EventRegistrationView;
