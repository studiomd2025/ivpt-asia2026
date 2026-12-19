/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  MapPin, 
  Calendar, 
  Trophy, 
  ExternalLink, 
  Sparkles, 
  Image as ImageIcon,
  X,
  Maximize2,
  ArrowRight,
  Instagram
} from 'lucide-react';
import { TOUR_MEMBERS, TourMember, getMemberTourPages, TourPage, EditorialPhoto } from '../data/tourData';
import { VenueMapModal } from './VenueMapModal';

interface MemberProfilePageProps {
  memberId: string;
  onSelectMember: (memberId: string) => void;
  onNavigateToDirectory: () => void;
  onNavigateToHub: () => void;
  onNavigateToPassport: () => void;
  onNavigateToPassportPage?: (pageNumber: string) => void;
}

export const MemberProfilePage: React.FC<MemberProfilePageProps> = ({
  memberId,
  onSelectMember,
  onNavigateToDirectory,
  onNavigateToHub,
  onNavigateToPassport,
  onNavigateToPassportPage,
}) => {
  const memberIndex = TOUR_MEMBERS.findIndex((m) => m.id === memberId);
  const member: TourMember = TOUR_MEMBERS[memberIndex >= 0 ? memberIndex : 0];

  const prevMember = TOUR_MEMBERS[(memberIndex - 1 + TOUR_MEMBERS.length) % TOUR_MEMBERS.length];
  const nextMember = TOUR_MEMBERS[(memberIndex + 1) % TOUR_MEMBERS.length];

  const tourPages = getMemberTourPages(member.id);

  // Gallery Lightbox Modal state
  const [selectedPhoto, setSelectedPhoto] = useState<EditorialPhoto | null>(null);

  // Venue Map Modal state
  const [venueModalData, setVenueModalData] = useState<{
    isOpen: boolean;
    page: TourPage | null;
  }>({
    isOpen: false,
    page: null,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 font-body-arial space-y-10">
      {/* 1. Minimal Top Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono-code border-b border-[var(--color-cool-gray)]/40 pb-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={onNavigateToDirectory}
            className="inline-flex items-center gap-1.5 text-[var(--color-cyber-blue)] hover:text-[var(--color-charcoal)] font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>MEMBER DIRECTORY</span>
          </button>
          <span className="text-[var(--color-cool-gray)]">/</span>
          <button
            type="button"
            onClick={onNavigateToHub}
            className="text-[var(--color-cool-gray)] hover:text-[var(--color-charcoal)] transition-colors"
          >
            TOUR HUB
          </button>
          <span className="text-[var(--color-cool-gray)]">/</span>
          <span className="text-[var(--color-charcoal)] font-bold">{member.name.toUpperCase()}</span>
        </div>

        {/* Member Switcher Tabs */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => onSelectMember(prevMember.id)}
            className="px-2.5 py-1 bg-white hover:bg-[var(--color-ice-blue)] border border-[var(--color-cool-gray)] text-[var(--color-charcoal)] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer text-[11px]"
            title={`View ${prevMember.name}`}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{prevMember.name.split(' ')[1] || prevMember.name}</span>
          </button>

          <span className="text-[10px] text-[var(--color-cool-gray)]">
            {memberIndex + 1} / 5
          </span>

          <button
            type="button"
            onClick={() => onSelectMember(nextMember.id)}
            className="px-2.5 py-1 bg-white hover:bg-[var(--color-ice-blue)] border border-[var(--color-cool-gray)] text-[var(--color-charcoal)] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer text-[11px]"
            title={`View ${nextMember.name}`}
          >
            <span>{nextMember.name.split(' ')[1] || nextMember.name}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Main Profile Document Card */}
      <div className="bg-white border-2 border-[var(--color-charcoal)] document-border overflow-hidden">
        {/* Retro Header Strip */}
        <div 
          className="px-4 py-2 flex items-center justify-between text-xs font-mono-code text-white border-b-2 border-[var(--color-charcoal)]"
          style={{ backgroundColor: 'var(--color-charcoal)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: member.memberColorHex }}
            ></span>
            <span className="font-bold tracking-wider">
              ICONIC FIVE // {member.name.toUpperCase()} [{member.koreanName}]
            </span>
          </div>
        </div>

        {/* Top Split Layout: A. Member Photo + B. Profile Information */}
        <div className="p-6 sm:p-10 border-b border-[var(--color-silver)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* A. MEMBER PHOTO (Portrait Frame) */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div 
                className="w-full max-w-[320px] aspect-[3/4] bg-[var(--color-silver)]/40 border-2 border-[var(--color-charcoal)] relative shadow-md overflow-hidden flex flex-col items-center justify-center"
                style={{ borderTopColor: member.memberColorHex, borderTopWidth: '5px' }}
              >
                {member.primaryPhoto ? (
                  <img
                    src={member.primaryPhoto}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center space-y-2">
                    <User className="w-16 h-16 text-[var(--color-cool-gray)]/60" />
                    <div className="font-display text-xl text-[var(--color-charcoal)]">
                      <span className="text-[var(--color-cyber-blue)] font-normal">{member.name.split(' ')[0]}</span>{' '}
                      <span className="font-bold">{member.name.split(' ').slice(1).join(' ')}</span>
                    </div>
                    <div className="font-mono-code text-xs text-[var(--color-cool-gray)]">
                      {member.koreanName}
                    </div>
                    <div className="font-mono-code text-[10px] text-[var(--color-cool-gray)] bg-white px-2 py-1 border border-[var(--color-cool-gray)]/40 mt-2">
                      PRIMARY PORTRAIT SLOT
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* B. PROFILE (Editorial Details & Biography) */}
            <div className="md:col-span-7 space-y-6">
              {/* Member Title Header */}
              <div className="border-b border-[var(--color-silver)] pb-4">
                <div className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold tracking-wider">
                  STAY ARTIST FILE
                </div>
                <h1 className="font-display text-2xl sm:text-4xl tracking-tight mt-1">
                  <span className="text-[var(--color-cyber-blue)] font-normal">{member.name.split(' ')[0]}</span>{' '}
                  <span className="text-[var(--color-charcoal)] font-bold">{member.name.split(' ').slice(1).join(' ')}</span>
                </h1>
                <div className="flex items-center gap-2 font-mono-code text-sm sm:text-base font-bold mt-1">
                  <span className="text-[var(--color-cool-gray)]">{member.koreanName}</span>
                  <span className="text-[var(--color-cool-gray)]">•</span>
                  <span className="text-[var(--color-cyber-blue)]">{member.group}</span>
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[var(--color-silver)]/30 border border-[var(--color-cool-gray)]/40 p-4">
                <div>
                  <span className="font-mono-code text-[10px] text-[var(--color-cool-gray)] block font-bold uppercase">
                    Official Positions:
                  </span>
                  <span className="font-bold text-[var(--color-charcoal)]">
                    {member.officialPositions}
                  </span>
                </div>

                <div>
                  <span className="font-mono-code text-[10px] text-[var(--color-cool-gray)] block font-bold uppercase">
                    Generation:
                  </span>
                  <span className="font-bold text-[var(--color-charcoal)]">
                    {member.generation}
                  </span>
                </div>

                <div>
                  <span className="font-mono-code text-[10px] text-[var(--color-cool-gray)] block font-bold uppercase">
                    Group & Company:
                  </span>
                  <span className="font-bold text-[var(--color-charcoal)]">
                    {member.company}
                  </span>
                </div>

                <div>
                  <span className="font-mono-code text-[10px] text-[var(--color-cool-gray)] block font-bold uppercase">
                    Birth Date & Place:
                  </span>
                  <span className="font-bold text-[var(--color-charcoal)]">
                    {member.birthDate} · {member.birthplace}
                  </span>
                </div>

                <div>
                  <span className="font-mono-code text-[10px] text-[var(--color-cool-gray)] block font-bold uppercase">
                    Member Color:
                  </span>
                  <span className="font-bold text-[var(--color-charcoal)] flex items-center gap-1.5 mt-0.5">
                    <span
                      className="w-3 h-3 rounded-full border border-black/30"
                      style={{ backgroundColor: member.memberColorHex }}
                    ></span>
                    <span>{member.memberColorName}</span>
                  </span>
                </div>

                <div>
                  <span className="font-mono-code text-[10px] text-[var(--color-cool-gray)] block font-bold uppercase">
                    Proxy Wins:
                  </span>
                  <span className="font-bold text-[var(--color-charcoal)] flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                    <span>{member.proxyWins} 🏆 (First Win: {member.firstWin})</span>
                  </span>
                </div>

                {member.instagram && (
                  <div className="sm:col-span-2 pt-2 border-t border-[var(--color-cool-gray)]/30 flex items-center justify-between">
                    <div>
                      <span className="font-mono-code text-[10px] text-[var(--color-cool-gray)] block font-bold uppercase">
                        Official Instagram:
                      </span>
                      <a
                        href={member.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[var(--color-cyber-blue)] hover:underline inline-flex items-center gap-1.5 mt-0.5"
                      >
                        <Instagram className="w-3.5 h-3.5 text-pink-600 shrink-0" />
                        <span>@{member.instagram.handle}</span>
                        {member.instagram.isVerified && (
                          <span 
                            className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-blue-500 text-white text-[9px] font-bold shrink-0"
                            title="Verified"
                          >
                            ✓
                          </span>
                        )}
                        <ExternalLink className="w-3 h-3 text-[var(--color-cool-gray)]" />
                      </a>
                    </div>
                    <div className="font-mono-code text-[11px] text-[var(--color-cool-gray)] hidden sm:block text-right">
                      <span>{member.instagram.postsCount}</span> · <span className="font-bold text-[var(--color-charcoal)]">{member.instagram.followersCount}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Biography (Exact readable prose preservation) */}
              <div className="space-y-2">
                <div className="font-mono-code text-[11px] font-bold text-[var(--color-cyber-blue)] uppercase tracking-wider">
                  ARTIST BIOGRAPHY
                </div>
                <p className="font-body-arial text-xs sm:text-sm text-[var(--color-charcoal)] leading-relaxed">
                  {member.biography}
                </p>
              </div>

              {/* Official Instagram Card (Ref: STAY members Instagram screenshot) */}
              {member.instagram && (
                <div className="space-y-2 pt-1">
                  <div className="font-mono-code text-[11px] font-bold text-[var(--color-cyber-blue)] uppercase tracking-wider flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-pink-600" />
                      <span>STAY MEMBERS INSTAGRAM</span>
                    </span>
                    <a
                      href={member.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-[var(--color-cool-gray)] hover:text-[var(--color-charcoal)] hover:underline font-mono-code inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>OPEN PROFILE</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <a
                    href={member.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group bg-white border border-[var(--color-cool-gray)]/60 hover:border-[var(--color-charcoal)] p-4 shadow-2xs hover:shadow-xs transition-all rounded-xs"
                  >
                    <div className="flex items-center gap-4">
                      {/* Avatar Circle */}
                      <div 
                        className="w-14 h-14 shrink-0 rounded-full border-2 border-white shadow-xs overflow-hidden flex items-center justify-center bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-0.5"
                      >
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                          {member.primaryPhoto ? (
                            <img
                              src={member.primaryPhoto}
                              alt={member.instagram.name}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <div 
                              className="w-full h-full flex items-center justify-center text-white font-mono-code font-bold text-sm"
                              style={{ backgroundColor: member.memberColorHex }}
                            >
                              {member.initials}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className="flex-1 min-w-0 space-y-0.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-sm sm:text-base text-[var(--color-charcoal)] group-hover:text-[var(--color-cyber-blue)] transition-colors truncate">
                              {member.instagram.handle}
                            </span>
                            {member.instagram.isVerified && (
                              <span 
                                className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-blue-500 text-white text-[9px] font-bold shrink-0"
                                title="Verified Account"
                              >
                                ✓
                              </span>
                            )}
                          </div>
                          <span className="text-[var(--color-cool-gray)] group-hover:text-[var(--color-charcoal)] font-mono-code text-xs">
                            •••
                          </span>
                        </div>

                        <div className="text-xs font-body-arial text-[var(--color-cool-gray)] truncate">
                          {member.instagram.name}
                        </div>

                        <div className="flex items-center gap-3 text-xs font-mono-code text-[var(--color-charcoal)] pt-1">
                          <span>
                            <strong className="font-bold">{member.instagram.postsCount.split(' ')[0]}</strong>{' '}
                            <span className="text-[var(--color-cool-gray)]">posts</span>
                          </span>
                          <span>
                            <strong className="font-bold">{member.instagram.followersCount.split(' ')[0]}</strong>{' '}
                            <span className="text-[var(--color-cool-gray)]">followers</span>
                          </span>
                          <span>
                            <strong className="font-bold">{member.instagram.followingCount.split(' ')[0]}</strong>{' '}
                            <span className="text-[var(--color-cool-gray)]">following</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* C. TOUR DATES / PASSPORT PAGES (Chronological) */}
        <div className="p-6 sm:p-10 space-y-5 border-b border-[var(--color-silver)] bg-[var(--color-silver)]/10">
          <div className="border-b border-[var(--color-silver)] pb-3">
            <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold">
              Dates
            </h2>
          </div>

          <div className="space-y-3">
            {tourPages.map((page) => (
              <div
                key={page.id}
                className="bg-white border border-[var(--color-cool-gray)]/70 hover:border-[var(--color-cyber-blue)] transition-colors p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs"
              >
                <div className="flex items-start gap-3.5">
                  {/* Page Badge */}
                  <div className="w-12 h-12 shrink-0 bg-[var(--color-cyber-blue)] text-white font-mono-code font-bold flex items-center justify-center border border-[var(--color-charcoal)] shadow-2xs text-lg">
                    <span>{page.pageNumber}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold">
                        {page.dateStr}
                      </span>
                    </div>

                    <h3 className="font-display text-sm sm:text-base text-[var(--color-charcoal)] font-bold">
                      {page.eventName}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-[var(--color-cool-gray)] font-body-arial">
                      <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      <span>{page.venue}</span>
                      <span>—</span>
                      <span className="font-bold text-[var(--color-charcoal)]">
                        {page.city}, {page.country}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-end md:self-center">
                  <div className="text-right font-mono-code text-xs">
                    <div className="font-bold text-[var(--color-cyber-blue)]">
                      {page.localUnlockTime}
                    </div>
                    <div className="text-[10px] text-[var(--color-cool-gray)]">
                      {page.mdtUnlockTime}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigateToPassportPage) {
                        onNavigateToPassportPage(page.pageNumber);
                      } else {
                        onNavigateToPassport();
                      }
                    }}
                    className="px-3 py-1.5 bg-[var(--color-cyber-blue)] hover:bg-[var(--color-cyber-blue)]/90 text-white font-mono-code text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                  >
                    <span>Page {page.pageNumber}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setVenueModalData({ isOpen: true, page })}
                    className="px-3 py-1.5 bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-cyber-blue)] border border-[var(--color-cyber-blue)] font-mono-code text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* D. UNLABELED IMAGE GALLERY */}
        <div className="p-6 sm:p-10 space-y-4">

          {member.editorialGallery.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {member.editorialGallery.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group bg-white border border-[var(--color-cool-gray)]/60 hover:border-[var(--color-cyber-blue)] transition-all p-2 cursor-pointer shadow-2xs hover:shadow-md relative overflow-hidden"
                >
                  {/* Unlabeled Photo Frame 1:1 Ratio */}
                  <div className="aspect-square w-full bg-[var(--color-silver)]/40 border border-[var(--color-cool-gray)]/40 relative flex items-center justify-center overflow-hidden group-hover:bg-[var(--color-ice-blue)]/20 transition-colors">
                    {photo.imagePath ? (
                      <img
                        src={photo.imagePath}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex items-center justify-center p-6 text-center">
                        <ImageIcon className="w-10 h-10 text-[var(--color-cool-gray)]/60 group-hover:text-[var(--color-cyber-blue)] transition-colors" />
                      </div>
                    )}

                    {/* Expand icon on hover */}
                    <div className="absolute top-2 right-2 p-1.5 bg-white/90 border border-[var(--color-cool-gray)]/40 rounded-xs opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                      <Maximize2 className="w-3.5 h-3.5 text-[var(--color-cyber-blue)]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-[var(--color-silver)]/30 border border-dashed border-[var(--color-cool-gray)]">
              <ImageIcon className="w-8 h-8 text-[var(--color-cool-gray)] mx-auto mb-2" />
              <div className="font-mono-code text-xs text-[var(--color-charcoal)] font-bold">
                NO IMAGES ARCHIVED YET
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Strip */}
        <div className="bg-[var(--color-silver)]/40 px-6 py-4 border-t border-[var(--color-silver)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-code">
          <button
            type="button"
            onClick={onNavigateToDirectory}
            className="px-4 py-2 bg-white hover:bg-[var(--color-ice-blue)] border border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-bold inline-flex items-center gap-1.5 shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO DIRECTORY</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectMember(prevMember.id)}
              className="text-[var(--color-cyber-blue)] hover:underline font-bold"
            >
              ← PREV: {prevMember.name}
            </button>
            <span className="text-[var(--color-cool-gray)]">•</span>
            <button
              type="button"
              onClick={() => onSelectMember(nextMember.id)}
              className="text-[var(--color-cyber-blue)] hover:underline font-bold"
            >
              NEXT: {nextMember.name} →
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Unlabeled Image */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[var(--color-charcoal)]/85 flex items-center justify-center p-4 font-body-arial backdrop-blur-xs"
          role="dialog"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white border-2 border-[var(--color-charcoal)] w-full max-w-2xl document-border overflow-hidden p-4 sm:p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--color-silver)] pb-2 font-mono-code text-xs">
              <span className="font-bold text-[var(--color-cyber-blue)]">
                {member.name.toUpperCase()} // GALLERY
              </span>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close image"
                className="px-2 py-0.5 bg-red-600 text-white font-bold cursor-pointer hover:bg-red-700 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="aspect-square w-full max-w-lg mx-auto bg-[var(--color-silver)]/40 border border-[var(--color-cool-gray)] flex items-center justify-center overflow-hidden">
              {selectedPhoto.imagePath ? (
                <img
                  src={selectedPhoto.imagePath}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center space-y-2">
                  <ImageIcon className="w-16 h-16 text-[var(--color-cool-gray)]/60" />
                </div>
              )}
            </div>

            <div className="text-right pt-2 border-t border-[var(--color-silver)]">
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="px-4 py-1.5 bg-[var(--color-charcoal)] text-white hover:bg-black font-mono-code text-xs font-bold cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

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
