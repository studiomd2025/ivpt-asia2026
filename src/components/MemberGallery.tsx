/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Camera, Trophy, Sparkles, MapPin, ChevronRight, ExternalLink } from 'lucide-react';
import { TOUR_MEMBERS, TourMember, TourPage } from '../data/tourData';
import { MemberProfileModal } from './MemberProfileModal';

interface MemberGalleryProps {
  onSelectPage?: (page: TourPage) => void;
  onOpenProfile?: (memberId: string) => void;
  onOpenDirectory?: () => void;
}

export const MemberGallery: React.FC<MemberGalleryProps> = ({
  onSelectPage,
  onOpenProfile,
  onOpenDirectory,
}) => {
  const [selectedMember, setSelectedMember] = useState<TourMember | null>(null);

  const handleCardClick = (member: TourMember) => {
    if (onOpenProfile) {
      onOpenProfile(member.id);
    } else {
      setSelectedMember(member);
    }
  };

  return (
    <div id="members-gallery" className="bg-white border-2 border-[var(--color-charcoal)] document-border overflow-hidden font-body-arial">
      {/* Title Bar */}
      <div className="bg-[var(--color-cyber-blue)] text-white px-4 py-2 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[var(--color-soft-teal)]" />
          <span className="font-bold">MEET THE ICONIC FIVE // 5-MEMBER ROSTER</span>
        </div>
        <div className="text-[10px] text-[var(--color-silver)] font-mono-code hidden sm:block">
          SELECT FOR DOSSIER & DESTINATIONS
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--color-silver)] pb-4">
          <div>
            <div className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold">
              DECENTRALIZED TOUR ROSTER
            </div>
            <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold">
              Five Members. Five Global Paths.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {onOpenDirectory && (
              <button
                type="button"
                onClick={onOpenDirectory}
                className="font-mono-code text-xs text-[var(--color-cyber-blue)] hover:text-white bg-white hover:bg-[var(--color-cyber-blue)] px-3 py-1.5 border border-[var(--color-cyber-blue)] transition-colors font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>OPEN MEMBER DIRECTORY</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}
            <div className="font-mono-code text-xs text-[var(--color-cool-gray)] bg-[var(--color-silver)]/50 px-3 py-1.5 border border-[var(--color-cool-gray)] hidden md:block">
              CLICK CARD FOR PROFILE
            </div>
          </div>
        </div>

        {/* 5 Member Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {TOUR_MEMBERS.map((member) => (
            <div
              key={member.id}
              onClick={() => handleCardClick(member)}
              className="group bg-white border-2 border-[var(--color-cool-gray)] hover:border-[var(--color-cyber-blue)] transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-xs hover:shadow-md relative overflow-hidden"
            >
              {/* Top Accent Color Bar */}
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: member.memberColorHex }}
              ></div>

              <div className="p-3.5 space-y-3">
                {/* 1:1 Image Placeholder Frame */}
                <div className="aspect-square w-full bg-[var(--color-silver)]/50 border border-[var(--color-cool-gray)]/60 group-hover:border-[var(--color-cyber-blue)] group-hover:bg-[var(--color-ice-blue)]/40 relative flex flex-col items-center justify-center overflow-hidden transition-colors">
                  <User className="w-10 h-10 text-[var(--color-cool-gray)] group-hover:text-[var(--color-cyber-blue)] transition-colors" />
                  <div className="mt-1 flex items-center gap-1 font-mono-code text-[9px] text-[var(--color-cool-gray)]">
                    <Camera className="w-2.5 h-2.5" />
                    <span>{member.initials} // 1:1 FRAME</span>
                  </div>

                  {/* Member Color Badge */}
                  <span
                    className="absolute top-1.5 right-1.5 px-1.5 py-0.5 text-[8px] font-mono-code text-white font-bold rounded-xs shadow-xs"
                    style={{ backgroundColor: member.memberColorHex }}
                  >
                    {member.memberColorName.toUpperCase()}
                  </span>
                </div>

                {/* Member Info */}
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-code text-[var(--color-cool-gray)]">
                    <span>{member.group}</span>
                    <span className="font-bold text-[var(--color-charcoal)]">{member.koreanName}</span>
                  </div>
                  <h3 className="font-display text-base font-bold transition-colors mt-0.5">
                    <span className="text-[var(--color-cyber-blue)]">{member.name.split(' ')[0]}</span>{' '}
                    <span className="text-[var(--color-charcoal)]">{member.name.split(' ').slice(1).join(' ')}</span>
                  </h3>
                  <div className="font-body-arial text-xs text-[var(--color-charcoal)]/80 mt-1 line-clamp-1">
                    {member.officialPositions}
                  </div>
                </div>

                {/* Passport Pages Badge */}
                <div className="pt-2 border-t border-[var(--color-silver)]">
                  <div className="font-mono-code text-[10px] text-[var(--color-cool-gray)]">
                    PASSPORT PAGES:
                  </div>
                  <div className="font-mono-code text-[11px] font-bold text-[var(--color-cyber-blue)] truncate">
                    {member.passportPageNumbers.join(' · ')}
                  </div>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="bg-[var(--color-silver)]/40 group-hover:bg-[var(--color-ice-blue)] px-3 py-1.5 border-t border-[var(--color-cool-gray)]/40 flex items-center justify-between text-[11px] font-mono-code text-[var(--color-charcoal)] transition-colors">
                <span className="group-hover:underline">View Profile Dossier</span>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--color-cyber-blue)] group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Member Profile Modal Preview (Fallback when onOpenProfile is not provided) */}
      {!onOpenProfile && (
        <MemberProfileModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onSelectPage={onSelectPage}
        />
      )}
    </div>
  );
};
