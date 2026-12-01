import React, { useEffect, useState } from 'react';
import type { Outlet } from '../types/index.ts';
import { fetchOutlets } from '../utils/api.ts';
import { mediaUrl } from '../utils/basePath.ts';

interface OutletLandingProps {
  onSelectOutlet: (code: string, route: 'vote' | 'leaderboard' | 'display') => void;
  onOpenAdmin: () => void;
}

export const OutletLanding: React.FC<OutletLandingProps> = ({
  onSelectOutlet,
  onOpenAdmin,
}) => {
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOutlets()
      .then((data) => setOutlets(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="kgt-bg min-h-screen text-[#F6F8F3] flex flex-col justify-between selection:bg-[#F0C35A]/30">
      {/* Background cinematic glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[400px] bg-gradient-to-b from-[#E2C285]/15 via-[#F0C35A]/5 to-transparent blur-3xl pointer-events-none" />

      {/* Main Container */}
      <main className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-16 flex-1 flex flex-col items-center text-center">
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-10">
          <img
            src={mediaUrl("/assets/kgt/wonderland-logo.webp")}
            alt="Black Owl Christmas Wonderland"
            className="w-[min(82vw,460px)] h-auto object-contain drop-shadow-[0_4px_25px_rgba(226,194,133,0.4)] mb-4 hover:scale-105 transition-transform"
          />
          <h1
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            className="tracking-[0.08em] text-xl sm:text-3xl font-black text-[#F6F8F3] uppercase text-balance max-w-3xl"
          >
            Kids Got Talent &amp; Dog Show Voting
          </h1>
          <p className="tracking-[0.35em] text-xs sm:text-sm font-bold text-[#E2C285] uppercase mt-1">
            BLACK OWL
          </p>
          <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#16301F] border border-[#2D5A3E] text-xs text-[#A7BBA9]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>6 Outlets Live • 1 Vote Per Outlet</span>
          </div>
        </div>

        {/* Introduction */}
        <div className="max-w-xl text-xs sm:text-sm text-[#A7BBA9] mb-8 leading-relaxed">
          Select an outlet below to access the guest voting portal, public leaderboard, or 16:9 stage LED screen. In production venues, guests scan their table QR code directly into their respective venue.
        </div>

        {/* 6 Outlets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full text-left">
          {loading ? (
            <div className="col-span-full py-12 text-center text-[#A7BBA9]">
              Loading venue outlets...
            </div>
          ) : (
            outlets.map((outlet) => (
              <div
                key={outlet.code}
                className="kgt-frame bg-[#16301F]/85 backdrop-blur-sm rounded-[28px] p-5 shadow-xl transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-['Fredoka'] font-black text-xs text-[#E2C285] tracking-wider">
                      {outlet.code}
                    </span>
                    <span
                      className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                        outlet.votingActive
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                          : 'bg-rose-950 text-rose-300 border-rose-800'
                      }`}
                    >
                      {outlet.votingActive ? 'Voting Live' : 'Closed'}
                    </span>
                  </div>

                  <h3 className="font-['Fredoka'] font-bold text-lg text-[#F6F8F3] group-hover:text-[#F0C35A] transition-colors">
                    {outlet.name}
                  </h3>
                  <p className="text-xs text-[#A7BBA9] mt-0.5">
                    {outlet.city}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#A7BBA9] bg-[#0D1F15] rounded-xl p-2 px-3 border border-[#2D5A3E]/40">
                    <span>Event Votes:</span>
                    <span className="font-['Fredoka'] font-bold text-[#F0C35A]">
                      {outlet.totalVotes}
                    </span>
                  </div>
                </div>

                {/* Outlet Access Buttons */}
                <div className="mt-4 pt-3 border-t border-[#2D5A3E]/50 flex flex-col gap-2">
                  <button
                    onClick={() => onSelectOutlet(outlet.code, 'vote')}
                    className="w-full py-2.5 rounded-xl bg-[#F0C35A] hover:bg-[#E0AE3E] text-[#0D1F15] font-extrabold text-xs tracking-wider uppercase transition-colors shadow flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Guest Vote Portal</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectOutlet(outlet.code, 'leaderboard')}
                      className="py-1.5 px-2 rounded-lg bg-[#112619] hover:bg-[#1D3D29] text-[#E2C285] hover:text-[#F0C35A] text-[11px] font-semibold text-center border border-[#2D5A3E] cursor-pointer"
                    >
                      Standings
                    </button>
                    <button
                      onClick={() => onSelectOutlet(outlet.code, 'display')}
                      className="py-1.5 px-2 rounded-lg bg-[#112619] hover:bg-[#1D3D29] text-[#E2C285] hover:text-[#F0C35A] text-[11px] font-semibold text-center border border-[#2D5A3E] cursor-pointer"
                    >
                      16:9 LED View
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Admin Portal Shortcut */}
        <div className="mt-12 flex flex-col items-center">
          <button
            onClick={onOpenAdmin}
            className="py-2.5 px-5 rounded-2xl bg-[#112619] hover:bg-[#16301F] border border-[#2D5A3E] hover:border-[#E2C285]/50 text-xs font-bold text-[#A7BBA9] hover:text-[#E2C285] tracking-wider uppercase shadow-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <svg className="w-3.5 h-3.5 text-[#E2C285]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Staff Portal (Staff Login Required)</span>
          </button>
          <span className="text-[10px] text-[#A7BBA9]/50 mt-1">
            Restricted to Black Owl venue managers and stage operators
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-5 text-center text-xs text-[#A7BBA9] border-t border-[#16301F] bg-[#0D1F15]/70">
        CHRISTMAS WONDERLAND 2026 • BLACK OWL INDONESIA
      </footer>
    </div>
  );
};
