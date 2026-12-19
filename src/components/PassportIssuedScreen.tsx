/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError } from '../lib/firebase';
import { ShieldCheck, LogOut, Compass, Award, Calendar, User, Mail, FileText, CheckCircle2 } from 'lucide-react';

interface PassportIssuedScreenProps {
  user: any;
  onLogout: () => void;
  onNavigateToHub?: () => void;
}

export const PassportIssuedScreen: React.FC<PassportIssuedScreenProps> = ({ user, onLogout, onNavigateToHub }) => {
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      if (!user?.uid) return;
      try {
        const docRef = doc(db, 'users', user.uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setProfileData(snap.data());
        } else {
          setProfileData({
            displayName: user.displayName || 'DEANA Traveler',
            email: user.email,
            passportId: user.passportId || 'IF-2026-9999',
            accountStatus: 'REGISTERED',
            createdAt: { seconds: Date.now() / 1000 },
          });
        }
      } catch (err) {
        handleFirestoreError(err, 'read', `users/${user.uid}`);
        setProfileData({
          displayName: user.displayName || 'DEANA Traveler',
          email: user.email,
          passportId: user.passportId || 'IF-2026-9999',
          accountStatus: 'REGISTERED',
        });
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [user]);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '2026.11.30';
    if (timestamp.seconds) {
      return new Date(timestamp.seconds * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
    }
    return '2026.11.30';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 font-body-arial">
      {/* Passport Document Shell */}
      <div className="bg-white document-border relative overflow-hidden">
        {/* Top Header Bar */}
        <div className="bg-[var(--color-charcoal)] text-white px-6 py-2.5 flex items-center justify-between text-xs font-mono-code">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-soft-teal)] animate-ping"></span>
            <span className="text-[var(--color-ice-blue)]">PASSPORT STATUS: VERIFIED & ACTIVE</span>
          </div>
          <div className="text-[var(--color-cool-gray)]">ICONIC FIVE ASIAN PROXY TOUR 2026</div>
        </div>

        <div className="p-6 sm:p-10">
          {/* Passport Header & Stamp */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-[var(--color-silver)] pb-8">
            <div>
              <div className="inline-block bg-[var(--color-ice-blue)] text-[var(--color-cyber-blue)] text-xs font-body-arial px-3 py-1 mb-3 border border-[var(--color-cyber-blue)]/20 font-bold">
                OFFICIAL DIGITAL TRAVEL CREDENTIAL
              </div>
              <h1 className="font-display text-2xl sm:text-3xl text-[var(--color-charcoal)] tracking-tight">
                DIGITAL PASSPORT // ISSUED
              </h1>
              <div className="font-mono-code text-xs text-[var(--color-cool-gray)] mt-1">
                UID: {user?.uid}
              </div>
            </div>

            {/* Visa Approved Stamp */}
            <div className="stamp-badge px-6 py-4 bg-[var(--color-ice-blue)]/60 text-center border-2 border-[var(--color-cyber-blue)] shadow-xs">
              <div className="font-display text-lg sm:text-xl text-[var(--color-cyber-blue)] tracking-widest font-bold">
                VISA APPROVED
              </div>
              <div className="font-mono-code text-[11px] text-[var(--color-charcoal)] mt-1">
                STATUS: REGISTERED
              </div>
              <div className="font-mono-code text-[9px] text-[var(--color-cool-gray)] mt-0.5">
                AUTHENTICATED SESSION
              </div>
            </div>
          </div>

          {/* Loading or Passport Data Details */}
          {loading ? (
            <div className="py-12 text-center font-body-arial text-xs text-[var(--color-cool-gray)]">
              <div className="inline-block w-6 h-6 border-2 border-[var(--color-cyber-blue)] border-t-transparent rounded-full animate-spin mb-3"></div>
              <div>Retrieving secure passport record...</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              {/* Passport ID Card */}
              <div className="bg-[var(--color-silver)]/40 p-5 border border-[var(--color-cool-gray)]/40">
                <div className="text-xs font-body-arial text-[var(--color-cool-gray)] mb-1 font-bold">
                  PASSPORT NUMBER
                </div>
                <div className="font-mono-code text-lg font-bold text-[var(--color-cyber-blue)] tracking-wider">
                  {profileData?.passportId || 'IF-2026-8492'}
                </div>
                <div className="mt-3 text-[11px] font-body-arial text-[var(--color-charcoal)]">
                  TYPE: DEANA-PROXY-01
                </div>
              </div>

              {/* Holder Name */}
              <div className="bg-[var(--color-silver)]/40 p-5 border border-[var(--color-cool-gray)]/40">
                <div className="text-xs font-body-arial text-[var(--color-cool-gray)] mb-1 font-bold">
                  HOLDER DISPLAY NAME
                </div>
                <div className="font-display text-base text-[var(--color-charcoal)] truncate">
                  {profileData?.displayName || 'DEANA Traveler'}
                </div>
                <div className="mt-3 text-[11px] font-body-arial text-[var(--color-cool-gray)] truncate">
                  {profileData?.email || user?.email}
                </div>
              </div>

              {/* Registration Date */}
              <div className="bg-[var(--color-silver)]/40 p-5 border border-[var(--color-cool-gray)]/40">
                <div className="text-xs font-body-arial text-[var(--color-cool-gray)] mb-1 font-bold">
                  ISSUANCE DATE
                </div>
                <div className="font-mono-code text-base text-[var(--color-charcoal)]">
                  {formatDate(profileData?.createdAt)}
                </div>
                <div className="mt-3 text-[11px] font-body-arial text-[var(--color-soft-teal)] flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>VALID FOR 2026 TOUR</span>
                </div>
              </div>
            </div>
          )}

          {/* Tour Portal Phase 2 Active Card */}
          <div className="bg-[var(--color-ice-blue)]/55 border border-[var(--color-cyber-blue)]/30 p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[var(--color-cyber-blue)] font-body-arial text-xs mb-1.5 font-bold">
                <Compass className="w-4 h-4 text-[var(--color-cyber-blue)]" />
                <span>PHASE 2 ACTIVE // CENTRAL TOUR HUB UNLOCKED</span>
              </div>
              <p className="text-xs font-body-arial text-[var(--color-charcoal)] leading-relaxed max-w-xl">
                Your authenticated Digital Passport grants access to the 23-stop Asian Proxy Tour 2026. Explore the complete itinerary, five-member gallery, countdowns, and Asia route map.
              </p>
            </div>
            {onNavigateToHub && (
              <button
                type="button"
                onClick={onNavigateToHub}
                className="px-5 py-2.5 bg-[var(--color-cyber-blue)] text-white hover:bg-[var(--color-cyber-blue)]/90 font-mono-code text-xs font-bold shrink-0 shadow-xs cursor-pointer"
              >
                OPEN TOUR HUB ↗
              </button>
            )}
          </div>

          {/* Logout Action */}
          <div className="flex items-center justify-between pt-6 border-t border-[var(--color-silver)]">
            <div className="font-mono-code text-xs text-[var(--color-cool-gray)]">
              SESSION SECURE // FIREBASE AUTH
            </div>
            <div className="flex items-center gap-3">
              {onNavigateToHub && (
                <button
                  onClick={onNavigateToHub}
                  className="px-4 py-2 border border-[var(--color-cyber-blue)] text-[var(--color-cyber-blue)] hover:bg-[var(--color-ice-blue)] font-body-arial text-xs font-bold transition-colors shadow-xs"
                >
                  RETURN TO HUB
                </button>
              )}
              <button
                onClick={onLogout}
                className="px-5 py-2 bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 font-body-arial text-xs font-bold transition-colors flex items-center gap-2 shadow-xs"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>LOG OUT</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
