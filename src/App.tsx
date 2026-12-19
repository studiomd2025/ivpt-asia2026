/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, testConnection } from './lib/firebase';
import { Navbar } from './components/Navbar';
import { WelcomePortal } from './components/WelcomePortal';
import { RegisterScreen } from './components/RegisterScreen';
import { LoginScreen } from './components/LoginScreen';
import { PassportIssuedScreen } from './components/PassportIssuedScreen';
import { LandingPage } from './components/LandingPage';
import { MemberDirectory } from './components/MemberDirectory';
import { MemberProfilePage } from './components/MemberProfilePage';
import { DigitalPassportEngine } from './components/DigitalPassportEngine';

export type AppView = 'welcome' | 'register' | 'login' | 'hub' | 'passport' | 'directory' | 'profile';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [currentView, setCurrentView] = useState<AppView>('welcome');
  const [selectedMemberId, setSelectedMemberId] = useState<string>('kim-taehyung');
  const [selectedPassportPage, setSelectedPassportPage] = useState<string | null>(null);

  useEffect(() => {
    // Test Firestore connection on mount
    testConnection().catch(console.warn);

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthChecking(false);
      if (firebaseUser) {
        // When logged in, preserve directory/profile/passport if already there, otherwise default to hub
        setCurrentView((prev) =>
          (prev === 'passport' || prev === 'directory' || prev === 'profile') ? prev : 'hub'
        );
      } else {
        // When not logged in, preserve directory/profile/register/login, otherwise welcome
        setCurrentView((prev) =>
          (prev === 'register' || prev === 'login' || prev === 'directory' || prev === 'profile') ? prev : 'welcome'
        );
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setCurrentView('welcome');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[var(--color-silver)] flex flex-col items-center justify-center p-4">
        <div className="w-10 h-10 border-4 border-[var(--color-cyber-blue)] border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="font-mono-code text-xs text-[var(--color-charcoal)] tracking-widest">
          INITIALIZING ICONIC FIVE VISA NETWORK...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-silver)] scanlines flex flex-col">
      <Navbar
        user={user}
        onNavigate={(view) => {
          if (view === 'passport') {
            setSelectedPassportPage(null);
          }
          setCurrentView(view);
        }}
        currentView={currentView}
        onLogout={user ? handleLogout : undefined}
      />

      <main className="flex-1 py-8 px-4">
        {!user ? (
          <>
            {currentView === 'directory' && (
              <MemberDirectory
                onSelectMember={(id) => {
                  setSelectedMemberId(id);
                  setCurrentView('profile');
                }}
                onNavigateToHub={() => setCurrentView('welcome')}
                onNavigateToPassport={() => setCurrentView('login')}
              />
            )}
            {currentView === 'profile' && (
              <MemberProfilePage
                memberId={selectedMemberId}
                onSelectMember={(id) => setSelectedMemberId(id)}
                onNavigateToDirectory={() => setCurrentView('directory')}
                onNavigateToHub={() => setCurrentView('welcome')}
                onNavigateToPassport={() => setCurrentView('login')}
                onNavigateToPassportPage={(pageNumber) => {
                  setSelectedPassportPage(pageNumber);
                  setCurrentView('login');
                }}
              />
            )}
            {currentView === 'welcome' && (
              <WelcomePortal onNavigate={(view) => setCurrentView(view)} user={user} />
            )}
            {currentView === 'register' && (
              <RegisterScreen
                onSuccess={(newUser) => {
                  setUser(newUser);
                  setCurrentView('hub');
                }}
                onNavigate={(view) => setCurrentView(view)}
              />
            )}
            {currentView === 'login' && (
              <LoginScreen
                onSuccess={(loggedInUser) => {
                  setUser(loggedInUser);
                  setCurrentView(selectedPassportPage ? 'passport' : 'hub');
                }}
                onNavigate={(view) => setCurrentView(view)}
              />
            )}
          </>
        ) : (
          <>
            {currentView === 'passport' && (
              <DigitalPassportEngine
                user={user}
                initialPageNumber={selectedPassportPage}
                onNavigateToHub={() => {
                  setSelectedPassportPage(null);
                  setCurrentView('hub');
                }}
                onNavigateToDirectory={() => setCurrentView('directory')}
                onNavigateToProfile={(id) => {
                  setSelectedMemberId(id);
                  setCurrentView('profile');
                }}
                onLogout={handleLogout}
              />
            )}
            {currentView === 'directory' && (
              <MemberDirectory
                onSelectMember={(id) => {
                  setSelectedMemberId(id);
                  setCurrentView('profile');
                }}
                onNavigateToHub={() => setCurrentView('hub')}
                onNavigateToPassport={() => {
                  setSelectedPassportPage(null);
                  setCurrentView('passport');
                }}
              />
            )}
            {currentView === 'profile' && (
              <MemberProfilePage
                memberId={selectedMemberId}
                onSelectMember={(id) => setSelectedMemberId(id)}
                onNavigateToDirectory={() => setCurrentView('directory')}
                onNavigateToHub={() => setCurrentView('hub')}
                onNavigateToPassport={() => {
                  setSelectedPassportPage(null);
                  setCurrentView('passport');
                }}
                onNavigateToPassportPage={(pageNumber) => {
                  setSelectedPassportPage(pageNumber);
                  setCurrentView('passport');
                }}
              />
            )}
            {currentView === 'hub' && (
              <LandingPage
                user={user}
                onNavigateToPassport={() => {
                  setSelectedPassportPage(null);
                  setCurrentView('passport');
                }}
                onNavigateToPassportPage={(pageNumber) => {
                  setSelectedPassportPage(pageNumber);
                  setCurrentView('passport');
                }}
                onNavigateToDirectory={() => setCurrentView('directory')}
                onNavigateToProfile={(id) => {
                  setSelectedMemberId(id);
                  setCurrentView('profile');
                }}
                onLogout={handleLogout}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-2 border-[var(--color-charcoal)] pt-4 pb-0 text-center text-xs font-mono-code text-[var(--color-cool-gray)]">
        <div className="px-4 pb-3">
          <div className="font-bold text-[var(--color-charcoal)]">ICONIC FIVE ASIAN PROXY TOUR 2026</div>
          <div className="mt-1 text-[10px]">© 2026 Project MD</div>
        </div>

        {/* Entertainment Companies & Labels Bar */}
        <div className="bg-[var(--color-charcoal)] border-t border-[var(--color-cool-gray)] py-3 px-4">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] font-mono-code text-white/80 tracking-wider">
            <span className="hover:text-white transition-colors">HYBE Labels</span>
            <span className="text-white/30">|</span>
            <span className="hover:text-white transition-colors">Big Hit Music</span>
            <span className="text-white/30">|</span>
            <span className="hover:text-white transition-colors">Belift Lab</span>
            <span className="text-white/30">|</span>
            <span className="hover:text-white transition-colors">78 Records</span>
            <span className="text-white/30">|</span>
            <span className="hover:text-white transition-colors">Ace Factory</span>
            <span className="text-white/30">|</span>
            <span className="hover:text-white transition-colors">KQ Entertainment</span>
            <span className="text-white/30">|</span>
            <span className="hover:text-white transition-colors">SM Entertainment</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
