/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Calendar, Users, FileText, LogOut } from 'lucide-react';

interface NavbarProps {
  user: any;
  onNavigate: (view: 'welcome' | 'register' | 'login' | 'hub' | 'directory' | 'passport') => void;
  currentView: string;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onNavigate, currentView, onLogout }) => {
  const handleScrollTo = (elementId: string) => {
    if (currentView !== 'hub') {
      onNavigate('hub');
      setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(elementId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white border-b-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)] px-4 py-2.5 shadow-xs font-body-arial sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand / Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onNavigate(user ? 'hub' : 'welcome')}
        >
          {/* Stay Logo 2 */}
          <div className="w-9 h-9 bg-[var(--color-cyber-blue)] text-white flex items-center justify-center border border-[var(--color-charcoal)] shadow-xs overflow-hidden">
            <img
              src="/public/assets/aistudio/stay_logo_2_dda6c4a3.png"
              alt="Stay Logo"
              className="w-full h-full object-cover filter contrast-125"
            />
          </div>
          <div>
            <div className="font-display text-xs tracking-wider whitespace-nowrap">
              <span className="text-[var(--color-cyber-blue)] font-bold">ICONIC FIVE</span>{' '}
              <span className="text-[var(--color-charcoal)] font-bold">ASIAN PROXY TOUR 2026</span>
            </div>
          </div>
        </div>

        {/* Navigation & Controls */}
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-3 text-xs">
          {/* Retro visitor hit counter */}
          <div className="hidden xl:flex items-center gap-1 bg-black text-[var(--color-soft-teal)] px-2 py-0.5 font-mono-code text-[10px] border border-[var(--color-cool-gray)]">
            <span>HITS:</span>
            <span className="tracking-widest">0084921</span>
          </div>

          {user ? (
            <div className="flex flex-wrap items-center gap-2">
              {/* Tour Hub Link */}
              <button
                type="button"
                onClick={() => onNavigate('hub')}
                className={`px-2.5 py-1 font-mono-code text-xs font-bold border transition-colors ${
                  currentView === 'hub'
                    ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                    : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
                }`}
              >
                TOUR HUB
              </button>

              {/* Members Directory Link */}
              <button
                type="button"
                onClick={() => onNavigate('directory')}
                className={`px-2.5 py-1 font-mono-code text-xs font-bold border transition-colors ${
                  currentView === 'directory' || currentView === 'profile'
                    ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                    : 'bg-white text-[var(--color-charcoal)] border-[var(--color-cool-gray)] hover:bg-[var(--color-ice-blue)]'
                }`}
              >
                MEMBERS
              </button>

              {/* Itinerary Jump */}
              <button
                type="button"
                onClick={() => handleScrollTo('tour-schedule')}
                className="px-2.5 py-1 bg-white hover:bg-[var(--color-ice-blue)] text-[var(--color-charcoal)] border border-[var(--color-cool-gray)] font-mono-code text-xs font-bold transition-colors hidden sm:inline-block"
              >
                ITINERARY
              </button>

              {/* Passport Credential Link */}
              <button
                type="button"
                onClick={() => onNavigate('passport')}
                className={`px-2.5 py-1 font-mono-code text-xs font-bold border transition-colors ${
                  currentView === 'passport'
                    ? 'bg-[var(--color-cyber-blue)] text-white border-[var(--color-charcoal)]'
                    : 'bg-white text-[var(--color-cyber-blue)] border-[var(--color-cyber-blue)] hover:bg-[var(--color-ice-blue)]'
                }`}
              >
                PASSPORT
              </button>

              {/* User Identity Pill */}
              <span className="bg-[var(--color-silver)] px-2.5 py-1 text-[var(--color-charcoal)] border border-[var(--color-cool-gray)] font-mono-code text-[11px] truncate max-w-[130px] hidden md:inline-block">
                DEANA: @{user.displayName || user.email?.split('@')[0] || 'traveler'}
              </span>

              {/* Logout Button */}
              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  title="Logout"
                  className="px-2 py-1 bg-[var(--color-charcoal)] text-white hover:bg-red-700 font-mono-code text-xs font-bold border border-[var(--color-charcoal)] transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  <span className="hidden sm:inline">EXIT</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('login')}
                className={`px-3 py-1 border border-[var(--color-charcoal)] transition-colors font-body-arial text-xs font-bold ${
                  currentView === 'login' 
                    ? 'bg-[var(--color-cyber-blue)] text-white' 
                    : 'bg-white text-[var(--color-cyber-blue)] hover:bg-[var(--color-ice-blue)]'
                }`}
              >
                LOGIN
              </button>
              <button
                onClick={() => onNavigate('register')}
                className={`px-3 py-1 transition-colors font-body-arial text-xs font-bold border border-[var(--color-charcoal)] ${
                  currentView === 'register' 
                    ? 'bg-[var(--color-soft-teal)] text-[var(--color-charcoal)]' 
                    : 'bg-[var(--color-cyber-blue)] text-white hover:bg-[var(--color-cyber-blue)]/90'
                }`}
              >
                CREATE PASSPORT
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
