/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Compass, MapPin, Globe, ExternalLink, Calendar } from 'lucide-react';
import { TOUR_PAGES, TourPage } from '../data/tourData';

interface CityMarker {
  id: string;
  name: string;
  country: string;
  xPercent: number; // SVG coordinate percentage
  yPercent: number;
  pages: string[];
  members: string[];
  legs: string[];
  venues: string[];
}

export const TOUR_MAP_CITIES: CityMarker[] = [
  {
    id: 'goyang-seoul',
    name: 'Seoul & Goyang',
    country: 'South Korea',
    xPercent: 71,
    yPercent: 33,
    pages: ['12', '13', '14', '15', '16', '17', '20'],
    members: ['Sungchan', 'Sunghoon', 'Juyeon', 'Yunho'],
    legs: ['LEG 3'],
    venues: ['KSPO Dome', 'KINTEX Exhibition Center 1'],
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    xPercent: 82,
    yPercent: 36,
    pages: ['01', '02', '08', '09'],
    members: ['Sunghoon', 'Yunho', 'Sungchan'],
    legs: ['LEG 1', 'LEG 2'],
    venues: ['Tokyo Dome', 'Japan National Stadium'],
  },
  {
    id: 'nagoya',
    name: 'Nagoya',
    country: 'Japan',
    xPercent: 78,
    yPercent: 40,
    pages: ['18', '21'],
    members: ['Sunghoon'],
    legs: ['LEG 3'],
    venues: ['Vantelin Dome Nagoya'],
  },
  {
    id: 'kaohsiung',
    name: 'Kaohsiung',
    country: 'Taiwan',
    xPercent: 64,
    yPercent: 55,
    pages: ['04', '05'],
    members: ['Yunho', 'Sungchan'],
    legs: ['LEG 1'],
    venues: ['National Stadium Kaohsiung'],
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    xPercent: 42,
    yPercent: 67,
    pages: ['03', '06', '07'],
    members: ['Taehyung'],
    legs: ['LEG 1'],
    venues: ['Rajamangala Stadium'],
  },
  {
    id: 'kuala-lumpur',
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    xPercent: 46,
    yPercent: 82,
    pages: ['10', '11'],
    members: ['Taehyung'],
    legs: ['LEG 2'],
    venues: ['Bukit Jalil Stadium'],
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    country: 'Indonesia',
    xPercent: 50,
    yPercent: 93,
    pages: ['19', '22'],
    members: ['Taehyung'],
    legs: ['LEG 3'],
    venues: ['Gelora Bung Karno Stadium'],
  },
];

interface AsiaTourMapGraphicProps {
  onSelectCity?: (city: CityMarker) => void;
  onOpenVenueModal?: (page: TourPage) => void;
}

export const AsiaTourMapGraphic: React.FC<AsiaTourMapGraphicProps> = ({
  onSelectCity,
  onOpenVenueModal,
}) => {
  const [activeCity, setActiveCity] = useState<CityMarker>(TOUR_MAP_CITIES[0]);
  const [selectedLegFilter, setSelectedLegFilter] = useState<'ALL' | 'LEG 1' | 'LEG 2' | 'LEG 3'>('ALL');

  const filteredCities = selectedLegFilter === 'ALL'
    ? TOUR_MAP_CITIES
    : TOUR_MAP_CITIES.filter((c) => c.legs.includes(selectedLegFilter));

  const cityPages = TOUR_PAGES.filter((p) => activeCity.pages.includes(p.pageNumber));

  return (
    <div className="bg-white border-2 border-[var(--color-charcoal)] document-border overflow-hidden font-body-arial">
      {/* OS Header Bar */}
      <div className="bg-[var(--color-cyber-blue)] text-white px-4 py-2 flex items-center justify-between text-xs font-mono-code border-b-2 border-[var(--color-charcoal)]">
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-[var(--color-soft-teal)] animate-spin" />
          <span className="font-bold">DECENTRALIZED_ASIA_ROUTING // SCHEMATIC.svg</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[var(--color-silver)] font-mono-code hidden sm:inline">
            COORDINATES: ASIA-PACIFIC 8-CITIES
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {/* Section Heading & Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--color-silver)] pb-4">
          <div>
            <div className="font-mono-code text-xs text-[var(--color-cyber-blue)] font-bold">
              GEOGRAPHIC OVERVIEW // 8 CITIES · 9 VENUES
            </div>
            <h2 className="font-display text-xl sm:text-2xl text-[var(--color-charcoal)] font-bold">
              The Asian Proxy Tour Grid
            </h2>
            <p className="text-xs text-[var(--color-cool-gray)] mt-1 font-body-arial">
              Fans follow five member journeys across decentralized world tours, festivals, and concerts.
            </p>
          </div>

          {/* Leg Filter Buttons */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-mono-code text-[11px] text-[var(--color-cool-gray)] mr-1">FILTER:</span>
            {(['ALL', 'LEG 1', 'LEG 2', 'LEG 3'] as const).map((leg) => (
              <button
                key={leg}
                type="button"
                onClick={() => setSelectedLegFilter(leg)}
                className={`px-2.5 py-1 text-[11px] font-mono-code font-bold border transition-colors ${
                  selectedLegFilter === leg
                    ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                    : 'bg-[var(--color-silver)]/50 text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
                }`}
              >
                {leg}
              </button>
            ))}
          </div>
        </div>

        {/* Map Canvas and Info Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* SVG Map Graphic Container (8 cols) */}
          <div className="lg:col-span-8 bg-[var(--color-ice-blue)]/50 border-2 border-[var(--color-cyber-blue)] p-4 relative overflow-hidden shadow-inner min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
            {/* Blueprint Grid Lines Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#004d8015_1px,transparent_1px),linear-gradient(to_bottom,#004d8015_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            {/* Retro Compass Rose / Radar Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full border border-[var(--color-cyber-blue)]/20 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] rounded-full border border-[var(--color-cyber-blue)]/25 pointer-events-none"></div>

            {/* Stylized SVG Map of East & Southeast Asia */}
            <svg
              viewBox="0 0 1000 750"
              className="w-full h-full max-h-[460px] object-contain relative z-0 select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="landGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#dce9f2" />
                  <stop offset="100%" stopColor="#c5d8e7" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Mainland Asia stylized landmass outlines */}
              <path
                d="M 120 180 Q 250 160 420 170 Q 560 180 650 240 Q 690 280 630 330 Q 570 380 520 440 Q 480 500 420 540 Q 360 520 320 440 Q 280 380 200 320 Z"
                fill="url(#landGradient)"
                stroke="#004d80"
                strokeWidth="2"
                strokeOpacity="0.4"
              />

              {/* Korean Peninsula */}
              <path
                d="M 680 230 Q 720 235 730 270 Q 725 320 705 340 Q 690 330 685 280 Z"
                fill="url(#landGradient)"
                stroke="#004d80"
                strokeWidth="2"
                strokeOpacity="0.6"
              />

              {/* Japanese Archipelago */}
              <path
                d="M 760 250 Q 820 280 840 330 Q 830 380 770 420 Q 740 400 770 340 Z"
                fill="url(#landGradient)"
                stroke="#004d80"
                strokeWidth="2"
                strokeOpacity="0.6"
              />

              {/* Taiwan Island */}
              <path
                d="M 630 490 Q 655 490 650 530 Q 635 550 625 520 Z"
                fill="url(#landGradient)"
                stroke="#004d80"
                strokeWidth="2"
                strokeOpacity="0.6"
              />

              {/* Indochina / Thailand */}
              <path
                d="M 390 480 Q 440 500 445 560 Q 430 620 400 620 Q 380 570 375 510 Z"
                fill="url(#landGradient)"
                stroke="#004d80"
                strokeWidth="2"
                strokeOpacity="0.5"
              />

              {/* Malay Peninsula */}
              <path
                d="M 425 610 Q 460 660 475 700 Q 450 710 435 660 Z"
                fill="url(#landGradient)"
                stroke="#004d80"
                strokeWidth="2"
                strokeOpacity="0.5"
              />

              {/* Indonesian Islands / Java */}
              <path
                d="M 450 720 Q 560 725 620 735 Q 600 750 480 745 Z"
                fill="url(#landGradient)"
                stroke="#004d80"
                strokeWidth="2"
                strokeOpacity="0.5"
              />

              {/* Connecting Proxy Flight Paths */}
              {/* LEG 1 Route: Tokyo -> Bangkok -> Kaohsiung */}
              {(selectedLegFilter === 'ALL' || selectedLegFilter === 'LEG 1') && (
                <path
                  d="M 820 270 Q 600 420 420 502"
                  fill="none"
                  stroke="#004d80"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="opacity-75"
                />
              )}
              {(selectedLegFilter === 'ALL' || selectedLegFilter === 'LEG 1') && (
                <path
                  d="M 420 502 Q 530 480 640 412"
                  fill="none"
                  stroke="#004d80"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="opacity-75"
                />
              )}

              {/* LEG 2 Route: Tokyo -> Kuala Lumpur */}
              {(selectedLegFilter === 'ALL' || selectedLegFilter === 'LEG 2') && (
                <path
                  d="M 820 270 Q 650 500 460 615"
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="opacity-75"
                />
              )}

              {/* LEG 3 Route: Goyang/Seoul -> Nagoya -> Jakarta */}
              {(selectedLegFilter === 'ALL' || selectedLegFilter === 'LEG 3') && (
                <path
                  d="M 710 248 Q 745 270 780 300"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="opacity-75"
                />
              )}
              {(selectedLegFilter === 'ALL' || selectedLegFilter === 'LEG 3') && (
                <path
                  d="M 780 300 Q 650 550 500 697"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="opacity-75"
                />
              )}
            </svg>

            {/* Interactive City Nodes positioned via percentages */}
            {filteredCities.map((city) => {
              const isActive = activeCity.id === city.id;
              return (
                <div
                  key={city.id}
                  style={{ left: `${city.xPercent}%`, top: `${city.yPercent}%` }}
                  onClick={() => {
                    setActiveCity(city);
                    if (onSelectCity) onSelectCity(city);
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                >
                  {/* Ping effect for active city */}
                  {isActive && (
                    <div className="absolute -inset-2 rounded-full bg-[var(--color-cyber-blue)]/40 animate-ping"></div>
                  )}

                  {/* Marker Pin */}
                  <div
                    className={`relative px-2 py-0.5 rounded-full flex items-center gap-1 border-2 shadow-md transition-all ${
                      isActive
                        ? 'bg-[var(--color-cyber-blue)] text-white border-white scale-110'
                        : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cyber-blue)] hover:border-black'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span className="font-mono-code text-[10px] font-bold whitespace-nowrap">
                      {city.name.split(' ')[0]}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Schematic Overlay Legend */}
            <div className="absolute bottom-3 left-3 bg-white/95 border border-[var(--color-cyber-blue)] p-2 font-mono-code text-[10px] text-[var(--color-charcoal)] max-w-[210px] shadow-xs">
              <div className="font-bold text-[var(--color-cyber-blue)] mb-0.5">ASIA PROXY NODES</div>
              <div className="text-[9px] text-[var(--color-cool-gray)] leading-tight">
                Click any city marker to inspect venue stops, dates, and assigned members.
              </div>
            </div>
          </div>

          {/* Active City Inspector Panel (4 cols) */}
          <div className="lg:col-span-4 bg-[var(--color-silver)]/40 border border-[var(--color-cool-gray)] p-5 space-y-4">
            <div className="border-b border-[var(--color-cool-gray)]/60 pb-3">
              <div className="flex items-center justify-between text-[11px] font-mono-code text-[var(--color-cyber-blue)] font-bold">
                <span>DESTINATION NODE</span>
                <span>{activeCity.legs.join(' · ')}</span>
              </div>
              <h3 className="font-display text-xl text-[var(--color-charcoal)] font-bold mt-0.5">
                {activeCity.name}
              </h3>
              <div className="text-xs text-[var(--color-cool-gray)] font-body-arial">
                {activeCity.country} · {activeCity.venues.join(' & ')}
              </div>
            </div>

            {/* City's Assigned Passport Pages */}
            <div className="space-y-2">
              <div className="font-mono-code text-[10px] text-[var(--color-cool-gray)] font-bold">
                SCHEDULED PASSPORT STOPS ({cityPages.length}):
              </div>

              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {cityPages.map((page) => (
                  <div
                    key={page.id}
                    className="bg-white p-2.5 border border-[var(--color-cool-gray)]/50 hover:border-[var(--color-cyber-blue)] transition-colors text-xs"
                  >
                    <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--color-cyber-blue)] font-bold">
                      <span>PAGE {page.pageNumber}</span>
                      <span>{page.dateStr}</span>
                    </div>
                    <div className="font-display text-xs text-[var(--color-charcoal)] font-bold mt-0.5">
                      {page.eventName}
                    </div>
                    <div className="text-[11px] text-[var(--color-cool-gray)] mt-0.5 truncate">
                      {page.memberName} @ {page.venue}
                    </div>
                    <div className="mt-2 pt-1 border-t border-[var(--color-silver)] flex items-center justify-between">
                      <span className="font-mono-code text-[10px] text-[var(--color-charcoal)]">
                        {page.localUnlockTime}
                      </span>
                      {onOpenVenueModal && (
                        <button
                          type="button"
                          onClick={() => onOpenVenueModal(page)}
                          className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--color-cyber-blue)] underline hover:font-bold cursor-pointer"
                        >
                          <span>Venue Map ↗</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
