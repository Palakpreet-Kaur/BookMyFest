import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Chrome, CheckCircle2, ShieldCheck, ShieldAlert, X } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import './AuthView.css'; // Import CSS for styling

function AuthView({ onClose, onLoginSuccess }) {
    const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [role, setRole] = useState('student'); // 'student' or 'organizer'
    const [isSuccess, setIsSuccess] = useState(false);
    const [password, setPassword] = useState('');
    const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const isGoogleConfigured = Boolean(googleClientId);
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [passwordStrength, setPasswordStrength] = useState({
        score: 0,
        feedback: '',
        requirements: {
            length: false,
            uppercase: false,
            number: false,
            special: false
        }
    });

    useEffect(() => {
        if (activeTab === 'register') {
            validatePassword(password);
        }
    }, [password, activeTab]);

    const handleGoogleResponse = async (response) => {
        if (!response?.credential) {
            setError('Google authentication failed. Please try again.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch('http://localhost:5000/api/auth/google', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ idToken: response.credential }),
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || 'Google login failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            localStorage.setItem('user', JSON.stringify(data));

            setIsSuccess(true);
            setTimeout(() => {
                onLoginSuccess(data);
            }, 2000);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };


    const handleGoogleSuccess = async (credentialResponse) => {
        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch('http://localhost:5000/api/auth/google', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token: credentialResponse.access_token }),
            });

            if (!res.ok) {
                throw new Error('Failed to authenticate with Google');
            }

            const data = await res.json();
            
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            localStorage.setItem('user', JSON.stringify(data));

            setIsSuccess(true);
            setTimeout(() => {
                onLoginSuccess(data);
            }, 2000);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleFailure = () => {
        setError('Google authentication failed. Please try again.');
    };

    const googleLogin = useGoogleLogin({
        onSuccess: handleGoogleSuccess,
        onError: handleGoogleFailure,
    });

    const validatePassword = (val) => {
        const reqs = {
            length: val.length >= 8,
            uppercase: /[A-Z]/.test(val),
            number: /[0-9]/.test(val),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(val)
        };

        let score = 0;
        if (reqs.length) score += 25;
        if (reqs.uppercase) score += 25;
        if (reqs.number) score += 25;
        if (reqs.special) score += 25;

        let feedback = "Weak";
        if (score > 25) feedback = "Fair";
        if (score > 50) feedback = "Good";
        if (score > 75) feedback = "Strong";

        setPasswordStrength({ score, feedback, requirements: reqs });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        // Final validation for registration
        if (activeTab === 'register') {
            if (passwordStrength.score < 100) return;
            if (password !== confirmPassword) {
                setError('Passwords do not match');
                return;
            }
        }

        setIsLoading(true);

        try {
            let body = { email, password };
            if (activeTab === 'register') {
                body = { name, email, password, role };
            }

            const response = await fetch(`http://localhost:5000/api/auth/${activeTab}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Authentication failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            localStorage.setItem('user', JSON.stringify(data));

            setIsSuccess(true);
            setTimeout(() => {
                onLoginSuccess(data);
            }, 2000);

        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-4 animate-in zoom-in-95 duration-500">
                <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-10 flex flex-col items-center text-center shadow-2xl">
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-[#00e5ff] opacity-20 blur-2xl rounded-full animate-pulse"></div>
                        <CheckCircle2 size={80} className="text-[#00e5ff] relative z-10" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-white mb-2">
                        {activeTab === 'login' ? 'Welcome Back!' : 'Account Created!'}
                    </h2>
                    <p className="text-zinc-400 font-medium">
                        Redirecting to your dashboard...
                    </p>
                    <div className="mt-8 flex gap-1 items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-[#00e5ff] animate-bounce"></div>
                        <div className="w-2 h-2 rounded-full bg-[#00e5ff] animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 rounded-full bg-[#00e5ff] animate-bounce [animation-delay:-0.3s]"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
            <button
                onClick={onClose}
                className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors"
                aria-label="Close"
            >
                <X size={24} />
            </button>

            {/* Auth Container */}
            <div className="w-full max-w-md bg-[#09090b] border border-zinc-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                {/* Subtle glow effect behind card */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#00e5ff] opacity-[0.015] blur-3xl pointer-events-none -z-10"></div>

                {/* Error Banner */}
                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center gap-2 text-red-500 text-sm animate-in slide-in-from-top-2">
                        <ShieldAlert size={16} />
                        <p>{error}</p>
                    </div>
                )}

                {/* Tabs */}
                <div className="flex p-1 mb-8 bg-zinc-900 rounded-lg">
                    <button
                        onClick={() => { setActiveTab('login'); setError(null); }}
                        className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'login' ? 'bg-[#00e5ff] text-black shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => { setActiveTab('register'); setError(null); }}
                        className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'register' ? 'bg-[#00e5ff] text-black shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}
                    >
                        Register
                    </button>
                </div>

                {/* Forms */}
                {activeTab === 'login' ? (
                    <form onSubmit={handleSubmit} className="space-y-6 animate-in slide-in-from-left-4 fade-in duration-300">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-zinc-100 mb-1.5">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@college.edu"
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-100 mb-1.5">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-4 pr-10 py-2.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-[#00e5ff] focus:ring-[#00e5ff] focus:ring-offset-zinc-950 accent-[#00e5ff]" />
                                <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">Remember me</span>
                            </label>
                            <a href="#" className="text-sm font-medium text-[#00e5ff] hover:text-[#00c9e0] hover:underline transition-colors">Forgot password?</a>
                        </div>

                        <button type="submit" disabled={isLoading} className="w-full py-2.5 bg-[#00e5ff] hover:bg-[#00c9e0] text-black font-semibold rounded-lg shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all active:scale-[0.98] disabled:opacity-50">
                            {isLoading ? 'Signing In...' : 'Sign In'}
                        </button>

                        <div className="relative py-2">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-zinc-800"></div>
                            </div>
                            <div className="relative flex justify-center text-xs">
                                <span className="bg-[#09090b] px-2 text-zinc-500">or continue with</span>
                            </div>
                        </div>

                        {isGoogleConfigured && (
                            <button
                                type="button"
                                onClick={() => googleLogin()}
                                className="w-full flex items-center justify-center gap-3 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-[#00e5ff]/50 text-zinc-300 hover:text-white font-semibold py-2.5 rounded-lg transition-all active:scale-[0.98] shadow-sm hover:shadow-[0_0_15px_rgba(0,229,255,0.08)] cursor-pointer"
                            >
                                <svg className="w-5 h-5 min-w-[20px] min-h-[20px]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                                </svg>
                                Sign in with Google
                            </button>
                        )}

                        {!isGoogleConfigured && (
                            <p className="text-center text-xs text-amber-300 mt-2">Google login requires VITE_GOOGLE_CLIENT_ID in .env</p>
                        )}

                        <p className="text-center text-sm text-zinc-400 pt-2">
                            Don't have an account? <button type="button" onClick={() => setActiveTab('register')} className="text-[#00e5ff] hover:underline font-medium">Register</button>
                        </p>
                    </form>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-zinc-100 mb-1.5">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Arjun Sharma"
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-100 mb-1.5">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@college.edu"
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#00e5ff] focus:border-[#00e5ff] transition-all"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>

                                {/* Strength Indicator */}
                                {password && (
                                    <div className="mt-3 space-y-3">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Strength: {passwordStrength.feedback}</span>
                                            <span className="text-[10px] font-bold text-zinc-400">{passwordStrength.score}%</span>
                                        </div>
                                        <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-500 ${passwordStrength.score <= 25 ? 'bg-red-500' :
                                                    passwordStrength.score <= 50 ? 'bg-orange-500' :
                                                        passwordStrength.score <= 75 ? 'bg-yellow-500' : 'bg-[#00e5ff]'
                                                    }`}
                                                style={{ width: `${passwordStrength.score}%` }}
                                            ></div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                            <RequirementItem label="8+ chars" met={passwordStrength.requirements.length} />
                                            <RequirementItem label="Uppercase" met={passwordStrength.requirements.uppercase} />
                                            <RequirementItem label="Number" met={passwordStrength.requirements.number} />
                                            <RequirementItem label="Special char" met={passwordStrength.requirements.special} />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-100 mb-1.5">Confirm Password</label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm your password"
                                        className={`w-full bg-zinc-900 border rounded-lg pl-4 pr-10 py-2.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 transition-all ${confirmPassword && password !== confirmPassword ? 'border-red-500 focus:ring-red-500' : 'border-zinc-800 focus:ring-[#00e5ff]'
                                            }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300"
                                    >
                                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                                {confirmPassword && password !== confirmPassword && (
                                    <p className="mt-1.5 text-[11px] text-red-500 font-medium">Passwords do not match</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-100 mb-1.5">Role</label>
                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setRole('student')}
                                        className={`flex-1 py-2.5 text-sm font-medium rounded-lg border transition-all ${role === 'student' ? 'bg-[#00e5ff]/10 border-[#00e5ff] text-[#00e5ff]' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'}`}
                                    >
                                        Student
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole('organizer')}
                                        className={`flex-1 py-2.5 text-sm font-medium rounded-lg border transition-all ${role === 'organizer' ? 'bg-[#00e5ff]/10 border-[#00e5ff] text-[#00e5ff]' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'}`}
                                    >
                                        Organizer
                                    </button>
                                </div>
                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || (activeTab === 'register' && (passwordStrength.score < 100 || password !== confirmPassword))}
                            className={`w-full py-2.5 text-black font-semibold rounded-lg transition-all active:scale-[0.98] ${isLoading || (activeTab === 'register' && (passwordStrength.score < 100 || password !== confirmPassword))
                                ? 'bg-zinc-700 cursor-not-allowed opacity-50'
                                : 'bg-[#00e5ff] hover:bg-[#00c9e0] shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                                }`}
                        >
                            {isLoading ? 'Processing...' : 'Create Account'}
                        </button>

                        <div className="relative py-2">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-zinc-800"></div>
                            </div>
                            <div className="relative flex justify-center text-xs">
                                <span className="bg-[#09090b] px-2 text-zinc-500">or continue with</span>
                            </div>
                        </div>

                        {isGoogleConfigured && (
                            <button
                                type="button"
                                onClick={() => googleLogin()}
                                className="w-full flex items-center justify-center gap-3 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-[#00e5ff]/50 text-zinc-300 hover:text-white font-semibold py-2.5 rounded-lg transition-all active:scale-[0.98] shadow-sm hover:shadow-[0_0_15px_rgba(0,229,255,0.08)] cursor-pointer"
                            >
                                <svg className="w-5 h-5 min-w-[20px] min-h-[20px]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                                </svg>
                                Sign up with Google
                            </button>
                        )}

                        {!isGoogleConfigured && (
                            <p className="text-center text-xs text-amber-300 mt-2">Google login requires VITE_GOOGLE_CLIENT_ID in .env</p>
                        )}

                        <p className="text-center text-sm text-zinc-400 pt-2">
                            Already have an account? <button type="button" onClick={() => setActiveTab('login')} className="text-[#00e5ff] hover:underline font-medium">Login</button>
                        </p>
                    </form>
                )}
            </div>
        </div>
    );
}

function RequirementItem({ label, met }) {
    return (
        <div className="flex items-center gap-2">
            {met ? (
                <ShieldCheck size={12} className="text-[#00e5ff]" />
            ) : (
                <ShieldAlert size={12} className="text-zinc-600" />
            )}
            <span className={`text-[10px] font-medium transition-colors ${met ? 'text-zinc-200' : 'text-zinc-500'}`}>{label}</span>
        </div>
    );
}

export default AuthView;
