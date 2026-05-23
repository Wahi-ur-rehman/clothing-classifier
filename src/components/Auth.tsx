import React, { useState } from 'react';
import { Eye, EyeOff, ShieldAlert, Key, UserPlus, LogIn, Sparkles, ShieldCheck, HelpCircle, X, FileText, Lock } from 'lucide-react';
import { api } from '../services/api';
import { User } from '../types';

interface AuthProps {
  onSuccess: (user: User, token: string) => void;
}

export default function Auth({ onSuccess }: AuthProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  // States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  // High fidelity personal OAuth account selectors
  const [selectedProvider, setSelectedProvider] = useState<'Google' | 'Apple' | null>(null);
  const [oauthEmail, setOauthEmail] = useState('');
  const [oauthName, setOauthName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      setError('Please fill in all requested fields.');
      return;
    }

    if (isSignUp && !termsAccepted) {
      setError('You must agree to the Terms and Privacy Policy.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const res = await api.register(name, email, password);
        onSuccess(res.user, res.token);
      } else {
        const res = await api.login(email, password);
        onSuccess(res.user, res.token);
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleThirdPartyClick = (provider: 'Google' | 'Apple') => {
    setSelectedProvider(provider);
    if (provider === 'Google') {
      setOauthEmail('king7577908654321@gmail.com');
      setOauthName('King Admin');
    } else {
      setOauthEmail('king.apple@icloud.com');
      setOauthName('King Admin');
    }
  };

  const handleThirdPartySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oauthEmail.trim()) {
      setError('Please provide an account email.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await api.thirdPartyAuth(
        oauthName.trim() || `${selectedProvider} User`,
        oauthEmail.trim().toLowerCase(),
        selectedProvider!
      );
      setSelectedProvider(null);
      onSuccess(res.user, res.token);
    } catch (err: any) {
      setError(err?.message || 'Authentication with third-party failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="relative min-h-screen flex flex-col justify-between overflow-x-hidden py-10 px-6 text-on-surface font-sans select-none bg-slate-900"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1400&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      
      {/* Premium backdrop overlay for maximum readability */}
      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] z-0 pointer-events-none" />

      <div className="max-w-md w-full mx-auto relative z-10 flex-1 flex flex-col justify-center">
        
        {/* Brand Anchor */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1.5 drop-shadow-md">
            MNEMO
          </h1>
          <p className="text-xs text-indigo-100 opacity-90 tracking-wide">
            Your ambient digital thought mesh & second brain.
          </p>
        </div>

        {/* Auth Glass Card */}
        <div className="glass-card p-6 md:p-8 rounded-[32px] shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-all duration-500 hover:shadow-[0_8px_32px_rgba(0,0,0,0.05)]">
          
          <h2 className="text-2xl font-bold tracking-tight text-primary text-center mb-6">
            {isSignUp ? 'Create your Mind' : 'Welcome to MNEMO'}
          </h2>

          {/* Social Auth Toggles */}
          <div className="space-y-3 mb-6">
            <button 
              onClick={() => handleThirdPartyClick('Google')}
              className="w-full flex items-center justify-center gap-3 px-5 py-3.5 bg-white border border-outline-variant/30 rounded-2xl font-medium text-sm text-on-surface hover:bg-surface-container transition-all duration-300 shadow-sm cursor-pointer"
            >
              <img 
                alt="Google Logo" 
                className="w-4 h-4" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOmsq8bhr9EZxUZ8YEhiuU_vHMDRGI-EiwhLY_jXNHde4fa97y-jSeLrrQUix53ZFmMAkLFwcEAwgD-7qs0X5gRn9u_jsBw3PbWu74BhjgGPKWWTD86_B38-3nnLDS8A7pjBeInQJIRzk3HmzO3PHg10-HSivjmXeCOQuFwyECCxkqhj91UjOElc0KNbj_r2SG-8d-vO9j0WEWPNsdcu9U0Bj8SfIWLLECdrzPhhn02mPm9Tx-yRl-Pe3_-Ozvb47N60JJgaDZOH4" 
              />
              <span>Continue with Google</span>
            </button>
            <button 
              onClick={() => handleThirdPartyClick('Apple')}
              className="w-full flex items-center justify-center gap-3 px-5 py-3.5 bg-primary text-white rounded-2xl font-medium text-sm hover:opacity-90 transition-all duration-300 shadow-sm cursor-pointer"
            >
              <span className="text-lg font-bold"></span>
              <span>Continue with Apple</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-outline-variant/25"></div>
            <span className="mx-4 font-mono text-[10px] text-outline uppercase tracking-wider font-semibold">or</span>
            <div className="flex-grow border-t border-outline-variant/25"></div>
          </div>

          {/* Error Message if any */}
          {error && (
            <div className="mb-4 p-3 bg-error-container/30 text-error text-xs rounded-xl flex items-start gap-2.5">
              <ShieldAlert size={16} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Credentials Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {isSignUp && (
              <div className="space-y-1">
                <label className="block text-[11px] font-mono tracking-wider font-semibold text-on-surface-variant ml-2" htmlFor="name">Full Name</label>
                <input 
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Evelyn S. Stone"
                  className="w-full px-4 py-3 bg-white border-0 ring-1 ring-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-memory-indigo/40 outline-none transition-all duration-300 text-sm placeholder:text-outline/40"
                  required
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-[11px] font-mono tracking-wider font-semibold text-on-surface-variant ml-2" htmlFor="email">Email Address</label>
              <input 
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full px-4 py-3 bg-white border-0 ring-1 ring-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-memory-indigo/40 outline-none transition-all duration-300 text-sm placeholder:text-outline/40"
                required
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="block text-[11px] font-mono tracking-wider font-semibold text-on-surface-variant ml-2" htmlFor="password">Password</label>
                {!isSignUp && (
                  <button 
                    type="button"
                    onClick={() => setError('Password reset is restricted. Developers might reference the database initial seeds to look up the pre-populated admin credentials.')}
                    className="text-[11px] text-memory-indigo font-medium font-sans hover:underline"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white border-0 ring-1 ring-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-memory-indigo/40 outline-none transition-all duration-300 text-sm placeholder:text-outline/45"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/50 hover:text-on-surface-variant transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {isSignUp && (
                <div className="flex items-center gap-1 mt-1.5 ml-2 text-[11px] text-outline">
                  <span className="text-emerald-500 font-bold">&#9679;</span>
                  <span>8+ characters required</span>
                </div>
              )}
            </div>

            {/* Terms of Service agreement checkbox checkpoint */}
            {isSignUp && (
              <div className="flex items-start gap-2.5 py-1 px-1">
                <input 
                  type="checkbox"
                  id="terms"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 h-4.5 w-4.5 rounded border-outline-variant text-memory-indigo focus:ring-memory-indigo/25 cursor-pointer accent-indigo-600 shrink-0"
                />
                <label className="text-[11px] text-on-surface-variant leading-relaxed select-none cursor-pointer" htmlFor="terms">
                  I agree to the{' '}
                  <button 
                    type="button" 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowTermsModal(true); }}
                    className="text-memory-indigo underline font-bold hover:text-indigo-800 transition-colors"
                  >
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button 
                    type="button" 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowPrivacyModal(true); }}
                    className="text-memory-indigo underline font-bold hover:text-indigo-800 transition-colors"
                  >
                    Privacy Policy
                  </button>.
                </label>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3.5 mt-2 bg-memory-indigo text-white font-bold rounded-2xl shadow-md hover:shadow-lg hover:bg-opacity-95 transform active:scale-[0.98] transition-all duration-300 text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span className="animate-spin text-sm font-bold">&#8635;</span>
              ) : isSignUp ? (
                <>
                  <UserPlus size={16} />
                  <span>Create Account</span>
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

        </div>

        {/* Footer Toggle & Interactive Help Guide */}
        <div className="mt-8 text-center space-y-6">
          <p className="text-sm text-indigo-100">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError(null);
              }}
              className="text-white font-extrabold hover:underline underline-offset-4 ml-1 transition-all"
            >
              {isSignUp ? 'Log in' : 'Sign up'}
            </button>
          </p>
          
          {/* Universal Cognitive Guide to help users use the app effectively */}
          <div className="p-4 bg-white/95 rounded-2xl text-left text-xs max-w-sm mx-auto space-y-3.5 border border-outline-variant/30 shadow-lg text-slate-800 backdrop-blur-md animate-fade-in">
            <span className="font-extrabold text-primary flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-900">
              <Sparkles size={11} className="text-memory-indigo animate-pulse" />
              <span>How to Use MNEMO Effectively</span>
            </span>
            <div className="space-y-3 text-[11px] leading-relaxed text-slate-600">
              <div>
                <strong className="text-slate-900 block font-bold mb-0.5">🎙️ Voice Stream of Consciousness</strong>
                <p>Tap the Microphone logo during capture. MNEMO extracts critical tasks, marks dates on your calendar, and highlights conversation topics with people automatically on transcripts.</p>
              </div>
              <div className="border-t border-slate-200/60 pt-2">
                <strong className="text-slate-900 block font-bold mb-0.5">🧠 Synaptic AI Insights</strong>
                <p>MNEMO links disparate ideas together. Navigate to the AI Insights tab to observe mental inventory load distributions and explore proactive contextual links.</p>
              </div>
              <div className="border-t border-slate-200/60 pt-2">
                <strong className="text-slate-900 block font-bold mb-0.5">📍 Location-Based Triggers</strong>
                <p>Manage physical workspaces in Settings. Geofencing ensures specific tasks and grocery reminders fire instantly when you arrive inside coordinates.</p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col items-center gap-1.5 opacity-80 text-indigo-100">
            <ShieldCheck size={18} className="text-white drop-shadow-sm" />
            <p className="text-[10px] font-mono text-indigo-100 max-w-[210px] leading-relaxed uppercase tracking-wider">
              Your data is encrypted and private by design.
            </p>
          </div>
        </div>

      </div>

      {/* Terms of Service Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-slate-800">
          <div className="bg-white rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-slate-100 flex flex-col max-h-[80vh] overflow-hidden text-left relative">
            <button 
              onClick={() => setShowTermsModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors bg-slate-100 p-1.5 rounded-full"
            >
              <X size={16} />
            </button>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="text-memory-indigo shrink-0" size={20} />
              <h3 className="font-bold text-lg text-slate-900">Terms of Service</h3>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 space-y-3.5 text-xs text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-900">Last Updated: May 2026</p>
              <p>Welcome to MNEMO. By choosing to build or sign up for an account on our decentralized cognitive mesh networks, you agree to follow our service terms:</p>
              <div className="space-y-1">
                <p className="font-bold text-slate-900">1. Local-First Synchronization</p>
                <p>MNEMO performs encryption on-device. You retain complete intellectual ownership of your thoughts and cognitive records.</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-900">2. Acceptable Mind Use</p>
                <p>You agree to use your second brain for legitimate personal and professional knowledge preservation. Misuse of background triggers or geofenced proximity alarms is strictly prohibited.</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-900">3. Premium Cognitive Service</p>
                <p>MNEMO Lite supports basic state storage. AI continuous compilation and live insights are reserved solely for MNEMO Pro accounts.</p>
              </div>
            </div>
            <button 
              onClick={() => setShowTermsModal(false)}
              className="mt-6 w-full py-3 bg-memory-indigo hover:bg-opacity-95 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              Close and Agree
            </button>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-slate-800">
          <div className="bg-white rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-slate-100 flex flex-col max-h-[80vh] overflow-hidden text-left relative">
            <button 
              onClick={() => setShowPrivacyModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors bg-slate-100 p-1.5 rounded-full"
            >
              <X size={16} />
            </button>
            <div className="flex items-center gap-2 mb-4">
              <Lock className="text-emerald-500 shrink-0" size={20} />
              <h3 className="font-bold text-lg text-slate-900">Privacy Policy</h3>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 space-y-3.5 text-xs text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-900">Last Updated: May 2026</p>
              <p>At MNEMO, we believe your sub-conscious inventory is sacred. Our privacy frameworks are architected with security thresholds:</p>
              <div className="space-y-1">
                <p className="font-bold text-slate-900">1. Zero-Knowledge Encryption</p>
                <p>We do not collect, monetize, or scan files of your memory data. Decryption occurs solely under your local auth token.</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-900">2. Precision Geolocation</p>
                <p>Proximity sensor coordinate triggers operate locally. Your active GPS path is never cached or uploaded to centralized servers.</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-900">3. External Sync Channels</p>
                <p>Any sync connections with external calendars, maps, or APIs require explicit background tokens provided by you.</p>
              </div>
            </div>
            <button 
              onClick={() => setShowPrivacyModal(false)}
              className="mt-6 w-full py-3 bg-memory-indigo hover:bg-opacity-95 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              Close and Agree
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Third-Party Account Simulator Modal */}
      {selectedProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in text-slate-800">
          <div className="bg-white rounded-[32px] max-w-sm w-full p-6 shadow-2xl border border-slate-100 flex flex-col relative text-center">
            
            {/* Logo anchor */}
            <div className="mx-auto w-14 h-14 rounded-full flex items-center justify-center bg-slate-50 border border-slate-100 shadow-inner mb-4">
              {selectedProvider === 'Google' ? (
                <img 
                  alt="Google" 
                  className="w-6 h-6 object-contain" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOmsq8bhr9EZxUZ8YEhiuU_vHMDRGI-EiwhLY_jXNHde4fa97y-jSeLrrQUix53ZFmMAkLFwcEAwgD-7qs0X5gRn9u_jsBw3PbWu74BhjgGPKWWTD86_B38-3nnLDS8A7pjBeInQJIRzk3HmzO3PHg10-HSivjmXeCOQuFwyECCxkqhj91UjOElc0KNbj_r2SG-8d-vO9j0WEWPNsdcu9U0Bj8SfIWLLECdrzPhhn02mPm9Tx-yRl-Pe3_-Ozvb47N60JJgaDZOH4" 
                />
              ) : (
                <span className="text-2xl font-black text-slate-900 leading-none"></span>
              )}
            </div>

            <h3 className="font-extrabold text-lg text-slate-950 leading-tight">
              Sign in with {selectedProvider}
            </h3>
            <p className="text-[11px] text-slate-505 mt-1 leading-relaxed max-w-[240px] mx-auto text-slate-500">
              Choose or type separate emails to isolate separate thought vaults in the mental inventory.
            </p>

            <form onSubmit={handleThirdPartySubmit} className="mt-5 space-y-3.5 text-left">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider font-semibold text-slate-500 ml-1.5 mb-1">
                  Full Name
                </label>
                <input 
                  type="text"
                  value={oauthName}
                  onChange={(e) => setOauthName(e.target.value)}
                  placeholder="e.g. Elena Reyes"
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-memory-indigo/40 outline-none text-xs text-slate-900 placeholder:text-slate-400 font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider font-semibold text-slate-500 ml-1.5 mb-1">
                  Email Address
                </label>
                <input 
                  type="email"
                  value={oauthEmail}
                  onChange={(e) => setOauthEmail(e.target.value)}
                  placeholder="name@domain.com"
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-memory-indigo/40 outline-none text-xs text-slate-900 font-mono font-bold"
                />
              </div>

              <div className="flex gap-2.5 pt-4">
                <button 
                  type="button"
                  onClick={() => setSelectedProvider(null)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold rounded-xl uppercase tracking-wider transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-memory-indigo hover:bg-opacity-95 text-white text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm transition-all"
                >
                  {loading ? 'Syncing...' : 'Continue'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
