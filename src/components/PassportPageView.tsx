/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Lock, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Clock, 
  ExternalLink, 
  User, 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  Globe,
  Radio,
  Star
} from 'lucide-react';
import { TourPage, TOUR_PAGES, getMemberById, getTourPageByNumber } from '../data/tourData';
import { VenueMapModal } from './VenueMapModal';

interface PassportPageViewProps {
  pageNumber: string;
  onSelectPage: (pageNumber: string) => void;
  onNavigateToOverview: () => void;
  onNavigateToHub: () => void;
  onNavigateToProfile: (memberId: string) => void;
  user: any;
  nowMs: number;
}

export const PassportPageView: React.FC<PassportPageViewProps> = ({
  pageNumber,
  onSelectPage,
  onNavigateToOverview,
  onNavigateToHub,
  onNavigateToProfile,
  user,
  nowMs,
}) => {
  const page = getTourPageByNumber(pageNumber) || TOUR_PAGES[0];
  const member = getMemberById(page.memberId);
  const isEncore = page.legId === 'encore' || page.pageNumberInt === 23;

  // Unlocked calculation
  const isUnlocked = page.utcUnlockTimestamp <= nowMs;
  const msRemaining = Math.max(0, page.utcUnlockTimestamp - nowMs);
  const countdownSecs = Math.floor(msRemaining / 1000);
  const days = Math.floor(countdownSecs / 86400);
  const hours = Math.floor((countdownSecs % 86400) / 3600);
  const minutes = Math.floor((countdownSecs % 3600) / 60);
  const seconds = countdownSecs % 60;

  // Navigation pagination
  const currentIndex = TOUR_PAGES.findIndex((p) => p.pageNumber === page.pageNumber);
  const prevPage = currentIndex > 0 ? TOUR_PAGES[currentIndex - 1] : null;
  const nextPage = currentIndex < TOUR_PAGES.length - 1 ? TOUR_PAGES[currentIndex + 1] : null;

  // Google Maps modal state
  const [isMapOpen, setIsMapOpen] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 font-body-arial space-y-6">
      {/* 1. Minimal Top Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono-code border-b border-[var(--color-cool-gray)]/40 pb-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={onNavigateToOverview}
            className="inline-flex items-center gap-1.5 text-[var(--color-cyber-blue)] hover:text-[var(--color-charcoal)] font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>PASSPORT OVERVIEW</span>
          </button>
          <span className="text-[var(--color-cool-gray)]">/</span>
          <button
            type="button"
            onClick={onNavigateToHub}
            className="text-[var(--color-cool-gray)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
          >
            TOUR HUB
          </button>
          <span className="text-[var(--color-cool-gray)]">/</span>
          <span className="text-[var(--color-charcoal)] font-bold">
            PAGE {page.pageNumber} {isEncore ? '(ENCORE)' : ''}
          </span>
        </div>

        {/* Previous / Next Page Switcher */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {prevPage ? (
            <button
              type="button"
              onClick={() => onSelectPage(prevPage.pageNumber)}
              className="px-2.5 py-1 bg-white hover:bg-[var(--color-ice-blue)] border border-[var(--color-cool-gray)] text-[var(--color-charcoal)] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer text-[11px]"
              title={`Previous: Page ${prevPage.pageNumber}`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>PAGE {prevPage.pageNumber}</span>
            </button>
          ) : (
            <span className="px-2.5 py-1 bg-[var(--color-silver)]/50 border border-[var(--color-cool-gray)]/40 text-[var(--color-cool-gray)] text-[11px] cursor-not-allowed">
              START
            </span>
          )}

          {/* Quick Page Jump Dropdown */}
          <select
            value={page.pageNumber}
            onChange={(e) => onSelectPage(e.target.value)}
            className="px-2 py-1 bg-white border border-[var(--color-cool-gray)] text-[var(--color-charcoal)] font-mono-code text-[11px] font-bold cursor-pointer"
            aria-label="Select passport page"
          >
            {TOUR_PAGES.map((p) => (
              <option key={p.id} value={p.pageNumber}>
                P.{p.pageNumber} — {p.dateStr} ({p.city}) {p.utcUnlockTimestamp <= nowMs ? '✓' : '🔒'}
              </option>
            ))}
          </select>

          {nextPage ? (
            <button
              type="button"
              onClick={() => onSelectPage(nextPage.pageNumber)}
              className="px-2.5 py-1 bg-white hover:bg-[var(--color-ice-blue)] border border-[var(--color-cool-gray)] text-[var(--color-charcoal)] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer text-[11px]"
              title={`Next: Page ${nextPage.pageNumber}`}
            >
              <span>PAGE {nextPage.pageNumber}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="px-2.5 py-1 bg-[var(--color-silver)]/50 border border-[var(--color-cool-gray)]/40 text-[var(--color-cool-gray)] text-[11px] cursor-not-allowed">
              END
            </span>
          )}
        </div>
      </div>

      {/* 2. Main Passport Page Document Card */}
      <div className="bg-white document-border border-2 border-[var(--color-charcoal)] overflow-hidden shadow-sm relative">
        {/* Retro Window Chrome Header */}
        <div className="bg-[var(--color-cyber-blue)] text-white px-4 py-1.5 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isUnlocked ? 'bg-emerald-300 animate-pulse' : 'bg-amber-300'
              }`}
            ></span>
            <span className="font-bold">
              IV-APT-2026-PASSPORT-PAGE-{page.pageNumber}.dat
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="font-bold">
              {isUnlocked ? 'STATUS: UNLOCKED' : 'STATUS: LOCKED'}
            </span>
            <span className="text-white/40">|</span>
            <span className="hidden sm:inline text-white/80">DEANA TRAVEL CREDENTIAL</span>
          </div>
        </div>

        {/* Document Top Identity Banner */}
        <div className="p-6 sm:p-8 border-b border-[var(--color-silver)] bg-gradient-to-r from-white via-[var(--color-silver)]/20 to-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 bg-[var(--color-charcoal)] text-white font-mono-code text-[11px] font-bold">
                  PAGE {page.pageNumber}
                </span>
                <span className="px-2.5 py-0.5 bg-[var(--color-ice-blue)] text-[var(--color-cyber-blue)] font-mono-code text-[11px] font-bold border border-[var(--color-cyber-blue)]/30">
                  {page.legLabel}
                </span>
                {isEncore && (
                  <span className="px-2.5 py-0.5 bg-amber-500 text-white font-mono-code text-[11px] font-bold">
                    ENCORE MASTER NODE
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl text-[var(--color-charcoal)] font-bold tracking-tight pt-1">
                {page.eventName}
              </h1>

              <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--color-cyber-blue)] font-bold">
                <Calendar className="w-3.5 h-3.5" />
                <span>DATE: {page.dateStr}</span>
                <span className="text-[var(--color-cool-gray)]">•</span>
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                <span>{page.city}, {page.country}</span>
              </div>
            </div>

            {/* Locked or Unlocked Official Stamp Badge */}
            <div className="shrink-0 self-start md:self-auto">
              {isUnlocked ? (
                <div className="stamp-badge px-5 py-3 bg-emerald-50 text-center border-2 border-emerald-600 shadow-xs">
                  <div className="flex items-center justify-center gap-1.5 text-emerald-800 font-display text-sm sm:text-base font-bold tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>UNLOCKED</span>
                  </div>
                  <div className="font-mono-code text-[10px] text-emerald-700 mt-0.5 font-bold">
                    AUTHENTICATED TRAVEL DOCUMENT
                  </div>
                  <div className="font-mono-code text-[9px] text-[var(--color-cool-gray)]">
                    {page.dateStr} · PROXY PASS ACTIVE
                  </div>
                </div>
              ) : (
                <div className="stamp-badge px-5 py-3 bg-amber-50 text-center border-2 border-amber-600 shadow-xs">
                  <div className="flex items-center justify-center gap-1.5 text-amber-900 font-display text-sm sm:text-base font-bold tracking-wider">
                    <Lock className="w-4 h-4 text-amber-700" />
                    <span>LOCKED</span>
                  </div>
                  <div className="font-mono-code text-[10px] text-amber-800 mt-0.5 font-bold">
                    CONTENT SEALED UNTIL UNLOCK
                  </div>
                  <div className="font-mono-code text-[9px] text-[var(--color-cool-gray)]">
                    UNLOCKS AT 12:00 PM LOCAL
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. Member Connection & Venue Coordinates Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--color-silver)]">
          {/* Member Profile Strip */}
          <div className="md:col-span-6 p-5 sm:p-6 border-b md:border-b-0 md:border-r border-[var(--color-silver)] bg-white space-y-3">
            <div className="text-[10px] font-mono-code text-[var(--color-cool-gray)] uppercase font-bold tracking-wider">
              ASSIGNED STAY ARTIST
            </div>

            <div className="flex items-start gap-4">
              {/* Member Portrait Frame */}
              <div className="w-16 h-16 shrink-0 bg-[var(--color-silver)]/50 border border-[var(--color-cool-gray)] relative overflow-hidden flex items-center justify-center shadow-xs">
                {member?.primaryPhoto ? (
                  <img
                    src={member.primaryPhoto}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : isEncore ? (
                  <div className="flex flex-col items-center justify-center">
                    <Globe className="w-8 h-8 text-[var(--color-cyber-blue)]" />
                    <span className="font-mono-code text-[8px] font-bold text-[var(--color-charcoal)] mt-0.5">
                      OT5
                    </span>
                  </div>
                ) : (
                  <User className="w-8 h-8 text-[var(--color-cool-gray)]" />
                )}
              </div>

              <div className="space-y-1">
                <div className="font-display text-lg text-[var(--color-charcoal)] font-bold leading-tight">
                  {isEncore ? (
                    <span>OT5 (Kim Taehyung, Lee Juyeon, Jeong Yunho, Jung Sungchan, Park Sunghoon)</span>
                  ) : (
                    <>
                      <span className="text-[var(--color-cyber-blue)] font-normal">
                        {page.memberName.split(' ')[0]}
                      </span>{' '}
                      <span>{page.memberName.split(' ').slice(1).join(' ')}</span>
                    </>
                  )}
                </div>

                {member && !isEncore && (
                  <div className="flex items-center gap-1.5 font-mono-code text-xs text-[var(--color-cool-gray)]">
                    <span>{member.koreanName}</span>
                    <span>•</span>
                    <span className="text-[var(--color-cyber-blue)] font-bold">{member.group}</span>
                  </div>
                )}

                {member && !isEncore && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigateToProfile(member.id)}
                      className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--color-cyber-blue)] hover:text-[var(--color-charcoal)] font-bold underline cursor-pointer"
                    >
                      <span>VISIT {member.name.split(' ').slice(1).join(' ').toUpperCase()}'S STATION</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Venue & Timezone Coordinates */}
          <div className="md:col-span-6 p-5 sm:p-6 bg-[var(--color-silver)]/20 space-y-3">
            <div className="text-[10px] font-mono-code text-[var(--color-cool-gray)] uppercase font-bold tracking-wider">
              DESTINATION & UNLOCK SCHEDULE
            </div>

            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-base text-[var(--color-charcoal)] font-bold">
                    {page.venue}
                  </div>
                  <div className="font-body-arial text-xs text-[var(--color-cool-gray)]">
                    {page.city}, {page.country}
                  </div>
                </div>

                {!isEncore && (
                  <button
                    type="button"
                    onClick={() => setIsMapOpen(true)}
                    className="px-2.5 py-1 bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-cyber-blue)] border border-[var(--color-cyber-blue)] font-mono-code text-xs font-bold transition-colors inline-flex items-center gap-1 shrink-0 cursor-pointer shadow-2xs"
                  >
                    <span>View Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Exact Unlock Times Standard */}
              <div className="bg-white p-2.5 border border-[var(--color-cool-gray)]/50 font-mono-code text-xs space-y-0.5">
                <div className="text-[10px] text-[var(--color-cool-gray)] uppercase font-bold">
                  AUTHORITATIVE UNLOCK TIME:
                </div>
                <div className="text-[var(--color-cyber-blue)] font-bold">
                  {page.localUnlockTime} / {page.mdtUnlockTime}
                </div>
                <div className="text-[10px] text-[var(--color-cool-gray)]">
                  Timezone: {page.ianaTimezone} ({page.localTimezoneCode}) paired with GMT+8 MDT
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. State-Dependent Content Body */}
        {!isUnlocked ? (
          /* LOCKED STATE VIEW */
          <div className="p-8 sm:p-12 text-center bg-[var(--color-silver)]/30 space-y-6">
            <div className="w-16 h-16 bg-white border-2 border-amber-600 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Lock className="w-8 h-8" />
            </div>

            <div className="max-w-xl mx-auto space-y-2">
              <div className="font-mono-code text-xs text-amber-800 font-bold uppercase tracking-widest">
                PASSPORT STOP // LOCKED
              </div>
              <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold">
                Page {page.pageNumber} Unlocks on {page.dateStr}
              </h2>
              <p className="font-body-arial text-xs sm:text-sm text-[var(--color-cool-gray)] leading-relaxed">
                This digital passport stop is scheduled for chronological release at 12:00 PM local venue time ({page.localUnlockTime} · {page.mdtUnlockTime}). Full event verification logs and backstage files will unlock automatically when reached.
              </p>
            </div>

            {/* Live Countdown Display */}
            <div className="inline-block bg-white border-2 border-amber-600 p-4 shadow-sm">
              <div className="text-[10px] font-mono-code text-amber-800 font-bold uppercase tracking-wider mb-2">
                COUNTDOWN TO PAGE {page.pageNumber} UNLOCK
              </div>
              <div className="grid grid-cols-4 gap-2 text-center font-mono-code">
                <div className="bg-[var(--color-silver)]/40 p-2 min-w-[56px] border border-[var(--color-cool-gray)]">
                  <div className="text-xl sm:text-2xl font-bold text-[var(--color-charcoal)]">
                    {String(days).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">DAYS</div>
                </div>
                <div className="bg-[var(--color-silver)]/40 p-2 min-w-[56px] border border-[var(--color-cool-gray)]">
                  <div className="text-xl sm:text-2xl font-bold text-[var(--color-charcoal)]">
                    {String(hours).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">HOURS</div>
                </div>
                <div className="bg-[var(--color-silver)]/40 p-2 min-w-[56px] border border-[var(--color-cool-gray)]">
                  <div className="text-xl sm:text-2xl font-bold text-[var(--color-charcoal)]">
                    {String(minutes).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">MINS</div>
                </div>
                <div className="bg-[var(--color-silver)]/40 p-2 min-w-[56px] border border-[var(--color-cool-gray)]">
                  <div className="text-xl sm:text-2xl font-bold text-amber-600">
                    {String(seconds).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">SECS</div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onNavigateToOverview}
                className="px-5 py-2 bg-[var(--color-charcoal)] text-white hover:bg-black font-mono-code text-xs font-bold shadow-xs cursor-pointer"
              >
                RETURN TO PASSPORT OVERVIEW
              </button>
            </div>
          </div>
        ) : (
          /* UNLOCKED STATE VIEW */
          <div className="p-6 sm:p-10 space-y-8">
            {/* Informational Event Schedule Table */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--color-silver)] pb-2">
                <div className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>PUBLISHED EVENT TIMELINE & OPERATIONAL SCHEDULE</span>
                </div>
                <span className="font-mono-code text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 border border-emerald-300 font-bold">
                  VERIFIED STAGE LOGS
                </span>
              </div>

              {page.eventSchedule.length > 0 ? (
                <div className="border border-[var(--color-cool-gray)] overflow-hidden shadow-2xs">
                  <table className="w-full text-left font-body-arial text-xs border-collapse">
                    <thead>
                      <tr className="bg-[var(--color-silver)]/60 border-b border-[var(--color-cool-gray)] font-mono-code text-[11px] text-[var(--color-charcoal)]">
                        <th className="p-3 font-bold">SCHEDULED ITEM</th>
                        <th className="p-3 font-bold">TIME (LOCAL / MDT)</th>
                        <th className="p-3 font-bold hidden sm:table-cell">TIME TYPE</th>
                        <th className="p-3 font-bold">SOURCE</th>
                        <th className="p-3 font-bold text-right">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-silver)]/60 bg-white">
                      {page.eventSchedule.map((sched, idx) => (
                        <tr key={idx} className="hover:bg-[var(--color-ice-blue)]/20 transition-colors">
                          <td className="p-3 font-bold text-[var(--color-charcoal)]">
                            {sched.item}
                          </td>
                          <td className="p-3 font-mono-code font-bold text-[var(--color-cyber-blue)]">
                            {sched.time}
                          </td>
                          <td className="p-3 font-mono-code text-[10px] text-[var(--color-cool-gray)] hidden sm:table-cell uppercase">
                            {sched.timeType.replace('_', ' ')}
                          </td>
                          <td className="p-3 text-[11px] text-[var(--color-charcoal)]">
                            {sched.sourceName}
                          </td>
                          <td className="p-3 text-right">
                            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-mono-code font-bold">
                              {sched.verificationStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6 bg-[var(--color-silver)]/30 border border-dashed border-[var(--color-cool-gray)] text-center font-mono-code text-xs text-[var(--color-cool-gray)]">
                  SCHEDULE DETAILS WILL POPULATE CLOSER TO CONCERT DATE
                </div>
              )}
            </div>

            {/* Special Section: ENCORE (Page 23) vs Regular Stop Notes */}
            {isEncore ? (
              <div className="bg-gradient-to-r from-[var(--color-ice-blue)]/60 to-white border-2 border-[var(--color-cyber-blue)] p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--color-cyber-blue)] font-bold">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>ENCORE // GLOBAL MASTER CONVERGENCE BRIEFING</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-body-arial">
                  <div className="bg-white p-4 border border-[var(--color-cool-gray)]/60 space-y-2">
                    <div className="font-mono-code text-[11px] font-bold text-[var(--color-cyber-blue)]">
                      01 · ROLE-REVERSAL LOGS
                    </div>
                    <p className="text-[var(--color-charcoal)] leading-relaxed text-[11px]">
                      Backstage chronicles showcasing each of the ICONIC FIVE members engaging across roles, unseen rehearsals, and collaborative archives.
                    </p>
                  </div>

                  <div className="bg-white p-4 border border-[var(--color-cool-gray)]/60 space-y-2">
                    <div className="font-mono-code text-[11px] font-bold text-amber-600">
                      02 · SINGLE QR ACTIVATION
                    </div>
                    <p className="text-[var(--color-charcoal)] leading-relaxed text-[11px]">
                      The 5th anniversary decentralized single QR release structure. Scheduled for terminal broadcast activation in Phase 5.
                    </p>
                  </div>

                  <div className="bg-white p-4 border border-[var(--color-cool-gray)]/60 space-y-2">
                    <div className="font-mono-code text-[11px] font-bold text-emerald-600">
                      03 · WE_ICONIC TEASER
                    </div>
                    <p className="text-[var(--color-charcoal)] leading-relaxed text-[11px]">
                      The forward-looking campaign transmission bridging the 2026 Proxy Tour into the 2027 STAY collective universe.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Regular Event Context / Notes */
              <div className="bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)]/50 p-5 space-y-2 text-xs">
                <div className="font-mono-code text-[11px] text-[var(--color-charcoal)] font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-cyber-blue)]" />
                  <span>PASSPORT RECORD // AUTHENTICATED DEANA ITINERARY ENTRY</span>
                </div>
                <p className="font-body-arial text-[var(--color-charcoal)] leading-relaxed">
                  {page.notes || `Official travel credential for ${page.eventName} at ${page.venue} (${page.city}, ${page.country}). This page is permanently preserved in your ICONIC FIVE 2026 digital passport.`}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 5. Bottom Navigation Bar */}
        <div className="bg-[var(--color-silver)]/40 px-6 py-4 border-t border-[var(--color-silver)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code">
          <button
            type="button"
            onClick={onNavigateToOverview}
            className="px-4 py-2 bg-white hover:bg-[var(--color-ice-blue)] border border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-bold inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO PASSPORT OVERVIEW</span>
          </button>

          <div className="flex items-center gap-3">
            {prevPage && (
              <button
                type="button"
                onClick={() => onSelectPage(prevPage.pageNumber)}
                className="text-[var(--color-cyber-blue)] hover:underline font-bold cursor-pointer"
              >
                ← PAGE {prevPage.pageNumber}
              </button>
            )}

            {prevPage && nextPage && <span className="text-[var(--color-cool-gray)]">•</span>}

            {nextPage && (
              <button
                type="button"
                onClick={() => onSelectPage(nextPage.pageNumber)}
                className="text-[var(--color-cyber-blue)] hover:underline font-bold cursor-pointer"
              >
                PAGE {nextPage.pageNumber} →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Google Maps Venue Modal */}
      {!isEncore && (
        <VenueMapModal
          isOpen={isMapOpen}
          onClose={() => setIsMapOpen(false)}
          venueQuery={page.venueQuery}
          venueLabel={page.venue}
          cityLabel={`${page.city}, ${page.country}`}
          dateLabel={page.dateStr}
        />
      )}
    </div>
  );
};
