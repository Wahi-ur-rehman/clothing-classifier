import React, { useState } from 'react';
import { X, Check, Sparkles, ShieldCheck, CreditCard, Lock, Zap, Brain } from 'lucide-react';
import { api } from '../services/api';
import { User } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onToast: (msg: string) => void;
}

export default function SubscriptionModal({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  onToast,
}: SubscriptionModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro' | 'omni'>('pro');
  const [checkoutStep, setCheckoutStep] = useState<'plans' | 'checkout' | 'success'>('plans');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 1928');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('382');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSelectPlan = (plan: 'free' | 'pro' | 'omni') => {
    setSelectedPlan(plan);
    if (plan === 'free') {
      // Downgrade directly
      handleDowngrade();
    } else {
      setCheckoutStep('checkout');
    }
  };

  const handleDowngrade = async () => {
    setLoading(true);
    try {
      const res = await api.updateSubscription(false);
      onUpdateUser(res.user);
      onToast('Subscription changed to free tier. Pro features locked.');
      onClose();
    } catch (err) {
      console.error(err);
      onToast('Error updating subscription plan.');
    } finally {
      setLoading(false);
    }
  };

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Aesthetic delay for bank authorization simulation
    setTimeout(async () => {
      try {
        const res = await api.updateSubscription(true);
        onUpdateUser(res.user);
        setCheckoutStep('success');
        onToast(`Successfully upgraded to MNEMO ${selectedPlan === 'pro' ? 'Pro' : 'Omni'}! ✨`);
      } catch (err) {
        console.error(err);
        onToast('Failed to complete upgrade checkout.');
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-surface border border-outline-variant/30 rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gradient bar */}
        <div className="h-2 bg-gradient-to-r from-memory-indigo via-secondary to-alert-amber w-full" />

        {/* Header */}
        <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container-low">
          <div className="flex items-center gap-2">
            <Brain className="text-memory-indigo shrink-0" size={24} />
            <div>
              <h2 className="text-lg font-bold text-primary font-sans leading-tight">MNEMO Subconscious Portal</h2>
              <p className="text-[10px] font-mono tracking-wider text-outline uppercase">Choose plan • Secure connection</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-surface-container transition-colors text-outline hover:text-primary outline-none"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 no-scrollbar flex-1 bg-surface-container-lowest">
          
          {checkoutStep === 'plans' && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <h3 className="text-xl font-bold text-primary">Expand Your Cognitive Index</h3>
                <p className="text-xs text-outline max-w-sm mx-auto">
                  Unlock deep-context structures, dual RAG integrations, and real-time audio transcription.
                </p>
              </div>

              {/* Plans Loop */}
              <div className="space-y-4">
                
                {/* Free Lite Plan */}
                <div 
                  className={`border rounded-2xl p-4 transition-all flex flex-col gap-3 relative cursor-pointer ${
                    !user.isPro 
                      ? 'border-primary bg-primary/[0.02] ring-1 ring-primary/20' 
                      : 'border-outline-variant/40 hover:border-outline bg-white'
                  }`}
                  onClick={() => setSelectedPlan('free')}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-primary">MNEMO Lite</h4>
                      <p className="text-xs text-outline">Standard local-first brain dumps</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">$0</p>
                      <p className="text-[9px] font-mono text-outline uppercase">Free Forever</p>
                    </div>
                  </div>
                  
                  <div className="h-px bg-outline-variant/10 w-full" />
                  
                  <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-[11px] text-on-surface-variant font-medium">
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-outline shrink-0" />
                      <span>10 active captures</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-outline shrink-0" />
                      <span>Basic text analysis</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-outline shrink-0" />
                      <span>Static Tag search</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-outline shrink-0" />
                      <span>Local storage persistence</span>
                    </li>
                  </ul>

                  {!user.isPro && (
                    <span className="absolute top-3 right-3 bg-outline-variant/30 text-on-surface text-[9px] font-bold font-mono px-2 py-0.5 rounded-full">
                      CURRENT PLAN
                    </span>
                  )}
                </div>

                {/* MNEMO PRO PLAN */}
                <div 
                  className={`border rounded-2xl p-5 transition-all flex flex-col gap-3 relative cursor-pointer ${
                    selectedPlan === 'pro'
                      ? 'border-memory-indigo bg-memory-indigo/[0.02] ring-2 ring-memory-indigo/20' 
                      : 'border-outline-variant/40 hover:border-outline bg-white'
                  }`}
                  onClick={() => setSelectedPlan('pro')}
                >
                  {/* Decorative Spark */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-memory-indigo/10 border border-memory-indigo/20 px-2.5 py-0.5 rounded-full text-memory-indigo font-mono text-[9px] font-bold tracking-wider">
                    <Sparkles size={10} className="animate-spin duration-1000" />
                    <span>POPULAR</span>
                  </div>

                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-base text-primary flex items-center gap-1.5">
                        <span>MNEMO Pro</span>
                        {user.isPro && (
                          <span className="bg-[#ECFDF5] border border-emerald-200 text-[#10B981] text-[9px] font-bold font-mono px-2 py-0.5 rounded-full">
                            CURRENT
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-outline">Continuous context synthesis & memory link</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-baseline justify-end gap-0.5">
                        <span className="text-sm font-bold -translate-y-1">$</span>
                        <span className="text-xl font-extrabold text-primary">9.99</span>
                      </div>
                      <p className="text-[9px] font-mono text-outline uppercase">Per Month</p>
                    </div>
                  </div>

                  <div className="h-px bg-outline-variant/10 w-full" />

                  <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-[11px] text-on-surface-variant font-medium">
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-memory-indigo shrink-0" />
                      <span className="font-bold text-primary">Infinite memory captures</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-memory-indigo shrink-0" />
                      <span className="font-bold text-primary">Continuous Gemini RAG Chat</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-memory-indigo shrink-0" />
                      <span>Speak-dump Transcription</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-memory-indigo shrink-0" />
                      <span>Proximity triggers customization</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-memory-indigo shrink-0" />
                      <span className="font-bold text-primary">AI Weekly Brain Digest & Summary</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-memory-indigo shrink-0" />
                      <span>Dynamic tagging engine</span>
                    </li>
                  </ul>
                </div>

                {/* OMNI MIND PLAN */}
                <div 
                  className={`border rounded-2xl p-4 transition-all flex flex-col gap-3 relative cursor-pointer ${
                    selectedPlan === 'omni'
                      ? 'border-secondary bg-secondary/[0.02] ring-2 ring-secondary/20' 
                      : 'border-outline-variant/40 hover:border-outline bg-white'
                  }`}
                  onClick={() => setSelectedPlan('omni')}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-primary">Omni Mind</h4>
                      <p className="text-xs text-outline">Unified API & Google Workspace link</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-baseline justify-end gap-0.5">
                        <span className="text-xs font-bold -translate-y-1">$</span>
                        <span className="text-base font-bold text-primary">24.99</span>
                      </div>
                      <p className="text-[9px] font-mono text-outline uppercase">Per Month</p>
                    </div>
                  </div>

                  <div className="h-px bg-outline-variant/10 w-full" />

                  <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-[11px] text-on-surface-variant font-medium">
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-secondary shrink-0" />
                      <span className="font-bold">Google Calendar integration</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-secondary shrink-0" />
                      <span>Google Drive & Docs ingest</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-secondary shrink-0" />
                      <span>Webhook memory endpoints</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check size={12} className="text-secondary shrink-0" />
                      <span className="text-secondary font-bold">Priority dedicated LLM pipeline</span>
                    </li>
                  </ul>
                </div>

              </div>

              {/* Action */}
              <button 
                onClick={() => handleSelectPlan(selectedPlan)}
                disabled={selectedPlan === 'free' && !user.isPro}
                className="w-full bg-primary hover:bg-opacity-95 text-white py-3.5 rounded-2xl text-xs font-bold tracking-wider font-mono uppercase flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:bg-outline-variant disabled:cursor-not-allowed"
              >
                {selectedPlan === 'free' ? (
                  <span>CONFIRM DOWNGRADE TO LITE</span>
                ) : (
                  <>
                    <Zap size={14} className="fill-current text-alert-amber" />
                    <span>PROCEED TO PAYMENT • ${selectedPlan === 'pro' ? '9.99' : '24.99'}/mo</span>
                  </>
                )}
              </button>
            </div>
          )}

          {checkoutStep === 'checkout' && (
            <form onSubmit={handleProcessPayment} className="space-y-6">
              <div className="space-y-1 text-left">
                <h3 className="text-base font-extrabold text-primary flex items-center gap-2">
                  <CreditCard size={18} className="text-memory-indigo" />
                  <span>Secure Payment Checkout</span>
                </h3>
                <p className="text-xs text-outline font-sans">
                  Billing subscription tier: <strong className="text-primary font-bold">MNEMO {selectedPlan.toUpperCase()}</strong> (billed monthly)
                </p>
              </div>

              {/* Checkout details form */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono tracking-wider text-outline font-bold uppercase ml-1">Card Number</label>
                  <div className="relative">
                    <input 
                      type="text"
                      className="w-full bg-white border border-outline-variant/35 rounded-xl px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-memory-indigo/20 text-on-surface font-mono"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                    />
                    <Lock size={14} className="absolute right-4 top-3.5 text-outline" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono tracking-wider text-outline font-bold uppercase ml-1">Expiration</label>
                    <input 
                      type="text"
                      className="w-full bg-white border border-outline-variant/35 rounded-xl px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-memory-indigo/20 text-on-surface font-mono"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono tracking-wider text-outline font-bold uppercase ml-1">CVV / CV2</label>
                    <input 
                      type="text"
                      className="w-full bg-white border border-outline-variant/35 rounded-xl px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-memory-indigo/20 text-on-surface font-mono"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="bg-surface-container rounded-2xl p-4 flex items-start gap-3">
                  <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-outline font-medium leading-relaxed">
                    256-bit AES military-grade payment encryption is active. Your payment credentials are proxy-routed safely through Stripe sandbox engines.
                  </p>
                </div>
              </div>

              {/* Action trigger */}
              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={() => setCheckoutStep('plans')}
                  className="flex-1 border border-outline-variant/50 hover:border-outline text-primary py-3 rounded-xl text-xs font-bold tracking-wider font-mono uppercase cursor-pointer"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-memory-indigo hover:bg-opacity-95 text-white py-3 rounded-xl text-xs font-bold tracking-wider font-mono uppercase flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:bg-outline-variant disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="animate-pulse">Authorizing...</span>
                  ) : (
                    <>
                      <span>Authorize Payment</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {checkoutStep === 'success' && (
            <div className="text-center py-6 space-y-5 animate-fade-in flex flex-col items-center">
              <div className="w-16 h-16 bg-success-mint/30 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-300">
                <ShieldCheck size={36} className="text-emerald-600" />
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-primary">Upgrade Complete</h3>
                <p className="text-xs text-outline max-w-sm">
                  You are now connected to the <span className="font-bold text-memory-indigo">MNEMO Pro Context Mesh</span>. Enjoy unlimited capabilities.
                </p>
              </div>

              <div className="bg-surface-container-low rounded-2xl p-4 border border-outline-variant/10 text-left w-full space-y-2">
                <p className="text-[10px] font-mono tracking-widest text-outline uppercase font-bold">Active Subconscious Privileges:</p>
                <ul className="text-xs space-y-1.5 text-on-surface-variant font-medium">
                  <li className="flex items-center gap-1.5">
                    <span className="text-emerald-600">✓</span>
                    <span>Continuous Multi-turn Gemini RAG Ingestion</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-emerald-600">✓</span>
                    <span>Real-time Vocal speak-dump Transcription</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-emerald-600">✓</span>
                    <span>AI Weekly Brain Insights & Radar Charts</span>
                  </li>
                </ul>
              </div>

              <button 
                onClick={onClose}
                className="w-full bg-primary text-white py-3.5 rounded-2xl text-xs font-bold tracking-wider font-mono uppercase cursor-pointer shadow-md"
              >
                Launch Second Brain
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
