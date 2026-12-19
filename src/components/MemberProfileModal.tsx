/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { X, User, Trophy, Calendar, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import { TourMember, TOUR_PAGES, TourPage } from '../data/tourData';

interface MemberProfileModalProps {
  member: TourMember | null;
  onClose: () => void;
  onSelectPage?: (page: TourPage) => void;
}

export const MemberProfileModal: React.FC<MemberProfileModalProps> = ({
  member,
  onClose,
  onSelectPage,
}) => {
  useEffect(() => {
    if (!member) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [member, onClose]);

  if (!member) return null;

  // Filter pages assigned to this member
  const memberPages = TOUR_PAGES.filter(
    (p) => p.memberId === member.id || (p.memberId === 'ot5' && member.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--color-charcoal)]/75 flex items-center justify-center p-4 font-body-arial overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-profile-title"
      onClick={onClose}
    >
      <div
        className="bg-white border-2 border-[var(--color-charcoal)] w-full max-w-xl document-border overflow-hidden shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Retro Window Title Bar */}
        <div className="bg-[var(--color-cyber-blue)] text-white px-3 py-1.5 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full border border-white"
              style={{ backgroundColor: member.memberColorHex }}
            ></span>
            <span id="member-profile-title" className="font-bold">
              STAY_ROSTER // {member.name.toUpperCase()} [{member.initials}]
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="px-2 py-0.5 bg-red-600 text-white text-[11px] font-bold hover:bg-red-700 cursor-pointer"
          >
            X
          </button>
        </div>

        {/* Member Header Banner */}
        <div
          className="p-6 border-b border-[var(--color-silver)] relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${member.memberColorHex}15 0%, #ffffff 80%)`,
          }}
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* 1:1 Avatar Frame */}
            <div
              className="w-28 h-28 shrink-0 bg-white border-2 border-[var(--color-charcoal)] flex flex-col items-center justify-center relative shadow-sm"
              style={{ borderTopColor: member.memberColorHex, borderTopWidth: '4px' }}
            >
              <User className="w-12 h-12 text-[var(--color-cool-gray)]" />
              <span className="font-mono-code text-[9px] font-bold text-[var(--color-charcoal)] mt-1">
                {member.initials} // STAY
              </span>
              <span
                className="absolute top-1 right-1 px-1 text-[8px] font-mono-code text-white font-bold"
                style={{ backgroundColor: member.memberColorHex }}
              >
                {member.memberColorName.toUpperCase()}
              </span>
            </div>

            {/* Member Details */}
            <div className="space-y-1.5 text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-2 bg-[var(--color-silver)] px-2.5 py-0.5 border border-[var(--color-cool-gray)]/40 font-mono-code text-[11px] text-[var(--color-charcoal)] font-bold">
                <span>UNIT: STAY</span>
                <span>•</span>
                <span>GROUP: {member.group}</span>
              </div>
              <h2 className="font-display text-2xl text-[var(--color-charcoal)] font-bold">
                {member.name}
              </h2>
              <div className="text-xs text-[var(--color-cool-gray)] font-body-arial">
                <span className="font-bold text-[var(--color-charcoal)]">Role:</span> {member.stayRole}
              </div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-mono-code pt-1">
                <div className="flex items-center gap-1 text-[var(--color-charcoal)]">
                  <Calendar className="w-3.5 h-3.5 text-[var(--color-cyber-blue)]" />
                  <span>BIRTH: {member.birthDate}</span>
                </div>
                <div className="flex items-center gap-1 text-[var(--color-charcoal)]">
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  <span>PROXY WINS: {member.proxyWins}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Tour Stops & Passport Pages */}
        <div className="p-6 space-y-4 max-h-[380px] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-[var(--color-silver)] pb-2">
            <h3 className="font-display text-xs text-[var(--color-charcoal)] font-bold tracking-wider">
              ASSIGNED PROXY DESTINATIONS ({memberPages.length} STOPS)
            </h3>
            <span className="font-mono-code text-[10px] text-[var(--color-cyber-blue)]">
              PAGES: {member.passportPageNumbers.join(', ')}
            </span>
          </div>

          <div className="space-y-2">
            {memberPages.map((page) => (
              <div
                key={page.id}
                onClick={() => {
                  if (onSelectPage) {
                    onSelectPage(page);
                    onClose();
                  }
                }}
                className="bg-[var(--color-silver)]/35 hover:bg-[var(--color-ice-blue)]/50 p-3 border border-[var(--color-cool-gray)]/40 hover:border-[var(--color-cyber-blue)] transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between font-mono-code text-[11px] mb-1">
                  <span className="font-bold text-[var(--color-cyber-blue)]">
                    PAGE {page.pageNumber} · {page.dateStr}
                  </span>
                  <span className="text-[10px] bg-white px-2 py-0.5 border border-[var(--color-cool-gray)]/50">
                    {page.localUnlockTime}
                  </span>
                </div>
                <div className="font-display text-sm text-[var(--color-charcoal)] font-bold group-hover:text-[var(--color-cyber-blue)] transition-colors">
                  {page.eventName}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[var(--color-cool-gray)] mt-1 font-body-arial">
                  <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                  <span className="truncate">
                    {page.venue} — {page.city}, {page.country}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Phase 3 Notice */}
          <div className="bg-[var(--color-ice-blue)]/50 border border-[var(--color-cyber-blue)]/30 p-3 flex items-start gap-2.5 text-xs text-[var(--color-charcoal)]">
            <Sparkles className="w-4 h-4 text-[var(--color-cyber-blue)] shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <span className="font-bold">Member Station Preview:</span> Full individual member archives, audio logs, and collectible digital photocard unlocks will activate in Phase 3.
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[var(--color-silver)] px-6 py-3 border-t border-[var(--color-cool-gray)] flex items-center justify-between">
          <div className="font-mono-code text-[10px] text-[var(--color-cool-gray)]">
            AGENCY: {member.agency}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 font-body-arial text-xs font-bold"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
