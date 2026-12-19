/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Compass, MapPin, Calendar, Clock, X, Lock, CheckCircle2, ShieldCheck, ExternalLink, ArrowRight } from 'lucide-react';
import { TourPage, getStartTourPage } from '../data/tourData';

interface StartTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenVenueModal?: (page: TourPage) => void;
  onOpenPassportPage?: (pageNumber: string) => void;
}

export const StartTourModal: React.FC<StartTourModalProps> = ({
  isOpen,
  onClose,
  onOpenVenueModal,
  onOpenPassportPage,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const nowMs = Date.now();
  const selection = getStartTourPage(nowMs);
  const selectedPage = selection.page;
  const isUnlocked = selection.isUnlocked;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--color-charcoal)]/75 flex items-center justify-center p-4 font-body-arial overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="start-tour-title"
      onClick={onClose}
    >
      <div
        className="bg-white border-2 border-[var(--color-charcoal)] w-full max-w-xl document-border overflow-hidden shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Bar */}
        <div className="bg-[var(--color-cyber-blue)] text-white px-3 py-1.5 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
          <div className="flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[var(--color-soft-teal)] animate-spin" />
            <span id="start-tour-title" className="font-bold">
              START_TOUR // DESTINATION_ROUTING.exe
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="px-2 py-0.5 bg-red-600 text-white text-[11px] font-bold hover:bg-red-700 cursor-pointer"
          >
            X
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Status Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-silver)] pb-4">
            <div>
              <div className="font-mono-code text-[11px] text-[var(--color-cyber-blue)] font-bold tracking-wider">
                AUTHORITATIVE DESTINATION SELECTION
              </div>
              <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold mt-0.5">
                {isUnlocked ? 'Current Active Stop' : 'Tour Staging · Next Destination'}
              </h2>
            </div>

            <div
              className={`px-3 py-1.5 border font-mono-code text-xs font-bold shrink-0 flex items-center gap-1.5 ${
                isUnlocked
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-500'
                  : 'bg-amber-50 text-amber-800 border-amber-500'
              }`}
            >
              {isUnlocked ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>UNLOCKED</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>PRE-TOUR STAGING</span>
                </>
              )}
            </div>
          </div>

          {/* Selected Destination Card */}
          <div className="bg-[var(--color-ice-blue)]/50 border-2 border-[var(--color-cyber-blue)] p-5 relative shadow-inner space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-xs font-bold bg-[var(--color-cyber-blue)] text-white px-2.5 py-0.5 shadow-xs">
                PAGE {selectedPage.pageNumber} // {selectedPage.legLabel}
              </span>
              <span className="font-mono-code text-xs text-[var(--color-charcoal)] font-bold">
                DATE: {selectedPage.dateStr}
              </span>
            </div>

            <div>
              <div className="font-mono-code text-xs text-[var(--color-cool-gray)]">
                FEATURED MEMBER: <span className="font-bold text-[var(--color-charcoal)]">{selectedPage.memberName}</span>
              </div>
              <h3 className="font-display text-lg sm:text-xl text-[var(--color-charcoal)] font-bold mt-1">
                {selectedPage.eventName}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-[var(--color-charcoal)] mt-1.5 font-body-arial">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span className="font-bold">{selectedPage.venue}</span>
                <span>—</span>
                <span>{selectedPage.city}, {selectedPage.country}</span>
              </div>
            </div>

            {/* Unlock Times */}
            <div className="bg-white p-3 border border-[var(--color-cool-gray)]/50 space-y-1">
              <div className="text-[10px] font-mono-code text-[var(--color-cool-gray)] uppercase font-bold">
                PASSPORT UNLOCK SCHEDULE:
              </div>
              <div className="font-mono-code text-xs font-bold text-[var(--color-cyber-blue)]">
                {selectedPage.localUnlockTime} / {selectedPage.mdtUnlockTime}
              </div>
              <div className="text-[10px] text-[var(--color-cool-gray)] font-body-arial">
                (Fixed 12:00 PM venue-local time paired with MDT GMT+8 reference)
              </div>
            </div>

            {/* Tie Breaker Info if applicable */}
            {selection.tieBreakerApplied && (
              <div className="text-[10px] font-mono-code text-[var(--color-cool-gray)] bg-white/70 p-2 border border-[var(--color-cool-gray)]/40">
                INFO: Deterministic tie-breaker applied for simultaneous unlock. All matching pages remain independently available in the tour schedule.
              </div>
            )}
          </div>

          {/* Phase 2 Foundation Notice */}
          <div className="bg-[var(--color-silver)]/50 border border-[var(--color-cool-gray)] p-4 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-[var(--color-charcoal)]">
              <ShieldCheck className="w-4 h-4 text-[var(--color-cyber-blue)]" />
              <span>Phase 2 Routing Foundation Active</span>
            </div>
            <p className="text-[var(--color-charcoal)] leading-relaxed text-[11px]">
              You have been routed to the authoritative destination according to your real-time campaign clock. Full interactive passport stamping, souvenir collection, and attendance logging will activate in Phase 4 & Phase 5.
            </p>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {onOpenPassportPage && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPassportPage(selectedPage.pageNumber);
                  }}
                  className="w-full sm:w-auto px-5 py-2 bg-[var(--color-cyber-blue)] text-white hover:bg-[var(--color-cyber-blue)]/90 font-mono-code text-xs font-bold transition-colors inline-flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <span>OPEN PASSPORT PAGE {selectedPage.pageNumber}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              {onOpenVenueModal && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenVenueModal(selectedPage);
                  }}
                  className="w-full sm:w-auto px-4 py-2 border border-[var(--color-cyber-blue)] text-[var(--color-cyber-blue)] hover:bg-[var(--color-ice-blue)] font-mono-code text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>View Google Maps Venue</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2 bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 font-body-arial text-xs font-bold shadow-xs cursor-pointer ml-auto"
            >
              DISMISS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
