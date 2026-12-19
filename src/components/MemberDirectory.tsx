/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, User, Sparkles, ChevronRight, Compass, ShieldCheck } from 'lucide-react';
import { TOUR_MEMBERS, TourMember } from '../data/tourData';

interface MemberDirectoryProps {
  onSelectMember: (memberId: string) => void;
  onNavigateToHub: () => void;
  onNavigateToPassport: () => void;
}

export const MemberDirectory: React.FC<MemberDirectoryProps> = ({
  onSelectMember,
  onNavigateToHub,
  onNavigateToPassport,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 font-body-arial space-y-10">
      {/* 1. Minimal Top Navigation Bar */}
      <div className="flex items-center justify-between text-xs font-mono-code border-b border-[var(--color-cool-gray)]/40 pb-3">
        <button
          type="button"
          onClick={onNavigateToHub}
          className="inline-flex items-center gap-1.5 text-[var(--color-cyber-blue)] hover:text-[var(--color-charcoal)] font-bold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>RETURN TO TOUR HUB</span>
        </button>
      </div>

      {/* 2. Member Photographs & Cards arranged in a clean, balanced responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 pt-2">
        {TOUR_MEMBERS.map((member) => {
          const givenName = member.name.split(' ').slice(1).join(' ') || member.name;

          return (
            <div
              key={member.id}
              onClick={() => onSelectMember(member.id)}
              className="group bg-white border border-[var(--color-cool-gray)]/70 hover:border-[var(--color-charcoal)] transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-xs hover:shadow-md relative overflow-hidden"
            >
              {/* Top Accent Color Bar */}
              <div
                className="h-1 w-full"
                style={{ backgroundColor: member.memberColorHex }}
              ></div>

              <div className="p-4 space-y-3">
                {/* Member Portrait Frame (3:4 ratio for elegant editorial look) */}
                <div className="aspect-[3/4] w-full bg-[var(--color-silver)]/40 border border-[var(--color-cool-gray)]/50 group-hover:border-[var(--color-charcoal)] relative flex flex-col items-center justify-center overflow-hidden transition-colors">
                  {member.primaryPhoto ? (
                    <img
                      src={member.primaryPhoto}
                      alt={givenName}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-3 text-center">
                      <User className="w-12 h-12 text-[var(--color-cool-gray)]/70 group-hover:text-[var(--color-cyber-blue)] transition-colors mb-1.5" />
                      <span className="font-display text-sm font-bold text-[var(--color-charcoal)]">
                        {member.initials}
                      </span>
                      <span className="font-mono-code text-[9px] text-[var(--color-cool-gray)] mt-0.5">
                        PORTRAIT SLOT
                      </span>
                    </div>
                  )}
                </div>

                {/* Names: English (Given name only) + Korean */}
                <div className="space-y-0.5 text-center pt-1">
                  <div className="font-mono-code text-[11px] text-[var(--color-cool-gray)] font-bold">
                    {member.koreanName}
                  </div>
                  <h2 className="font-display text-base font-bold text-[var(--color-charcoal)] group-hover:text-[var(--color-cyber-blue)] tracking-tight transition-colors">
                    {givenName}
                  </h2>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Simple Footer Navigation */}
      <div className="pt-8 border-t border-[var(--color-cool-gray)]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[var(--color-cool-gray)]">
        <div>
          <span>ICONIC FIVE ASIAN PROXY TOUR 2026 // OFFICIAL ARTIST DIRECTORY</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onNavigateToHub}
            className="hover:text-[var(--color-charcoal)] hover:underline"
          >
            TOUR HUB
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={onNavigateToPassport}
            className="hover:text-[var(--color-charcoal)] hover:underline"
          >
            DIGITAL PASSPORT
          </button>
        </div>
      </div>
    </div>
  );
};
