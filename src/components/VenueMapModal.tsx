/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { MapPin, X, ExternalLink, ShieldCheck } from 'lucide-react';

interface VenueMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  venueQuery: string;
  venueLabel: string;
  cityLabel: string;
  dateLabel: string;
}

/**
 * VenueMapModal: Uses Google Maps Embed API via simple iframe embed.
 * 
 * Cost & API Safety:
 * - Uses ONLY Google Maps Embed API (`/maps/embed/v1/place`).
 * - No dynamic JS API, Places, Directions, or Geocoding APIs are used.
 * - API Key Security: Accessed via environment variable `VITE_GOOGLE_MAPS_EMBED_KEY` or `VITE_GOOGLE_MAPS_API_KEY`.
 * - Restriction Instruction: Restrict your API key in Google Cloud Console to "Maps Embed API" only and authorized website referrers.
 */
export const VenueMapModal: React.FC<VenueMapModalProps> = ({
  isOpen,
  onClose,
  venueQuery,
  venueLabel,
  cityLabel,
  dateLabel,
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

  // Retrieve Google Maps Embed API Key from environment variables
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY || import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  // Google Maps Embed API URL (Embed API only, zero billable JS/Places APIs)
  const embedUrl = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(venueQuery)}`
    : '';

  // External fallback navigation link
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueQuery)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--color-charcoal)]/70 flex items-center justify-center p-4 font-body-arial"
      role="dialog"
      aria-modal="true"
      aria-labelledby="venue-map-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border-2 border-[var(--color-charcoal)] w-full max-w-2xl document-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Retro OS Modal Title Bar */}
        <div className="bg-[var(--color-cyber-blue)] text-white px-3 py-1.5 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[var(--color-soft-teal)] animate-bounce" />
            <span id="venue-map-modal-title" className="font-bold">
              VENUE_MAP // {venueQuery.replace(/[^a-zA-Z0-9]/g, '_').toUpperCase()}.embed
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close venue map"
            className="px-1.5 bg-red-600 text-white text-[10px] font-bold hover:bg-red-700 cursor-pointer flex items-center justify-center"
          >
            X
          </button>
        </div>

        {/* Sub-header metadata */}
        <div className="bg-[var(--color-silver)] px-4 py-2 border-b border-[var(--color-cool-gray)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-body-arial font-bold text-[var(--color-charcoal)]">
            {venueLabel} — {cityLabel}
          </div>
          <div className="font-mono-code text-[11px] text-[var(--color-cyber-blue)] font-bold">
            DATE: {dateLabel}
          </div>
        </div>

        {/* Map Body (Google Maps Embed API Iframe) */}
        <div className="p-4 space-y-3">
          <div className="w-full h-[340px] sm:h-[400px] border-2 border-[var(--color-charcoal)] bg-[var(--color-silver)] overflow-hidden relative">
            {apiKey && embedUrl ? (
              <iframe
                title={`Google Maps Embed - ${venueLabel}`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={embedUrl}
              ></iframe>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[var(--color-ice-blue)]/60">
                <ShieldCheck className="w-10 h-10 text-[var(--color-cyber-blue)] mb-2" />
                <div className="font-display text-sm font-bold text-[var(--color-charcoal)]">
                  Google Maps Embed API Key Required
                </div>
                <p className="font-body-arial text-xs text-[var(--color-cool-gray)] max-w-md mt-1 mb-3">
                  Please configure <code className="font-mono-code bg-white px-1 py-0.5 border">VITE_GOOGLE_MAPS_EMBED_KEY</code> in your environment or AI Studio secrets to load interactive embedded venue maps.
                </p>
                <a
                  href={externalMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[var(--color-cyber-blue)] text-white hover:bg-[var(--color-cyber-blue)]/90 font-mono-code text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
                >
                  <span>Open in External Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          <div className="bg-[var(--color-ice-blue)]/50 border border-[var(--color-cyber-blue)]/40 px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="font-body-arial text-[var(--color-charcoal)] flex items-center gap-1.5">
              <span className="font-bold">{venueLabel}</span> ({cityLabel}) — Google Maps Embed API
            </div>
            <a
              href={externalMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-code text-[11px] text-[var(--color-cyber-blue)] underline hover:font-bold"
            >
              <span>Open Google Maps Fallback ↗</span>
            </a>
          </div>

          <div className="mt-2 flex items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-charcoal)]/90 font-body-arial text-xs font-bold border border-[var(--color-charcoal)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>CLOSE MAP</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
