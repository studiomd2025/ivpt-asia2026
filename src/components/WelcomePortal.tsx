/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin, Star, User, Camera, X } from 'lucide-react';
import { VenueMapModal } from './VenueMapModal';

import { TOUR_PAGES, getNextUpcomingUnlock, getUnlockedPages } from '../data/tourData';

interface WelcomePortalProps {
  onNavigate: (view: 'register' | 'login' | 'directory') => void;
  user: any;
}

interface StayMember {
  id: string;
  code: string;
  name: string;
  initials: string;
}

const STAY_MEMBERS: StayMember[] = [
  { id: 'kim-taehyung', code: 'STAY-01', name: 'Taehyung', initials: 'KT' },
  { id: 'lee-juyeon', code: 'STAY-02', name: 'Juyeon', initials: 'LJ' },
  { id: 'jeong-yunho', code: 'STAY-03', name: 'Yunho', initials: 'JY' },
  { id: 'jung-sungchan', code: 'STAY-04', name: 'Sungchan', initials: 'JS' },
  { id: 'park-sunghoon', code: 'STAY-05', name: 'Sunghoon', initials: 'PS' },
];

export const WelcomePortal: React.FC<WelcomePortalProps> = ({ onNavigate, user }) => {
  const [nowMs, setNowMs] = useState<number>(Date.now());

  const [mapModalData, setMapModalData] = useState({
    isOpen: false,
    venueQuery: 'Tokyo Dome, Tokyo, Japan',
    venueLabel: 'Tokyo Dome Arena 04',
    cityLabel: 'Tokyo, Japan',
    dateLabel: '2026.12.1',
  });

  const [selectedMember, setSelectedMember] = useState<StayMember | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nextUnlock = getNextUpcomingUnlock(nowMs);
  const countdownSecs = nextUnlock ? Math.floor(nextUnlock.msRemaining / 1000) : 0;
  const days = Math.floor(countdownSecs / 86400);
  const hours = Math.floor((countdownSecs % 86400) / 3600);
  const minutes = Math.floor((countdownSecs % 3600) / 60);
  const seconds = countdownSecs % 60;

  useEffect(() => {
    if (!selectedMember) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMember]);

  const username = user?.displayName || user?.email?.split('@')[0] || 'guest';

  const handleOpenMap = () => {
    setMapModalData({
      isOpen: true,
      venueQuery: 'Tokyo Dome, Tokyo, Japan',
      venueLabel: 'Tokyo Dome Arena 04',
      cityLabel: 'Tokyo, Japan',
      dateLabel: '2026.12.01',
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 font-body-arial space-y-8">
      {/* Main Visa Document Card with Retro Window Chrome */}
      <div className="bg-white document-border relative overflow-hidden border-2 border-[var(--color-charcoal)]">
        {/* Retro OS Window Title Bar */}
        <div className="bg-[var(--color-cyber-blue)] text-white px-3 py-1.5 flex items-center justify-between text-xs font-mono-code border-b border-[var(--color-charcoal)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-soft-teal)] animate-ping"></span>
            <span className="font-bold">IV-APT-2026-VISA-AUTH.exe</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="px-1.5 bg-white/25 text-white text-[10px] cursor-pointer">_</span>
            <span className="px-1.5 bg-white/25 text-white text-[10px] cursor-pointer">□</span>
            <span className="px-1.5 bg-red-600 text-white text-[10px] cursor-pointer font-bold">X</span>
          </div>
        </div>

        {/* Top Greeting Bar */}
        <div className="bg-[var(--color-charcoal)] text-white px-6 py-2 flex items-center justify-end text-xs font-mono-code border-b border-[var(--color-cool-gray)]">
          <div className="text-[var(--color-silver)] font-bold">Hi, DEANA @{username}!</div>
        </div>

        {/* Hero Header Section with Background Image */}
        <div className="relative overflow-hidden bg-[var(--color-charcoal)] text-white p-8 sm:p-12 min-h-[300px] flex flex-col justify-end">
          {/* Background Image Container with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/iconic_five_members_banner_1796056117335.jpg"
              alt="Iconic Five Tour Members"
              className="w-full h-full object-cover object-center opacity-45 scale-105 filter contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/95 via-[var(--color-charcoal)]/60 to-transparent"></div>
          </div>

          {/* Main Title Overlay */}
          <div className="relative z-10">
            <h1 className="font-display text-3xl sm:text-5xl text-white tracking-tight drop-shadow-md">
              ICONIC FIVE
            </h1>
            <div className="font-display text-xl sm:text-2xl text-[var(--color-ice-blue)] mt-1 drop-shadow-sm">
              ASIAN PROXY TOUR 2026
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-6">
          {/* Tour City Section: Page 01 Unlocked & Happening Right Now */}
          <div className="bg-[var(--color-ice-blue)]/60 border-2 border-[var(--color-cyber-blue)] p-6 relative shadow-inner">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[var(--color-cyber-blue)] font-mono-code text-xs font-bold">
                  <MapPin className="w-4 h-4 text-red-600 animate-bounce" />
                  <span>TOKYO DOME // 2026.12.1</span>
                  <span className="bg-emerald-600 text-white text-[10px] px-2 py-0.5 font-bold uppercase tracking-wider animate-pulse ml-1">
                    LIVE NOW · UNLOCKED
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-display text-base text-[var(--color-charcoal)] font-bold">
                    Tokyo, Japan
                  </h3>
                  {/* Member Pill */}
                  <span className="inline-flex items-center gap-1 bg-[var(--color-cyber-blue)] text-white px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-bold shadow-xs border border-[var(--color-soft-teal)]">
                    <Star className="w-3 h-3 text-[var(--color-soft-teal)] fill-[var(--color-soft-teal)]" />
                    Sunghoon
                  </span>
                  <span className="text-xs font-mono-code text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 border border-emerald-300">
                    BLOOD SAGA World Tour Night 1
                  </span>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => handleOpenMap()}
                    className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--color-cyber-blue)] underline hover:font-bold mt-1 cursor-pointer bg-transparent border-0 p-0"
                  >
                    <span>[View Venue Map]</span>
                  </button>
                </div>
              </div>

              {/* Next Upcoming Unlock Countdown (Page 02) */}
              <div className="space-y-1 text-center md:text-right">
                <div className="text-[10px] font-mono-code text-[var(--color-cyber-blue)] font-bold uppercase tracking-wider">
                  NEXT UNLOCK // PAGE 02 (DEC 2)
                </div>
                <div className="grid grid-cols-4 gap-2 text-center font-mono-code">
                  <div className="bg-white border border-[var(--color-cyber-blue)] p-2 min-w-[56px] shadow-xs">
                    <div className="text-lg sm:text-xl font-bold text-[var(--color-cyber-blue)]">
                      {String(days).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">DAYS</div>
                  </div>
                  <div className="bg-white border border-[var(--color-cyber-blue)] p-2 min-w-[56px] shadow-xs">
                    <div className="text-lg sm:text-xl font-bold text-[var(--color-cyber-blue)]">
                      {String(hours).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">HOURS</div>
                  </div>
                  <div className="bg-white border border-[var(--color-cyber-blue)] p-2 min-w-[56px] shadow-xs">
                    <div className="text-lg sm:text-xl font-bold text-[var(--color-cyber-blue)]">
                      {String(minutes).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">MINS</div>
                  </div>
                  <div className="bg-white border border-[var(--color-cyber-blue)] p-2 min-w-[56px] shadow-xs">
                    <div className="text-lg sm:text-xl font-bold text-[var(--color-soft-teal)]">
                      {String(seconds).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] text-[var(--color-cool-gray)] font-bold">SECS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTA Area */}
          <div className="bg-[var(--color-ice-blue)]/60 border border-[var(--color-cyber-blue)]/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-body-arial text-sm text-[var(--color-charcoal)] font-bold">
                Ready to obtain your Digital Passport?
              </div>
              <div className="font-body-arial text-xs text-[var(--color-cool-gray)] mt-1">
                Registration requires valid email and secure password setup.
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => onNavigate('login')}
                className="flex-1 sm:flex-none px-5 py-2.5 border border-[var(--color-cyber-blue)] text-[var(--color-cyber-blue)] bg-white hover:bg-[var(--color-ice-blue)] font-body-arial text-xs font-bold transition-colors text-center shadow-xs"
              >
                LOGIN
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="flex-1 sm:flex-none px-6 py-2.5 bg-[var(--color-cyber-blue)] text-white hover:bg-[var(--color-cyber-blue)]/90 font-body-arial text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>CREATE PASSPORT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Meet the ICONIC FIVE (Members Directory) */}
          <div className="border border-[var(--color-cool-gray)] bg-[var(--color-silver)]/40 p-5">
            <div className="pb-3 mb-4 border-b border-[var(--color-cool-gray)]/50 flex items-center justify-between">
              <div className="font-display text-xs sm:text-sm text-[var(--color-charcoal)] tracking-wide">
                Meet the ICONIC FIVE
              </div>
              <button
                type="button"
                onClick={() => onNavigate('directory')}
                className="font-mono-code text-[11px] text-[var(--color-cyber-blue)] hover:underline font-bold cursor-pointer"
              >
                OPEN MEMBER DIRECTORY →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {STAY_MEMBERS.map((member) => (
                <a
                  key={member.id}
                  href={`#stay-${member.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedMember(member);
                  }}
                  className="group bg-white border border-[var(--color-cool-gray)] hover:border-[var(--color-cyber-blue)] p-2 flex flex-col transition-colors shadow-xs"
                >
                  {/* Retro Digital Image Placeholder Frame (1:1 aspect square) */}
                  <div className="aspect-square w-full bg-[var(--color-silver)]/70 border border-[var(--color-cool-gray)]/60 group-hover:border-[var(--color-cyber-blue)] group-hover:bg-[var(--color-ice-blue)]/50 relative flex flex-col items-center justify-center overflow-hidden transition-colors">
                    <User className="w-8 h-8 text-[var(--color-cool-gray)] group-hover:text-[var(--color-cyber-blue)] transition-colors" />
                    <div className="mt-1.5 flex items-center gap-1 font-mono-code text-[9px] text-[var(--color-cool-gray)]">
                      <Camera className="w-2.5 h-2.5" />
                      <span>PHOTO SOON</span>
                    </div>
                  </div>

                  {/* Clickable Member Link Label */}
                  <div className="pt-2 pb-1 text-center">
                    <span className="font-body-arial text-xs font-bold text-[var(--color-cyber-blue)] underline group-hover:text-[var(--color-charcoal)] leading-tight block">
                      {member.name}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>


      {/* In-App Venue Maps Modal (Google Maps Embed API) */}
      <VenueMapModal
        isOpen={mapModalData.isOpen}
        onClose={() => setMapModalData((prev) => ({ ...prev, isOpen: false }))}
        venueQuery={mapModalData.venueQuery}
        venueLabel={mapModalData.venueLabel}
        cityLabel={mapModalData.cityLabel}
        dateLabel={mapModalData.dateLabel}
      />

      {/* In-App Member Link Preview Modal (Phase 2 Placeholder) */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 bg-[var(--color-charcoal)]/70 flex items-center justify-center p-4 font-body-arial"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-white border-2 border-[var(--color-charcoal)] w-full max-w-md document-border overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[var(--color-cyber-blue)] text-white px-3 py-1.5 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
              <span id="member-modal-title" className="font-bold">
                STAY_MEMBER // {selectedMember.code}.dat
              </span>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close member preview"
                className="px-1.5 bg-red-600 text-white text-[10px] font-bold hover:bg-red-700 cursor-pointer"
              >
                X
              </button>
            </div>

            <div className="p-5">
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <div className="w-28 h-28 shrink-0 bg-[var(--color-silver)] border border-[var(--color-cool-gray)] flex flex-col items-center justify-center relative">
                  <span className="absolute top-1 left-1 font-mono-code text-[9px] bg-white px-1 border border-[var(--color-cool-gray)]">
                    {selectedMember.initials}
                  </span>
                  <User className="w-10 h-10 text-[var(--color-cool-gray)]" />
                  <span className="font-mono-code text-[9px] text-[var(--color-cool-gray)] mt-1">
                    IMAGE PENDING
                  </span>
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <div className="font-mono-code text-[11px] text-[var(--color-cyber-blue)] font-bold">
                    UNIT: STAY // ICONIC FIVE
                  </div>
                  <h4 className="font-display text-lg text-[var(--color-charcoal)]">
                    {selectedMember.name}
                  </h4>
                  <p className="text-xs text-[var(--color-charcoal)] leading-relaxed">
                    Full member profiles, tour stop assignments, and collectible passport pages will unlock in Phase 2.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--color-silver)] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="px-4 py-1.5 bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 text-xs font-bold inline-flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>CLOSE</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
