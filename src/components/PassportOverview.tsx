/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  MapPin, 
  Calendar, 
  Clock, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  ExternalLink,
  Award,
  Sparkles,
  User,
  LogOut,
  Layers,
  ChevronRight,
  Globe
} from 'lucide-react';
import { 
  TOUR_PAGES, 
  TOUR_LEGS, 
  TourPage, 
  getCampaignMetrics, 
  getNextUpcomingUnlock,
  getUnlockedPages,
  getMemberById
} from '../data/tourData';
import { doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError } from '../lib/firebase';

interface PassportOverviewProps {
  user: any;
  onSelectPage: (pageNumber: string) => void;
  onNavigateToHub: () => void;
  onNavigateToDirectory?: () => void;
  onLogout?: () => void;
  nowMs: number;
  onSetSimulationTime?: (timeMs: number | null) => void;
  isSimulating?: boolean;
}

export const PassportOverview: React.FC<PassportOverviewProps> = ({
  user,
  onSelectPage,
  onNavigateToHub,
  onNavigateToDirectory,
  onLogout,
  nowMs,
  onSetSimulationTime,
  isSimulating = false,
}) => {
  const [activeLegFilter, setActiveLegFilter] = useState<'all' | 'leg1' | 'leg2' | 'leg3' | 'encore'>('all');
  const [profileData, setProfileData] = useState<any>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Fetch traveler profile credential
  useEffect(() => {
    async function fetchProfile() {
      if (!user?.uid) {
        setLoadingProfile(false);
        return;
      }
      try {
        const docRef = doc(db, 'users', user.uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setProfileData(snap.data());
        } else {
          setProfileData({
            displayName: user.displayName || 'DEANA Traveler',
            email: user.email,
            passportId: user.passportId || 'IF-2026-8492',
            accountStatus: 'REGISTERED',
            createdAt: { seconds: Date.now() / 1000 },
          });
        }
      } catch (err) {
        handleFirestoreError(err, 'read', `users/${user.uid}`);
        setProfileData({
          displayName: user.displayName || 'DEANA Traveler',
          email: user.email,
          passportId: user.passportId || 'IF-2026-8492',
          accountStatus: 'REGISTERED',
        });
      } finally {
        setLoadingProfile(false);
      }
    }
    fetchProfile();
  }, [user]);

  const metrics = getCampaignMetrics(nowMs);
  const nextUnlock = getNextUpcomingUnlock(nowMs);
  const unlockedPages = getUnlockedPages(nowMs);
  const lockedCount = 23 - unlockedPages.length;

  // Filtered pages based on leg tabs
  const filteredPages = TOUR_PAGES.filter((page) => {
    if (activeLegFilter === 'all') return true;
    return page.legId === activeLegFilter;
  });

  // Countdown calculations for upcoming unlock
  const countdownSecs = nextUnlock ? Math.floor(nextUnlock.msRemaining / 1000) : 0;
  const days = Math.floor(countdownSecs / 86400);
  const hours = Math.floor((countdownSecs % 86400) / 3600);
  const minutes = Math.floor((countdownSecs % 3600) / 60);
  const seconds = countdownSecs % 60;

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '2026.11.30';
    if (timestamp.seconds) {
      const d = new Date(timestamp.seconds * 1000);
      return `${d.getUTCFullYear()}.${d.getUTCMonth() + 1}.${d.getUTCDate()}`;
    }
    return '2026.11.30';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 font-body-arial space-y-8">
      {/* 1. Main Document Shell */}
      <div className="bg-white document-border border-2 border-[var(--color-charcoal)] overflow-hidden shadow-sm">
        {/* Retro Window Chrome Title */}
        <div className="bg-[var(--color-cyber-blue)] text-white px-4 py-1.5 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-soft-teal)] animate-ping"></span>
            <span className="font-bold">IV-APT-2026-DIGITAL-PASSPORT-ENGINE.exe</span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="text-white/80 hidden sm:inline">23-PAGE DECENTRALIZED PROXY TOUR</span>
            {onLogout && (
              <span className="px-1.5 bg-red-600 text-white font-bold cursor-pointer" onClick={onLogout}>
                EXIT
              </span>
            )}
          </div>
        </div>

        {/* 2. Official Traveler Credential Card (Preserving Phase 1 Passport Issue) */}
        <div className="p-6 sm:p-8 border-b border-[var(--color-silver)] bg-gradient-to-r from-white via-[var(--color-silver)]/20 to-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-[var(--color-ice-blue)] text-[var(--color-cyber-blue)] text-xs font-mono-code px-3 py-1 font-bold border border-[var(--color-cyber-blue)]/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>OFFICIAL DIGITAL PASSPORT CREDENTIAL</span>
              </div>
              <h1 className="font-display text-2xl sm:text-4xl text-[var(--color-charcoal)] font-bold tracking-tight">
                DIGITAL PASSPORT // 23 STOPS
              </h1>
              <div className="font-mono-code text-xs text-[var(--color-cool-gray)]">
                STAY: ICONIC FIVE ASIAN PROXY TOUR 2026 · CAMPAIGN DATES: 2026.12.1 TO 2026.12.28
              </div>
            </div>

            {/* Visa Approved Stamp */}
            <div className="stamp-badge px-6 py-3.5 bg-[var(--color-ice-blue)]/60 text-center border-2 border-[var(--color-cyber-blue)] shadow-xs shrink-0 self-start md:self-auto">
              <div className="font-display text-base sm:text-lg text-[var(--color-cyber-blue)] tracking-widest font-bold">
                VISA APPROVED
              </div>
              <div className="font-mono-code text-[10px] text-[var(--color-charcoal)] mt-0.5">
                PASSPORT #{profileData?.passportId || 'IF-2026-8492'}
              </div>
              <div className="font-mono-code text-[9px] text-[var(--color-cool-gray)]">
                DEANA: @{profileData?.displayName || user?.displayName || user?.email?.split('@')[0] || 'Traveler'}
              </div>
            </div>
          </div>

          {/* Traveler Details Micro-Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono-code mt-6 pt-4 border-t border-[var(--color-silver)]">
            <div className="bg-[var(--color-silver)]/40 p-2.5 border border-[var(--color-cool-gray)]/40">
              <span className="text-[10px] text-[var(--color-cool-gray)] block font-bold">PASSPORT ID:</span>
              <span className="font-bold text-[var(--color-cyber-blue)]">{profileData?.passportId || 'IF-2026-8492'}</span>
            </div>
            <div className="bg-[var(--color-silver)]/40 p-2.5 border border-[var(--color-cool-gray)]/40">
              <span className="text-[10px] text-[var(--color-cool-gray)] block font-bold">DEANA HOLDER:</span>
              <span className="font-bold text-[var(--color-charcoal)] truncate block">
                {profileData?.displayName || user?.displayName || user?.email?.split('@')[0] || 'DEANA Traveler'}
              </span>
            </div>
            <div className="bg-[var(--color-silver)]/40 p-2.5 border border-[var(--color-cool-gray)]/40">
              <span className="text-[10px] text-[var(--color-cool-gray)] block font-bold">TOTAL PAGES:</span>
              <span className="font-bold text-[var(--color-charcoal)]">23 PAGES (4 LEGS)</span>
            </div>
            <div className="bg-[var(--color-silver)]/40 p-2.5 border border-[var(--color-cool-gray)]/40">
              <span className="text-[10px] text-[var(--color-cool-gray)] block font-bold">PASSPORT STATUS:</span>
              <span className="font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>ACTIVE & VERIFIED</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3. Campaign Unlock Summary & Upcoming Countdown Bar */}
        <div className="p-6 sm:p-8 bg-[var(--color-silver)]/20 border-b border-[var(--color-silver)] space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left: Metrics & Progress */}
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <div className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold">
                  PASSPORT ACCESSIBILITY METRICS
                </div>
                <div className="font-mono-code text-xs font-bold text-[var(--color-charcoal)]">
                  {metrics.unlockedCount} UNLOCKED / {lockedCount} LOCKED ({metrics.progressPercent}%)
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3.5 bg-white border border-[var(--color-cool-gray)] overflow-hidden shadow-inner">
                <div
                  className="h-full bg-[var(--color-cyber-blue)] transition-all duration-500"
                  style={{ width: `${Math.max(4, metrics.progressPercent)}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono-code">
                <div className="bg-white p-2 border border-[var(--color-cool-gray)]/60">
                  <div className="text-base font-bold text-emerald-700">{metrics.unlockedCount}</div>
                  <div className="text-[9px] text-[var(--color-cool-gray)] font-bold uppercase">Unlocked Pages</div>
                </div>
                <div className="bg-white p-2 border border-[var(--color-cool-gray)]/60">
                  <div className="text-base font-bold text-amber-700">{lockedCount}</div>
                  <div className="text-[9px] text-[var(--color-cool-gray)] font-bold uppercase">Locked Pages</div>
                </div>
                <div className="bg-white p-2 border border-[var(--color-cool-gray)]/60">
                  <div className="text-base font-bold text-[var(--color-cyber-blue)]">23</div>
                  <div className="text-[9px] text-[var(--color-cool-gray)] font-bold uppercase">Total Stops</div>
                </div>
              </div>
            </div>

            {/* Right: Upcoming Unlock Countdown */}
            <div className="md:col-span-5 bg-white p-4 border border-[var(--color-cyber-blue)] shadow-xs space-y-2">
              <div className="flex items-center justify-between text-xs font-mono-code">
                <div className="flex items-center gap-1.5 font-bold text-[var(--color-cyber-blue)]">
                  <Clock className="w-3.5 h-3.5 text-red-600 animate-pulse" />
                  <span>NEXT PASSPORT UNLOCK</span>
                </div>
                {nextUnlock && (
                  <span className="font-bold text-[var(--color-charcoal)]">
                    PAGE {nextUnlock.page.pageNumber}
                  </span>
                )}
              </div>

              {nextUnlock ? (
                <>
                  <div className="font-display text-sm font-bold text-[var(--color-charcoal)] truncate">
                    {nextUnlock.page.memberName} — {nextUnlock.page.city}
                  </div>
                  <div className="font-mono-code text-[11px] text-[var(--color-cool-gray)]">
                    {nextUnlock.page.dateStr} · {nextUnlock.page.localUnlockTime} / {nextUnlock.page.mdtUnlockTime}
                  </div>

                  {/* Countdown Blocks */}
                  <div className="grid grid-cols-4 gap-1.5 text-center font-mono-code pt-1">
                    <div className="bg-[var(--color-silver)]/40 p-1.5 border border-[var(--color-cool-gray)]/50">
                      <div className="text-base font-bold text-[var(--color-cyber-blue)]">
                        {String(days).padStart(2, '0')}
                      </div>
                      <div className="text-[8px] text-[var(--color-cool-gray)] font-bold">DAYS</div>
                    </div>
                    <div className="bg-[var(--color-silver)]/40 p-1.5 border border-[var(--color-cool-gray)]/50">
                      <div className="text-base font-bold text-[var(--color-cyber-blue)]">
                        {String(hours).padStart(2, '0')}
                      </div>
                      <div className="text-[8px] text-[var(--color-cool-gray)] font-bold">HOURS</div>
                    </div>
                    <div className="bg-[var(--color-silver)]/40 p-1.5 border border-[var(--color-cool-gray)]/50">
                      <div className="text-base font-bold text-[var(--color-cyber-blue)]">
                        {String(minutes).padStart(2, '0')}
                      </div>
                      <div className="text-[8px] text-[var(--color-cool-gray)] font-bold">MINS</div>
                    </div>
                    <div className="bg-[var(--color-silver)]/40 p-1.5 border border-[var(--color-cool-gray)]/50">
                      <div className="text-base font-bold text-[var(--color-soft-teal)]">
                        {String(seconds).padStart(2, '0')}
                      </div>
                      <div className="text-[8px] text-[var(--color-cool-gray)] font-bold">SECS</div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-2 text-center text-xs font-mono-code text-emerald-700 font-bold">
                  ✓ ALL 23 PAGES HAVE UNLOCKED
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4. Campaign Leg Tabs & Filter Bar */}
        <div className="px-6 sm:px-8 pt-6 pb-2 border-b border-[var(--color-silver)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code">
            <button
              type="button"
              onClick={() => setActiveLegFilter('all')}
              className={`px-3 py-1.5 font-bold border transition-colors cursor-pointer ${
                activeLegFilter === 'all'
                  ? 'bg-[var(--color-charcoal)] text-white border-[var(--color-charcoal)]'
                  : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
              }`}
            >
              ALL PAGES (23)
            </button>

            <button
              type="button"
              onClick={() => setActiveLegFilter('leg1')}
              className={`px-3 py-1.5 font-bold border transition-colors cursor-pointer ${
                activeLegFilter === 'leg1'
                  ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                  : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
              }`}
            >
              LEG 1 · OPENING (01–07)
            </button>

            <button
              type="button"
              onClick={() => setActiveLegFilter('leg2')}
              className={`px-3 py-1.5 font-bold border transition-colors cursor-pointer ${
                activeLegFilter === 'leg2'
                  ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                  : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
              }`}
            >
              LEG 2 · DALIATIME (08–11)
            </button>

            <button
              type="button"
              onClick={() => setActiveLegFilter('leg3')}
              className={`px-3 py-1.5 font-bold border transition-colors cursor-pointer ${
                activeLegFilter === 'leg3'
                  ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                  : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
              }`}
            >
              LEG 3 · CLOSING (12–22)
            </button>

            <button
              type="button"
              onClick={() => setActiveLegFilter('encore')}
              className={`px-3 py-1.5 font-bold border transition-colors cursor-pointer ${
                activeLegFilter === 'encore'
                  ? 'bg-amber-600 text-white border-[var(--color-charcoal)]'
                  : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
              }`}
            >
              ENCORE (23)
            </button>
          </div>

          <div className="font-mono-code text-[11px] text-[var(--color-cool-gray)] hidden md:block">
            CLICK ANY PAGE TO INSPECT DETAILS
          </div>
        </div>

        {/* 5. 23-Page Grid View */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPages.map((page) => {
              const isPageUnlocked = page.utcUnlockTimestamp <= nowMs;
              const member = getMemberById(page.memberId);
              const isEncore = page.legId === 'encore';

              return (
                <div
                  key={page.id}
                  onClick={() => onSelectPage(page.pageNumber)}
                  className={`group border transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-2xs hover:shadow-md relative overflow-hidden bg-white ${
                    isPageUnlocked
                      ? 'border-[var(--color-cool-gray)] hover:border-[var(--color-cyber-blue)]'
                      : 'border-[var(--color-cool-gray)]/60 hover:border-[var(--color-charcoal)] opacity-90'
                  }`}
                >
                  {/* Top Color Stripe of Member */}
                  <div
                    className="h-1.5 w-full"
                    style={{
                      backgroundColor: isEncore
                        ? '#d97706'
                        : member?.memberColorHex || 'var(--color-cyber-blue)',
                    }}
                  ></div>

                  <div className="p-4 space-y-3">
                    {/* Page Number & Unlock Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono-code text-xs font-bold px-2 py-0.5 bg-[var(--color-charcoal)] text-white shadow-2xs">
                          PAGE {page.pageNumber}
                        </span>
                        {isEncore && (
                          <span className="font-mono-code text-[10px] font-bold px-1.5 py-0.5 bg-amber-500 text-white">
                            ENCORE
                          </span>
                        )}
                      </div>

                      {/* State Badge */}
                      {isPageUnlocked ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono-code text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>UNLOCKED</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-900 border border-amber-400 font-mono-code text-[10px] font-bold">
                          <Lock className="w-3 h-3 text-amber-700" />
                          <span>LOCKED</span>
                        </span>
                      )}
                    </div>

                    {/* Member & Date Strip */}
                    <div className="flex items-center justify-between text-xs font-mono-code">
                      <div className="flex items-center gap-1.5 text-[var(--color-charcoal)] font-bold">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{
                            backgroundColor: isEncore
                              ? '#d97706'
                              : member?.memberColorHex || 'var(--color-cyber-blue)',
                          }}
                        ></span>
                        <span>{page.memberName}</span>
                      </div>
                      <span className="text-[var(--color-cyber-blue)] font-bold">{page.dateStr}</span>
                    </div>

                    {/* Event Name */}
                    <h3 className="font-display text-base font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-cyber-blue)] transition-colors line-clamp-2 leading-snug">
                      {page.eventName}
                    </h3>

                    {/* Venue & Destination */}
                    <div className="flex items-start gap-1.5 text-xs text-[var(--color-cool-gray)] font-body-arial">
                      <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                      <div className="line-clamp-1">
                        <span className="font-bold text-[var(--color-charcoal)]">{page.venue}</span>
                        <span> — </span>
                        <span>{page.city}, {page.country}</span>
                      </div>
                    </div>

                    {/* Schedule Micro-Box */}
                    <div className="bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)]/40 p-2 font-mono-code text-[11px] space-y-0.5">
                      <div className="text-[9px] text-[var(--color-cool-gray)] uppercase font-bold">
                        UNLOCK SCHEDULE:
                      </div>
                      <div className="text-[var(--color-cyber-blue)] font-bold">
                        {page.localUnlockTime} / {page.mdtUnlockTime}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="bg-[var(--color-silver)]/30 px-4 py-2 border-t border-[var(--color-silver)] flex items-center justify-between text-xs font-mono-code">
                    <span className="text-[10px] text-[var(--color-cool-gray)]">
                      {isPageUnlocked ? 'COMPLETE FILE READY' : 'PRE-TOUR SEALED'}
                    </span>
                    <span className="text-[var(--color-cyber-blue)] font-bold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      <span>OPEN PAGE</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6. Standard & Information Footer Bar */}
        <div className="bg-[var(--color-silver)]/40 px-6 py-4 border-t border-[var(--color-silver)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-code text-[var(--color-cool-gray)]">
          <div>
            <span>MDT = MY DIARIES TIME (GMT+8). ALL UNLOCKS AT 12:00 PM VENUE-LOCAL TIME.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onNavigateToHub}
              className="hover:text-[var(--color-charcoal)] hover:underline font-bold text-[var(--color-cyber-blue)] cursor-pointer"
            >
              RETURN TO TOUR HUB →
            </button>
          </div>
        </div>
      </div>

      {/* 7. Acceptance Testing Simulation Toolbar (Collapsible) */}
      {onSetSimulationTime && (
        <div className="bg-white border-2 border-dashed border-[var(--color-cool-gray)] p-4 document-border text-xs font-mono-code space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--color-silver)] pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span className="font-bold text-[var(--color-charcoal)]">
                CAMPAIGN TIME SIMULATOR // ACCEPTANCE TEST TOOLBAR
              </span>
              {isSimulating && (
                <span className="bg-amber-100 text-amber-800 px-2 py-0.2 border border-amber-300 text-[10px] font-bold">
                  SIMULATION ACTIVE
                </span>
              )}
            </div>

            <div className="text-[10px] text-[var(--color-cool-gray)]">
              TEST REPRESENTATIVE CASES (SECTION 13)
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSetSimulationTime(null)}
              className={`px-2.5 py-1 text-[11px] font-bold border transition-colors ${
                !isSimulating
                  ? 'bg-[var(--color-charcoal)] text-white border-[var(--color-charcoal)]'
                  : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
              }`}
            >
              REAL CLOCK (LIVE SYSTEM)
            </button>

            {/* Case 1: Before Page 1 unlocks */}
            <button
              type="button"
              onClick={() => onSetSimulationTime(Date.UTC(2026, 10, 30, 12, 0, 0))} // 2026.11.30
              className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-charcoal)] border border-[var(--color-cool-gray)]"
              title="Test Case 1: Before Page 1 unlocks (2026.11.30)"
            >
              1: PRE-TOUR (NOV 30)
            </button>

            {/* Case 2: After Page 1 unlocks */}
            <button
              type="button"
              onClick={() => onSetSimulationTime(Date.UTC(2026, 11, 1, 6, 0, 0))} // 2026.12.1 15:00 JST
              className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-charcoal)] border border-[var(--color-cool-gray)]"
              title="Test Case 2: After Page 1 unlocks (2026.12.1)"
            >
              2: DAY 1 (DEC 1)
            </button>

            {/* Case 3 & 4: Simultaneous Unlock (Kaohsiung Page 4 & 5) */}
            <button
              type="button"
              onClick={() => onSetSimulationTime(Date.UTC(2026, 11, 5, 4, 30, 0))} // 2026.12.5 12:30 CST
              className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-charcoal)] border border-[var(--color-cool-gray)]"
              title="Test Case 3 & 4: Pages 4 & 5 Simultaneous Unlock (2026.12.5 Kaohsiung)"
            >
              3 & 4: SIMULTANEOUS (DEC 5)
            </button>

            {/* Case 5: Different Timezones (Page 8/9 Tokyo 03:00 UTC vs Page 10 KL 04:00 UTC) */}
            <button
              type="button"
              onClick={() => onSetSimulationTime(Date.UTC(2026, 11, 12, 3, 30, 0))} // 2026.12.12 12:30 JST (11:30 MYT - KL still locked!)
              className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-charcoal)] border border-[var(--color-cool-gray)]"
              title="Test Case 5: Dual Timezones (Tokyo 12:30 PM JST unlocked, KL 11:30 AM MYT locked!)"
            >
              5: DUAL TIMEZONES (DEC 12)
            </button>

            {/* Case 6: All pages unlocked */}
            <button
              type="button"
              onClick={() => onSetSimulationTime(Date.UTC(2026, 11, 29, 0, 0, 0))} // 2026.12.29
              className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-charcoal)] border border-[var(--color-cool-gray)]"
              title="Test Case 6: All 23 Pages Unlocked (2026.12.29)"
            >
              6: ALL 23 UNLOCKED (DEC 29)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
