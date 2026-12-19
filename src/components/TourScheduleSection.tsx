/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, MapPin, ExternalLink, ShieldCheck, CheckCircle2, Lock, Sparkles, Filter, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { TOUR_PAGES, TOUR_LEGS, TourPage, EventScheduleItem } from '../data/tourData';

interface TourScheduleSectionProps {
  onOpenVenueModal: (page: TourPage) => void;
  onOpenPassportPage?: (pageNumber: string) => void;
}

export const TourScheduleSection: React.FC<TourScheduleSectionProps> = ({ 
  onOpenVenueModal,
  onOpenPassportPage,
}) => {
  const [selectedLeg, setSelectedLeg] = useState<string>('ALL');
  const [expandedSchedulePages, setExpandedSchedulePages] = useState<Record<string, boolean>>({
    'page-01': true,
    'page-04': true,
  });

  const toggleExpand = (pageId: string) => {
    setExpandedSchedulePages((prev) => ({
      ...prev,
      [pageId]: !prev[pageId],
    }));
  };

  const nowMs = Date.now();

  const filteredPages = selectedLeg === 'ALL'
    ? TOUR_PAGES
    : TOUR_PAGES.filter((p) => p.legId === selectedLeg);

  return (
    <div id="tour-schedule" className="bg-white border-2 border-[var(--color-charcoal)] document-border overflow-hidden font-body-arial">
      {/* Title Bar */}
      <div className="bg-[var(--color-cyber-blue)] text-white px-4 py-2 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-[var(--color-soft-teal)]" />
          <span className="font-bold">MASTER_ITINERARY // 23 PASSPORT PAGES · 4 LEGS</span>
        </div>
        <div className="text-[10px] text-[var(--color-silver)] font-mono-code hidden sm:block">
          FIXED 12:00 PM LOCAL UNLOCK + VERIFIED EVENT SCHEDULES
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {/* Header & Leg Navigation */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--color-silver)] pb-4">
          <div>
            <div className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold">
              AUTHORITATIVE TOUR CALENDAR // 2026.12.1 TO 2026.12.28
            </div>
            <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold">
              Complete Proxy Itinerary
            </h2>
            <p className="text-xs text-[var(--color-cool-gray)] mt-1 font-body-arial">
              Notice: Passport unlock occurs strictly at 12:00 PM venue-local time (paired with MDT GMT+8). Event concert times are published separately below.
            </p>
          </div>

          {/* Leg Filter Tabs */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setSelectedLeg('ALL')}
              className={`px-3 py-1.5 text-xs font-mono-code font-bold border transition-colors ${
                selectedLeg === 'ALL'
                  ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                  : 'bg-[var(--color-silver)]/50 text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
              }`}
            >
              ALL (23)
            </button>
            {TOUR_LEGS.map((leg) => (
              <button
                key={leg.id}
                type="button"
                onClick={() => setSelectedLeg(leg.id)}
                className={`px-3 py-1.5 text-xs font-mono-code font-bold border transition-colors ${
                  selectedLeg === leg.id
                    ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                    : 'bg-[var(--color-silver)]/50 text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
                }`}
              >
                {leg.name.split(' · ')[1] || leg.name}
              </button>
            ))}
          </div>
        </div>

        {/* Legend Explaining Two Timelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)] p-3.5 text-xs">
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[var(--color-cyber-blue)] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[var(--color-charcoal)] font-mono-code">PASSPORT UNLOCK:</span>{' '}
              <span className="text-[var(--color-cool-gray)]">
                Fixed 12:00 PM local venue time paired with MDT (GMT+8). Deterministic, independent of stage/curtain times.
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[var(--color-charcoal)] font-mono-code">EVENT SCHEDULE:</span>{' '}
              <span className="text-[var(--color-cool-gray)]">
                Doors open, soundcheck, red carpet, and show times with source attribution and verification status.
              </span>
            </div>
          </div>
        </div>

        {/* Pages List */}
        <div className="space-y-4">
          {filteredPages.map((page) => {
            const isUnlocked = page.utcUnlockTimestamp <= nowMs;
            const isExpanded = !!expandedSchedulePages[page.id];

            return (
              <div
                key={page.id}
                className="bg-white border-2 border-[var(--color-cool-gray)]/80 hover:border-[var(--color-cyber-blue)] transition-colors document-border overflow-hidden"
              >
                {/* Entry Header */}
                <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[var(--color-silver)]/20">
                  <div className="flex items-start sm:items-center gap-3">
                    {/* Page Badge */}
                    <div className="w-12 h-12 shrink-0 bg-[var(--color-cyber-blue)] text-white font-mono-code font-bold flex flex-col items-center justify-center border border-[var(--color-charcoal)] shadow-xs">
                      <span className="text-[9px] text-[var(--color-ice-blue)]">PAGE</span>
                      <span className="text-base leading-none">{page.pageNumber}</span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold">
                          {page.dateStr}
                        </span>
                        <span className="text-xs text-[var(--color-cool-gray)]">•</span>
                        <span className="font-mono-code text-[11px] bg-white px-2 py-0.5 border border-[var(--color-cool-gray)]/50 text-[var(--color-charcoal)] font-bold">
                          {page.legLabel}
                        </span>
                        <span className="font-mono-code text-[11px] text-[var(--color-charcoal)] font-bold">
                          [{page.memberName}]
                        </span>
                      </div>

                      <h3 className="font-display text-base sm:text-lg text-[var(--color-charcoal)] font-bold">
                        {page.eventName}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs text-[var(--color-cool-gray)] font-body-arial">
                        <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                        <span>{page.venue}</span>
                        <span>—</span>
                        <span className="font-bold text-[var(--color-charcoal)]">{page.city}, {page.country}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions & Status */}
                  <div className="flex items-center gap-2.5 self-end md:self-center flex-wrap">
                    {/* Unlock Status Badge */}
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono-code font-bold border ${
                        isUnlocked
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-400'
                          : 'bg-amber-50 text-amber-800 border-amber-400'
                      }`}
                    >
                      {isUnlocked ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>UNLOCKED</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3 text-amber-600" />
                          <span>LOCKED</span>
                        </>
                      )}
                    </span>

                    {/* Passport Page Button */}
                    {onOpenPassportPage && (
                      <button
                        type="button"
                        onClick={() => onOpenPassportPage(page.pageNumber)}
                        className="px-3 py-1 bg-[var(--color-cyber-blue)] hover:bg-[var(--color-cyber-blue)]/90 text-white font-mono-code text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                      >
                        <span>Passport</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}

                    {/* Venue Map Button */}
                    <button
                      type="button"
                      onClick={() => onOpenVenueModal(page)}
                      className="px-3 py-1 bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-cyber-blue)] border border-[var(--color-cyber-blue)] font-mono-code text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Venue Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>

                    {/* Expand/Collapse Event Schedule */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(page.id)}
                      className="px-2.5 py-1 bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 font-mono-code text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Schedule</span>
                      {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                {/* Passport Unlock Banner */}
                <div className="px-5 py-2.5 bg-white border-t border-[var(--color-silver)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[var(--color-charcoal)]">PASSPORT UNLOCK:</span>
                    <span className="text-[var(--color-cyber-blue)] font-bold">
                      {page.localUnlockTime} / {page.mdtUnlockTime}
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--color-cool-gray)] font-body-arial">
                    (Standard 12:00 PM {page.localTimezoneCode} · Manila GMT+8 reference)
                  </div>
                </div>

                {/* Collapsible Verified Event Schedule */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 bg-[var(--color-silver)]/30 border-t border-[var(--color-silver)] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono-code">
                      <span className="font-bold text-[var(--color-charcoal)]">
                        INFORMATIONAL EVENT TIMELINE ({page.eventSchedule.length} VERIFIED ENTRIES)
                      </span>
                      <span className="text-[10px] text-[var(--color-cool-gray)]">
                        SOURCE VERIFICATION ACTIVE
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {page.eventSchedule.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white p-3 border border-[var(--color-cool-gray)]/60 text-xs space-y-1.5 shadow-2xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-xs font-bold text-[var(--color-charcoal)]">
                              {item.item}
                            </span>
                            <span
                              className={`text-[9px] font-mono-code font-bold px-1.5 py-0.5 border ${
                                item.verificationStatus === 'OFFICIAL'
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-400'
                                  : 'bg-amber-50 text-amber-800 border-amber-400'
                              }`}
                            >
                              {item.verificationStatus}
                            </span>
                          </div>

                          <div className="font-mono-code text-xs font-bold text-[var(--color-cyber-blue)]">
                            {item.time}
                          </div>

                          <div className="text-[10px] text-[var(--color-cool-gray)] pt-1 border-t border-[var(--color-silver)] truncate font-mono-code">
                            Source: {item.sourceName}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
