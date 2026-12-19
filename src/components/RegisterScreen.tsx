/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError } from '../lib/firebase';
import { ShieldCheck, Eye, EyeOff, Lock, Mail, User, CheckCircle2, AlertCircle, ArrowLeft, Info, X } from 'lucide-react';

interface RegisterScreenProps {
  onSuccess: (user: any) => void;
  onNavigate: (view: 'welcome' | 'login') => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onSuccess, onNavigate }) => {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!displayName.trim()) {
      setError('Display name cannot be blank.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreeTerms) {
      setError('Please agree to the privacy and user consent policy to proceed.');
      return;
    }

    setLoading(true);

    try {
      // 1. Create Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Update Auth display name
      await updateProfile(user, { displayName });

      // 3. Generate passport ID
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const passportId = `IF-2026-${randomNum}`;

      // 4. Create Firestore user profile
      const userProfile = {
        uid: user.uid,
        displayName: displayName.trim(),
        email: email.trim(),
        passportId,
        createdAt: serverTimestamp(),
        accountStatus: 'REGISTERED',
      };

      try {
        await setDoc(doc(db, 'users', user.uid), userProfile);
      } catch (firestoreErr) {
        handleFirestoreError(firestoreErr, 'write', `users/${user.uid}`);
        throw new Error('Failed to create user profile in database. Please check Firestore rules.');
      }

      setLoading(false);
      onSuccess({ ...user, displayName, passportId });
    } catch (err: any) {
      setLoading(false);
      console.error('Registration error:', err);
      let msg = err.message || 'Registration failed. Please try again.';
      if (msg.includes('email-already-in-use')) {
        msg = 'This email address is already registered. Please login instead.';
      } else if (msg.includes('weak-password')) {
        msg = 'Password is too weak. Please choose a stronger password.';
      }
      setError(msg);
    }
  };

  // 100% Free Google Sign-In via Firebase Auth
  const handleGoogleSignIn = async () => {
    setError(null);
    setSocialLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const user = userCredential.user;

      // Check or create Firestore profile
      const userDocRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userDocRef);
      let passportId = `IF-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      if (userSnap.exists()) {
        const data = userSnap.data();
        passportId = data.passportId || passportId;
      } else {
        await setDoc(userDocRef, {
          uid: user.uid,
          displayName: user.displayName || 'DEANA Traveler',
          email: user.email,
          passportId,
          createdAt: serverTimestamp(),
          accountStatus: 'REGISTERED',
          provider: 'google.com',
        });
      }

      setSocialLoading(false);
      onSuccess({ ...user, passportId });
    } catch (err: any) {
      setSocialLoading(false);
      console.error('Google sign-in error:', err);
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'Google Sign-In failed. Please try again or use email.');
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 font-body-arial">
      <div className="bg-white document-border p-6 sm:p-8 relative">
        {/* Top bar */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--color-silver)]">
          <button
            onClick={() => onNavigate('welcome')}
            className="flex items-center gap-1.5 text-xs font-body-arial text-[var(--color-cyber-blue)] hover:underline font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO VISA PORTAL</span>
          </button>
          <div className="font-mono-code text-[11px] text-[var(--color-cool-gray)]">
            FORM ID: REG-2026-01
          </div>
        </div>

        {/* Catchy & Conversational Header */}
        <div className="text-center mb-6">
          <div className="inline-block bg-[var(--color-ice-blue)] text-[var(--color-cyber-blue)] font-body-arial text-xs px-3 py-1 mb-2 font-bold">
            NEW PASSPORT APPLICATION
          </div>
          <h2 className="font-display text-2xl sm:text-3xl text-[var(--color-charcoal)] font-bold">
            Hey, DEANA!
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-charcoal)] font-body-arial mt-1 max-w-md mx-auto leading-relaxed">
            Ready to claim your official digital passport? Lock in your traveler details and get front-row access to the tour!
          </p>
        </div>

        {/* Instant Google Sign-In */}
        <div className="space-y-3 mb-6">
          <div className="text-center text-[10px] font-mono-code text-[var(--color-cool-gray)] uppercase tracking-wider">
            INSTANT SIGN IN (100% FREE)
          </div>

          <div className="w-full">
            {/* Google (Real 100% Free Firebase Sign-in) */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={socialLoading}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-white hover:bg-[var(--color-ice-blue)] border-2 border-[var(--color-charcoal)] font-mono-code text-xs font-bold text-[var(--color-charcoal)] transition-colors shadow-xs cursor-pointer group"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>{socialLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
            </button>
          </div>

          <div className="flex items-center my-4">
            <div className="flex-1 border-t border-[var(--color-silver)]"></div>
            <span className="px-3 text-[11px] font-mono-code text-[var(--color-cool-gray)] uppercase">
              OR REGISTER WITH EMAIL
            </span>
            <div className="flex-1 border-t border-[var(--color-silver)]"></div>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-xs font-body-arial flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>{error}</div>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block font-body-arial text-xs text-[var(--color-charcoal)] mb-1 font-bold">
              DEANA DISPLAY NAME *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--color-cool-gray)]">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. StarDEANA05"
                className="w-full pl-10 pr-3 py-2.5 bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)] text-sm font-body-arial text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-cyber-blue)] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-body-arial text-xs text-[var(--color-charcoal)] mb-1 font-bold">
              EMAIL ADDRESS *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--color-cool-gray)]">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="deana@example.com"
                className="w-full pl-10 pr-3 py-2.5 bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)] text-sm font-body-arial text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-cyber-blue)] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-body-arial text-xs text-[var(--color-charcoal)] mb-1 font-bold">
              SECURE PASSWORD * (min 6 chars)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--color-cool-gray)]">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)] text-sm font-body-arial text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-cyber-blue)] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--color-cool-gray)] hover:text-[var(--color-charcoal)]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block font-body-arial text-xs text-[var(--color-charcoal)] mb-1 font-bold">
              CONFIRM PASSWORD *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--color-cool-gray)]">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)] text-sm font-body-arial text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-cyber-blue)] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--color-cool-gray)] hover:text-[var(--color-charcoal)]"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* User Consent & Privacy Protection Checkbox */}
          <div className="pt-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-1 accent-[var(--color-cyber-blue)] w-4 h-4 cursor-pointer"
              />
              <span className="text-xs font-body-arial text-[var(--color-charcoal)] leading-relaxed">
                I consent to having my traveler info used for my digital passport and tour experience, with the understanding that my privacy is respected and protected.
              </span>
            </label>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[var(--color-cyber-blue)] text-white font-body-arial text-xs font-bold tracking-wider hover:bg-[var(--color-cyber-blue)]/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>ISSUING DIGITAL PASSPORT...</span>
                </>
              ) : (
                <span>CREATE PASSPORT & ISSUE VISA</span>
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-[var(--color-silver)] text-center font-body-arial text-xs text-[var(--color-cool-gray)]">
          Already hold a passport?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-[var(--color-cyber-blue)] underline font-bold ml-1 cursor-pointer"
          >
            Log in to portal
          </button>
        </div>
      </div>

    </div>
  );
};
