import React, { useState } from 'react';
import { Shield, Sparkles, ArrowRight, Check, MapPin, UserCheck, CalendarDays, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { User } from '../types';

interface OnboardingProps {
  onComplete: (permissions: User['permissions']) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [permissions, setPermissions] = useState({
    location: false,
    contacts: false,
    calendar: false,
  });

  const togglePermission = (key: 'location' | 'contacts' | 'calendar') => {
    setPermissions(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleFinish = () => {
    if (permissions.location || permissions.contacts || permissions.calendar) {
      onComplete(permissions);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-surface py-8 px-6 text-on-surface select-none font-sans">
      
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -left-1/4 w-[75%] h-[75%] rounded-full bg-secondary-fixed-dim/20 blur-[80px]" />
        <div className="absolute -bottom-1/4 -right-1/4 w-[60%] h-[60%] rounded-full bg-primary-fixed-dim/25 blur-[80px]" />
        <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] rounded-full bg-memory-indigo/10 blur-[80px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full flex justify-between items-center max-w-2xl mx-auto">
        <h1 className="text-xl font-bold tracking-tight text-primary">MNEMO</h1>
        <button className="text-outline hover:text-primary transition-colors flex items-center gap-1 text-sm bg-surface-container/40 p-2 rounded-full">
          <Info size={16} />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-2xl w-full mx-auto py-8">
        
        {step === 1 ? (
          /* Step 1: Atmospheric Greeting Card */
          <div className="w-full flex flex-col items-center text-center space-y-8 max-w-lg">
            
            {/* abstract visual Mind representation with flowing SVG shapes */}
            <div className="w-64 h-64 flex items-center justify-center relative bg-surface-container-low/30 rounded-full p-4 mb-2">
              <svg className="w-full h-full animate-[spin_40s_linear_infinite]" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="glowGrad" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#4648d4" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <path 
                  fill="url(#glowGrad)" 
                  d="M44.7,-76.4C58.1,-69.2,69.2,-56.9,76.5,-42.8C83.8,-28.7,87.2,-12.8,85.6,2.5C84,17.8,77.4,32.6,68.4,45.4C59.3,58.2,47.7,69.1,34,75.4C20.3,81.8,4.5,83.5,-11,81.4C-26.6,79.2,-41.8,73.1,-55.1,63.6C-68.5,54,-79.8,40.9,-84.9,26C-90,11.2,-88.8,-5.5,-83.1,-20C-77.4,-34.5,-67.2,-46.8,-54.9,-54.4C-42.6,-62.1,-28.2,-65.2,-14.2,-71.4C-0.3,-77.6,12.5,-86.8,27.7,-85.4C42.9,-84,60.5,-72,44.7,-76.4Z" 
                  transform="translate(100 100)" 
                />
              </svg>
              <div className="absolute w-14 h-14 bg-white rounded-full shadow-[0_4px_24px_rgba(79,70,229,0.3)] flex items-center justify-center">
                <Sparkles className="text-memory-indigo text-lg animate-pulse" size={24} />
              </div>
            </div>

            {/* Typography Cluster */}
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary leading-tight">
                Remember everything. <br />
                <span className="text-memory-indigo font-medium font-sans">Think about nothing.</span>
              </h2>
              <p className="text-base text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                MNEMO quietly captures the context of your life so you can stay fully present in the moment.
              </p>
            </div>

            {/* Oversized primary CTA */}
            <div className="pt-6">
              <button 
                onClick={() => setStep(2)}
                className="group flex flex-col items-center gap-4 cursor-pointer focus:outline-none"
              >
                <div className="w-20 h-20 bg-memory-indigo text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(79,70,229,0.25)] hover:shadow-[0_12px_40px_rgba(79,70,229,0.4)] transition-all duration-300 transform group-hover:scale-105 active:scale-95">
                  <ArrowRight size={32} />
                </div>
                <span className="font-semibold text-memory-indigo text-lg tracking-tight">Begin my journey</span>
              </button>
            </div>

          </div>
        ) : (
          /* Step 2: Permissions Gate */
          <div className="w-full max-w-lg flex flex-col space-y-8 animate-fade-in-up">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-primary">Invisible Intelligence</h2>
              <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
                MNEMO runs safely in the background to surface the exact thought at the right context.
              </p>
            </div>

            {/* Permission Toggles Stack */}
            <div className="space-y-4 w-full">
              
              {/* Location Card */}
              <div className={`glass-card p-5 rounded-[24px] flex items-start gap-4 transition-all duration-300 ${permissions.location ? 'ring-2 ring-memory-indigo/25' : ''}`}>
                <div className={`p-3.5 rounded-full ${permissions.location ? 'bg-memory-indigo/10 text-memory-indigo' : 'bg-surface-container text-primary'}`}>
                  <MapPin size={24} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-primary">Location</h3>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${permissions.location ? 'bg-memory-indigo' : 'bg-outline-variant'}`} />
                      <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${permissions.location ? 'text-memory-indigo' : 'text-outline'}`}>
                        {permissions.location ? 'Authorized' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-3">
                    We use your GPS to trigger reminders, notes, and tasks when you arrive at relevant places, like a grocery list at the store.
                  </p>
                  <button 
                    onClick={() => togglePermission('location')}
                    className={`text-xs font-bold transition-all flex items-center gap-1 shadow-sm px-4 py-1.5 rounded-full ${
                      permissions.location 
                        ? 'bg-surface-container text-outline hover:bg-surface-container-high' 
                        : 'bg-memory-indigo text-white hover:bg-opacity-95'
                    }`}
                  >
                    {permissions.location ? 'Revoke Access' : 'Grant Access'}
                  </button>
                </div>
              </div>

              {/* Contacts Card */}
              <div className={`glass-card p-5 rounded-[24px] flex items-start gap-4 transition-all duration-300 ${permissions.contacts ? 'ring-2 ring-memory-indigo/25' : ''}`}>
                <div className={`p-3.5 rounded-full ${permissions.contacts ? 'bg-memory-indigo/10 text-memory-indigo' : 'bg-surface-container text-primary'}`}>
                  <UserCheck size={24} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-primary">Contacts</h3>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${permissions.contacts ? 'bg-memory-indigo' : 'bg-outline-variant'}`} />
                      <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${permissions.contacts ? 'text-memory-indigo' : 'text-outline'}`}>
                        {permissions.contacts ? 'Authorized' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-3">
                    Recognize people inside your captured thoughts to automatically match conversation topics and preferences near them.
                  </p>
                  <button 
                    onClick={() => togglePermission('contacts')}
                    className={`text-xs font-bold transition-all flex items-center gap-1 shadow-sm px-4 py-1.5 rounded-full ${
                      permissions.contacts 
                        ? 'bg-surface-container text-outline hover:bg-surface-container-high' 
                        : 'bg-memory-indigo text-white hover:bg-opacity-95'
                    }`}
                  >
                    {permissions.contacts ? 'Revoke Access' : 'Grant Access'}
                  </button>
                </div>
              </div>

              {/* Calendar Card */}
              <div className={`glass-card p-5 rounded-[24px] flex items-start gap-4 transition-all duration-300 ${permissions.calendar ? 'ring-2 ring-memory-indigo/25' : ''}`}>
                <div className={`p-3.5 rounded-full ${permissions.calendar ? 'bg-memory-indigo/10 text-memory-indigo' : 'bg-surface-container text-primary'}`}>
                  <CalendarDays size={24} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-primary">Calendar</h3>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${permissions.calendar ? 'bg-memory-indigo' : 'bg-outline-variant'}`} />
                      <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${permissions.calendar ? 'text-memory-indigo' : 'text-outline'}`}>
                        {permissions.calendar ? 'Authorized' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-3">
                    Synchronize scheduled timelines to automatically fetch research notes or preparatory thoughts 15 minutes before meetings.
                  </p>
                  <button 
                    onClick={() => togglePermission('calendar')}
                    className={`text-xs font-bold transition-all flex items-center gap-1 shadow-sm px-4 py-1.5 rounded-full ${
                      permissions.calendar 
                        ? 'bg-surface-container text-outline hover:bg-surface-container-high' 
                        : 'bg-memory-indigo text-white hover:bg-opacity-95'
                    }`}
                  >
                    {permissions.calendar ? 'Revoke Access' : 'Grant Access'}
                  </button>
                </div>
              </div>

            </div>

            {/* visual map graphic and next step */}
            <div className="pt-2 flex flex-col items-center space-y-4">
              <button
                onClick={handleFinish}
                disabled={!(permissions.location || permissions.contacts || permissions.calendar)}
                className={`w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 text-[15px] ${
                  (permissions.location || permissions.contacts || permissions.calendar)
                    ? 'bg-primary text-white cursor-pointer hover:bg-opacity-95 transform active:scale-95'
                    : 'bg-outline-variant/30 text-outline cursor-not-allowed opacity-40'
                }`}
              >
                Continue to My Mind
                <ArrowRight size={18} />
              </button>
              <div className="flex items-center gap-1 px-4 py-1 rounded-full bg-surface-container-low text-[10px] text-outline tracking-wider font-semibold font-mono uppercase">
                <Shield size={12} className="text-memory-indigo" />
                <span>All data is encrypted and private by design</span>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full text-center py-4 max-w-2xl mx-auto space-y-3">
        <div className="flex justify-center gap-3">
          <div className="flex items-center gap-1 bg-surface-container/50 px-3 py-1 rounded-full text-xs text-on-surface-variant">
            <Shield size={12} className="text-memory-indigo" />
            <span>Private by Design</span>
          </div>
          <div className="flex items-center gap-1 bg-surface-container/50 px-3 py-1 rounded-full text-xs text-on-surface-variant">
            <Sparkles size={12} className="text-memory-indigo" />
            <span>AI-Enhanced</span>
          </div>
        </div>
        <p className="text-[10px] font-mono tracking-widest text-outline uppercase opacity-60">
          Version 2.0 / PERIPHERAL INTELLIGENCE
        </p>
      </footer>

    </div>
  );
}
