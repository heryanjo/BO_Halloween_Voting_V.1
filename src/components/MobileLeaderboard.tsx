import React from 'react';
import type { Contestant, Outlet } from '../types/index.ts';
import { mediaUrl } from '../utils/basePath.ts';

interface MobileLeaderboardProps {
  outlet: Outlet;
  leaderboard: Contestant[];
  isLoading: boolean;
  onRefresh?: () => void;
  votedContestantId?: string;
}

export const MobileLeaderboard: React.FC<MobileLeaderboardProps> = ({
  outlet,
  leaderboard,
  isLoading,
  onRefresh,
  votedContestantId,
}) => {
  const topThree = leaderboard.slice(0, 3);
  const remaining = leaderboard.slice(3);

  // Reorder top 3 for visual podium: [Rank 2, Rank 1, Rank 3] if 3 available
  const podiumOrder = topThree.length === 3 ? [topThree[1], topThree[0], topThree[2]] : topThree;

  return (
    <div className="w-full max-w-md mx-auto px-4 py-3 space-y-5 animate-fade-in pb-12">
      {/* Title & Live Totals Bar */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="font-['Fredoka'] text-sm sm:text-base font-bold text-[#F6F8F3] tracking-wider uppercase">
            LIVE STANDINGS
          </h2>
          <p className="text-[11px] text-[#A7BBA9]">
            {outlet.totalVotes} total verified votes recorded
          </p>
        </div>
        {onRefresh && (
          <button
            onClick={onRefresh}
            aria-label="Refresh leaderboard"
            className="p-2 rounded-xl bg-[#16301F] border border-[#2D5A3E] text-[#E2C285] hover:text-[#F0C35A] transition-colors cursor-pointer"
          >
            <svg
              className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Top 3 Podium Spotlight */}
      {topThree.length > 0 && (
        <div className="pt-2 pb-1">
          <div className="grid grid-cols-3 gap-2 sm:gap-3 items-end">
            {podiumOrder.map((contestant) => {
              const rank = contestant.rank || 1;
              const isFirst = rank === 1;
              const isSecond = rank === 2;
              const isThird = rank === 3;

              const badgeColor = isFirst
                ? 'bg-[#E2C285] text-[#0D1F15] border-[#F3E3BC]'
                : isSecond
                ? 'bg-[#A7BBA9] text-[#0D1F15] border-[#DCE5DD]'
                : 'bg-[#C8303C] text-[#0D1F15] border-[#F0C35A]';

              const ringBorder = isFirst
                ? 'border-2 border-[#E2C285] shadow-[0_0_20px_rgba(226,194,133,0.3)]'
                : isSecond
                ? 'border border-[#A7BBA9]/80'
                : 'border border-[#C8303C]/80';

              return (
                <div
                  key={contestant.id}
                  className={`flex flex-col items-center text-center ${
                    isFirst ? '-translate-y-2' : ''
                  }`}
                >
                  {/* Avatar / Portrait with rank badge */}
                  <div className="relative mb-2">
                    <div
                      className={`relative rounded-2xl overflow-hidden bg-[#10241A] ${ringBorder} ${
                        isFirst ? 'w-20 h-24 sm:w-24 sm:h-28' : 'w-16 h-20 sm:w-20 sm:h-24'
                      }`}
                    >
                      <img
                        src={mediaUrl(contestant.imageUrl)}
                        alt={contestant.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                      {votedContestantId === contestant.id && (
                        <div className="absolute inset-0 bg-[#E2C285]/25 border-2 border-[#E2C285] flex items-center justify-center">
                          <span className="bg-[#0D1F15]/90 text-[#E2C285] text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                            Your Vote
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Numeric Rank Pill */}
                    <div
                      className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-black tracking-wider uppercase border shadow-md ${badgeColor}`}
                    >
                      #{rank}
                    </div>
                  </div>

                  {/* Contestant info */}
                  <div className="w-full px-1 mt-1">
                    <span className="text-[10px] font-['Fredoka'] font-bold text-[#E2C285]">
                      {contestant.numberDisplay}
                    </span>
                    <h3 className="font-semibold text-xs text-[#F6F8F3] truncate mt-0.5">
                      {contestant.name}
                    </h3>
                    <p className="text-[10px] text-[#F0C35A] truncate font-medium mt-0.5">
                      {contestant.instagram || (contestant.costume?.startsWith('@') ? contestant.costume : `@${contestant.costume}`)}
                    </p>
                    <div className="mt-1 inline-block px-2 py-0.5 rounded-md bg-[#16301F] border border-[#2D5A3E] text-[10px] sm:text-xs font-bold text-[#F0C35A]">
                      {contestant.votes} {contestant.votes === 1 ? 'vote' : 'votes'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Ranks 4+ List */}
      <div className="space-y-2 pt-2">
        <h3 className="text-xs font-bold tracking-widest text-[#A7BBA9] uppercase px-1">
          All Ranked Contestants
        </h3>

        {leaderboard.length === 0 ? (
          <div className="text-center py-8 bg-[#16301F] rounded-2xl border border-[#2D5A3E]/60 p-4">
            <p className="text-xs text-[#A7BBA9]">No contestants registered yet.</p>
          </div>
        ) : (
          leaderboard.map((contestant) => {
            const isVoted = votedContestantId === contestant.id;
            return (
              <div
                key={contestant.id}
                className={`flex items-center justify-between p-3 rounded-2xl bg-[#16301F] border transition-all ${
                  isVoted
                    ? 'border-[#E2C285] ring-1 ring-[#E2C285]/40'
                    : 'border-[#2D5A3E]/50 hover:border-[#2D5A3E]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* Rank number */}
                  <div className="w-7 text-center font-['Fredoka'] font-bold text-sm text-[#A7BBA9]">
                    #{contestant.rank}
                  </div>

                  {/* Thumbnail */}
                  <div className="relative w-11 h-13 rounded-xl overflow-hidden bg-[#10241A] flex-shrink-0">
                    <img
                      src={mediaUrl(contestant.imageUrl)}
                      alt={contestant.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                  </div>

                  {/* Info */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-['Fredoka'] font-bold text-[#E2C285]">
                        {contestant.numberDisplay}
                      </span>
                      <h4 className="font-semibold text-xs sm:text-sm text-[#F6F8F3] truncate">
                        {contestant.name}
                      </h4>
                      {isVoted && (
                        <span className="text-[9px] bg-[#E2C285]/20 text-[#E2C285] px-1.5 py-0.2 rounded font-bold uppercase">
                          Your Vote
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#F0C35A] truncate font-medium mt-0.5">
                      {contestant.instagram || (contestant.costume?.startsWith('@') ? contestant.costume : `@${contestant.costume}`)}
                    </p>
                  </div>
                </div>

                {/* Vote Count Badge */}
                <div className="flex-shrink-0 text-right pl-2">
                  <span className="font-['Fredoka'] font-bold text-sm sm:text-base text-[#F0C35A]">
                    {contestant.votes}
                  </span>
                  <span className="block text-[10px] text-[#A7BBA9] uppercase font-medium">
                    {contestant.votes === 1 ? 'vote' : 'votes'}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
