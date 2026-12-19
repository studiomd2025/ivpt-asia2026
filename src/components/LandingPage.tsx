/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Compass, Calendar, Clock, MapPin, Sparkles, User, ShieldCheck, Award, CheckCircle2, Lock, ExternalLink } from 'lucide-react';
import { TOUR_PAGES, TourPage, getCampaignMetrics, getNextUpcomingUnlock, getStartTourPage } from '../data/tourData';
import { MemberGallery } from './MemberGallery';
import { AsiaTourMapGraphic } from './AsiaTourMapGraphic';
import { TourScheduleSection } from './TourScheduleSection';
import { StartTourModal } from './StartTourModal';
import { VenueMapModal } from './VenueMapModal';

interface LandingPageProps {
  user: any;
  onNavigateToPassport: () => void;
  onNavigateToPassportPage?: (pageNumber: string) => void;
  onNavigateToDirectory?: () => void;
  onNavigateToProfile?: (memberId: string) => void;
  onLogout: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  user,
  onNavigateToPassport,
  onNavigateToPassportPage,
  onNavigateToDirectory,
  onNavigateToProfile,
  onLogout,
}) => {
  const [nowMs, setNowMs] = useState<number>(Date.now());
  const [isStartTourOpen, setIsStartTourOpen] = useState(false);
  const [venueModalData, setVenueModalData] = useState<{
    isOpen: boolean;
    page: TourPage | null;
  }>({
    isOpen: false,
    page: null,
  });

  // Ticking clock for real-time unlock checks and countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const metrics = getCampaignMetrics(nowMs);
  const nextUnlock = getNextUpcomingUnlock(nowMs);
  const startTourInfo = getStartTourPage(nowMs);

  // Time calculations for countdown
  const countdownSecondsTotal = nextUnlock ? Math.floor(nextUnlock.msRemaining / 1000) : 0;
  const days = Math.floor(countdownSecondsTotal / (3600 * 24));
  const hours = Math.floor((countdownSecondsTotal % (3600 * 24)) / 3600);
  const minutes = Math.floor((countdownSecondsTotal % 3600) / 60);
  const seconds = countdownSecondsTotal % 60;

  const username = user?.displayName || user?.email?.split('@')[0] || 'DEANA';

  const handleOpenVenueModal = (page: TourPage) => {
    setVenueModalData({
      isOpen: true,
      page,
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 font-body-arial space-y-8">
      {/* 1. HERO SECTION & CAMPAIGN INTRODUCTION */}
      <div className="bg-white document-border border-2 border-[var(--color-charcoal)] overflow-hidden">
        {/* Retro OS Window Title Bar */}
        <div className="bg-[var(--color-cyber-blue)] text-white px-4 py-1.5 flex items-center justify-between text-xs font-mono-code border-b border-[var(--color-charcoal)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-soft-teal)] animate-ping"></span>
            <span className="font-bold">IV-APT-2026-CENTRAL-HUB.exe</span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="text-[var(--color-silver)] hidden sm:inline">AUTHENTICATED // DEANA NETWORK</span>
            <span className="px-1.5 bg-red-600 text-white font-bold cursor-pointer" onClick={onLogout}>LOGOUT</span>
          </div>
        </div>

        {/* Hero Visual Area with Background Image */}
        <div className="relative overflow-hidden bg-[var(--color-charcoal)] text-white p-6 sm:p-12 min-h-[340px] flex flex-col justify-end">
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/iconic_five_members_banner_1796056117335.jpg"
              alt="Iconic Five Members"
              className="w-full h-full object-cover object-center opacity-40 scale-105 filter contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/95 via-[var(--color-charcoal)]/65 to-transparent"></div>
          </div>

          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 bg-[var(--color-cyber-blue)] text-white text-xs font-mono-code px-3 py-1 font-bold shadow-xs">
              <span>CAMPAIGN DATES: 2026.12.1 TO 2026.12.28</span>
              <span>•</span>
              <span>MY DIARIES TIME (MDT GMT+8)</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl text-white tracking-tight drop-shadow-md">
              ICONIC FIVE
            </h1>
            <div className="font-display text-lg sm:text-2xl text-[var(--color-ice-blue)]">
              ASIAN PROXY TOUR 2026
            </div>

            <p className="font-body-arial text-sm sm:text-base text-[var(--color-silver)] max-w-2xl leading-relaxed">
              Five members. Eight cities. Twenty-three passport stops. One decentralized tour. Follow STAY members across their respective group world tours, concerts, and award festivals.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              {/* Primary START TOUR CTA */}
              <button
                type="button"
                onClick={() => setIsStartTourOpen(true)}
                className="px-6 py-3 bg-[var(--color-cyber-blue)] hover:bg-[var(--color-cyber-blue)]/90 text-white font-body-arial font-bold text-sm transition-all shadow-md flex items-center gap-2.5 cursor-pointer border border-white hover:scale-102"
              >
                <Compass className="w-4 h-4 animate-spin" />
                <span>START TOUR</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* View Passport Shortcut */}
              <button
                type="button"
                onClick={onNavigateToPassport}
                className="px-5 py-3 bg-white/15 hover:bg-white/25 text-white border border-white/60 font-body-arial font-bold text-sm transition-colors cursor-pointer"
              >
                VIEW DIGITAL PASSPORT
              </button>

              {/* View Members Directory */}
              {onNavigateToDirectory && (
                <button
                  type="button"
                  onClick={onNavigateToDirectory}
                  className="px-5 py-3 bg-[var(--color-charcoal)] hover:bg-black text-[var(--color-soft-teal)] border border-[var(--color-soft-teal)]/70 font-mono-code font-bold text-xs transition-colors cursor-pointer"
                >
                  MEMBERS DIRECTORY →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2. CAMPAIGN PROGRESS & DEANA WELCOME BAR */}
        <div className="p-6 sm:p-8 bg-[var(--color-silver)]/30 border-t border-[var(--color-silver)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold">
                DEANA COMMUNITY PASS // @{username}
              </div>
              <div className="font-display text-lg text-[var(--color-charcoal)] font-bold">
                Campaign Status: {metrics.statusText}
              </div>
            </div>

            <div className="font-mono-code text-xs bg-white px-3 py-1.5 border border-[var(--color-cool-gray)] text-[var(--color-charcoal)] font-bold self-start sm:self-auto">
              UNLOCKED: {metrics.unlockedCount} / {metrics.totalPages} PAGES ({metrics.progressPercent}%)
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 bg-white border border-[var(--color-cool-gray)] overflow-hidden shadow-inner">
            <div
              className="h-full bg-[var(--color-cyber-blue)] transition-all duration-500"
              style={{ width: `${Math.max(4, metrics.progressPercent)}%` }}
            ></div>
          </div>

          <div className="flex flex-wrap items-center justify-between text-xs font-mono-code text-[var(--color-cool-gray)] pt-1">
            <span>START: 2026.12.1</span>
            <span>LEG 2: 2026.12.12</span>
            <span>LEG 3: 2026.12.24</span>
            <span>ENCORE: 2026.12.28</span>
          </div>
        </div>
      </div>

      {/* 3. UPCOMING UNLOCK COUNTDOWN WIDGET */}
      <div className="bg-[var(--color-ice-blue)]/60 border-2 border-[var(--color-cyber-blue)] p-6 sm:p-8 relative shadow-inner document-border">
        {nextUnlock ? (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-[var(--color-cyber-blue)] font-mono-code text-xs font-bold">
                <Clock className="w-4 h-4 text-red-600 animate-pulse" />
                <span>NEXT PASSPORT UNLOCK // PAGE {nextUnlock.page.pageNumber}</span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold">
                {nextUnlock.page.memberName} — {nextUnlock.page.city}
              </h2>

              <div className="text-xs sm:text-sm text-[var(--color-charcoal)] font-body-arial">
                <span className="font-bold">{nextUnlock.page.eventName}</span> @ {nextUnlock.page.venue}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono-code">
                <span className="bg-white px-2 py-0.5 border border-[var(--color-cyber-blue)] font-bold text-[var(--color-charcoal)]">
                  {nextUnlock.page.dateStr}
                </span>
                <span className="text-[var(--color-cyber-blue)] font-bold">
                  {nextUnlock.page.localUnlockTime} / {nextUnlock.page.mdtUnlockTime}
                </span>
              </div>
            </div>

            {/* Timezone-aware Countdown Digits */}
            <div className="grid grid-cols-4 gap-2 text-center font-mono-code self-center lg:self-auto">
              <div className="bg-white border-2 border-[var(--color-cyber-blue)] p-3 min-w-[70px] shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--color-cyber-blue)]">
                  {String(days).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-[var(--color-cool-gray)] font-bold">DAYS</div>
              </div>
              <div className="bg-white border-2 border-[var(--color-cyber-blue)] p-3 min-w-[70px] shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--color-cyber-blue)]">
                  {String(hours).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-[var(--color-cool-gray)] font-bold">HOURS</div>
              </div>
              <div className="bg-white border-2 border-[var(--color-cyber-blue)] p-3 min-w-[70px] shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--color-cyber-blue)]">
                  {String(minutes).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-[var(--color-cool-gray)] font-bold">MINS</div>
              </div>
              <div className="bg-white border-2 border-[var(--color-cyber-blue)] p-3 min-w-[70px] shadow-xs">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--color-soft-teal)]">
                  {String(seconds).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-[var(--color-cool-gray)] font-bold">SECS</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold">
              All 23 Tour Passport Pages Have Unlocked!
            </h2>
            <p className="text-xs text-[var(--color-cool-gray)] font-body-arial">
              The full Asian Proxy Tour 2026 itinerary is open for exploration and archiving.
            </p>
          </div>
        )}
      </div>

      {/* 4. FIVE-MEMBER GALLERY */}
      <MemberGallery
        onSelectPage={(page) => handleOpenVenueModal(page)}
        onOpenProfile={onNavigateToProfile}
        onOpenDirectory={onNavigateToDirectory}
      />

      {/* 5. GEOGRAPHIC ASIA TOUR MAP GRAPHIC */}
      <AsiaTourMapGraphic
        onOpenVenueModal={(page) => handleOpenVenueModal(page)}
      />

      {/* 6. TOUR SCHEDULE & MASTER ITINERARY */}
      <TourScheduleSection
        onOpenVenueModal={(page) => handleOpenVenueModal(page)}
        onOpenPassportPage={(pageNumber) => onNavigateToPassportPage?.(pageNumber)}
      />

      {/* Start Tour Destination Routing Modal */}
      <StartTourModal
        isOpen={isStartTourOpen}
        onClose={() => setIsStartTourOpen(false)}
        onOpenVenueModal={(page) => handleOpenVenueModal(page)}
        onOpenPassportPage={(pageNumber) => onNavigateToPassportPage?.(pageNumber)}
      />

      {/* Venue Google Maps Embed Modal */}
      {venueModalData.page && (
        <VenueMapModal
          isOpen={venueModalData.isOpen}
          onClose={() => setVenueModalData({ isOpen: false, page: null })}
          venueQuery={venueModalData.page.venueQuery}
          venueLabel={venueModalData.page.venue}
          cityLabel={`${venueModalData.page.city}, ${venueModalData.page.country}`}
          dateLabel={venueModalData.page.dateStr}
        />
      )}
    </div>
  );
};
