import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, LogIn, Sparkles, KeyRound, ArrowRight, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose, initialMode = 'email_login', onSuccess }) {
  // authType: 'email' | 'phone'
  const [authType, setAuthType] = useState('email');
  const [mode, setMode] = useState('login'); // 'login' or 'signup'

  // Email form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  // Phone OTP state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [otpSent, setOtpSent] = useState(false);

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { 
    loginWithEmail, 
    signupWithEmail, 
    loginWithGoogle, 
    sendPhoneOtp, 
    verifyPhoneOtp 
  } = useAuth();

  if (!isOpen) return null;

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    let res;
    if (mode === 'login') {
      res = await loginWithEmail(email, password);
    } else {
      if (!name) {
        setError('Please enter your full name');
        setSubmitting(false);
        return;
      }
      res = await signupWithEmail(name, email, password, phone);
    }

    setSubmitting(false);
    if (res.success) {
      onClose();
      if (onSuccess) onSuccess();
    } else {
      setError(res.message || 'Authentication failed. Please check your credentials.');
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!phoneNumber) {
      setError('Please enter your phone number');
      return;
    }
    setError('');
    setSubmitting(true);

    const res = await sendPhoneOtp(phoneNumber, 'recaptcha-container');
    setSubmitting(false);

    if (res.success) {
      setConfirmationResult(res.confirmationResult);
      setOtpSent(true);
    } else {
      setError(res.message || 'Failed to send SMS code. Please check number format (e.g. 03001234567).');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 6) {
      setError('Please enter the 6-digit verification code sent via SMS');
      return;
    }
    setError('');
    setSubmitting(true);

    const res = await verifyPhoneOtp(confirmationResult, otpCode, name);
    setSubmitting(false);

    if (res.success) {
      onClose();
      if (onSuccess) onSuccess();
    } else {
      setError(res.message || 'Invalid or expired OTP verification code.');
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setSubmitting(true);
    const res = await loginWithGoogle();
    setSubmitting(false);
    if (res.success) {
      onClose();
      if (onSuccess) onSuccess();
    } else {
      setError(res.message || 'Google sign-in failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0F1016] border border-[#232532] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Top Accent Gradient */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#8B0000] via-[#E10600] to-[#FF4D47]" />

        {/* Invisible reCAPTCHA container for Phone Auth */}
        <div id="recaptcha-container"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#E10600]/15 text-[#E10600] mb-3">
            <LogIn className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white font-display">
            Khan Japan Motors Buyer Access
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Sign in to start purchase deals, reserve cars, and view auction sheets
          </p>
        </div>

        {/* Provider Toggle (Email vs Phone OTP) */}
        <div className="grid grid-cols-2 p-1 bg-[#090A0E] rounded-xl border border-[#1F212D] mb-5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setAuthType('email'); setError(''); }}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              authType === 'email' ? 'bg-[#E10600] text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email Access</span>
          </button>
          <button
            type="button"
            onClick={() => { setAuthType('phone'); setError(''); }}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              authType === 'phone' ? 'bg-[#E10600] text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Phone SMS OTP</span>
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
            {error}
          </div>
        )}

        {/* 1. GOOGLE ONE-CLICK SIGN IN */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={submitting}
          className="w-full py-2.5 px-4 rounded-xl bg-[#171822] hover:bg-[#1E202C] text-white border border-[#272938] text-xs font-semibold flex items-center justify-center gap-3 transition-colors mb-4 disabled:opacity-50"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.1 8.9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
            />
            <path
              fill="#FBBC05"
              d="M5.3 14.7c-.2-.7-.4-1.5-.4-2.7s.1-2 .4-2.7L1.6 6.4C.6 8.3 0 10.1 0 12s.6 3.7 1.6 5.6l3.7-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5.3L1.6 15.9C3.5 19.7 7.4 23 12 23z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="relative my-4 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#1F212D]"></div>
          </div>
          <span className="relative bg-[#0F1016] px-3 text-[10px] uppercase text-slate-500 font-semibold tracking-wider">
            {authType === 'email' ? 'Or with email' : 'Or with Pakistani phone number'}
          </span>
        </div>

        {/* 2. PHONE OTP AUTHENTICATION */}
        {authType === 'phone' ? (
          <div>
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Your Name (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Malik Ahmad"
                      className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 pl-9 text-xs text-white focus:outline-none"
                    />
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="03001234567 or +923001234567"
                      className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 pl-9 text-xs text-white focus:outline-none"
                    />
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">We will send a 6-digit verification code via SMS</p>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider shadow-red-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{submitting ? 'Sending SMS Code...' : 'Send SMS Verification Code'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="p-3 rounded-xl bg-[#13141C] border border-[#242636] text-center space-y-1">
                  <span className="text-[11px] text-slate-400">Code sent to:</span>
                  <div className="text-sm font-bold text-emerald-400">{phoneNumber}</div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1 text-center">
                    Enter 6-Digit SMS Code
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="123456"
                    className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-3 text-center text-lg font-black tracking-widest text-white focus:outline-none"
                    autoFocus
                  />
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider shadow-red-sm transition-all disabled:opacity-50"
                  >
                    {submitting ? 'Verifying OTP...' : 'Verify Code & Sign In'}
                  </button>

                  <button
                    type="button"
                    onClick={() => { setOtpSent(false); setOtpCode(''); }}
                    className="w-full py-2 text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Change Phone Number</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* 3. EMAIL & PASSWORD AUTH */
          <form onSubmit={handleEmailSubmit} className="space-y-3.5">
            {/* Mode switch (Sign in vs Register) */}
            <div className="flex justify-center gap-4 text-xs font-semibold pb-1">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); }}
                className={mode === 'login' ? 'text-[#E10600] underline' : 'text-slate-400 hover:text-white'}
              >
                Existing Account? Sign In
              </button>
              <span className="text-slate-600">|</span>
              <button
                type="button"
                onClick={() => { setMode('signup'); setError(''); }}
                className={mode === 'signup' ? 'text-[#E10600] underline' : 'text-slate-400 hover:text-white'}
              >
                New Buyer? Register
              </button>
            </div>

            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Malik Ahmad"
                      className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 pl-9 text-xs text-white focus:outline-none"
                    />
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Phone / WhatsApp (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 1234567"
                      className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 pl-9 text-xs text-white focus:outline-none"
                    />
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Email Address *
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 pl-9 text-xs text-white focus:outline-none"
                />
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Password *
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#08080C] border border-[#232532] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 pl-9 text-xs text-white focus:outline-none"
                />
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#E10600] hover:bg-[#FF1E16] text-white font-bold text-xs uppercase tracking-wider shadow-red-sm transition-all disabled:opacity-50"
              >
                {submitting
                  ? 'Processing...'
                  : mode === 'login'
                  ? 'Sign In with Email'
                  : 'Create Account with Email'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
