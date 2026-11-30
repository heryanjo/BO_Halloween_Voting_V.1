import React from 'react';
import type { Contestant } from '../types/index.ts';
import { mediaUrl } from '../utils/basePath.ts';

interface PhotoPreviewModalProps {
  contestant: Contestant | null;
  hasVoted: boolean;
  isVotedForThis: boolean;
  votingActive: boolean;
  onVoteClick: (contestant: Contestant) => void;
  onClose: () => void;
}

export const PhotoPreviewModal: React.FC<PhotoPreviewModalProps> = ({
  contestant,
  hasVoted,
  isVotedForThis,
  votingActive,
  onVoteClick,
  onClose,
}) => {
  if (!contestant) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[92vh] flex flex-col bg-[#16301F] border border-[#2D5A3E] rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top close button */}
        <button
          onClick={onClose}
          aria-label="Close photo preview"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md text-[#F6F8F3] flex items-center justify-center hover:bg-[#F0C35A] hover:text-[#0D1F15] transition-all cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Large Portrait Image */}
        <div className="relative w-full aspect-[3/4] max-h-[62vh] bg-[#0D1F15] overflow-hidden">
          <img
            src={mediaUrl(contestant.imageUrl)}
            alt={contestant.name}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16301F] via-transparent to-black/30 pointer-events-none" />

          {/* Floating Number Badge */}
          <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-[#0D1F15]/90 backdrop-blur-md border border-[#E2C285]/50 shadow-lg">
            <span className="font-['Fredoka'] text-sm font-bold text-[#E2C285] tracking-wider">
              {contestant.numberDisplay}
            </span>
          </div>
        </div>

        {/* Content details and bottom bar */}
        <div className="p-4 sm:p-5 flex flex-col gap-3 bg-[#16301F]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#E2C285] tracking-widest uppercase">
                KGT Contestant
              </span>
              <span className="text-xs text-[#A7BBA9]">
                {contestant.votes} {contestant.votes === 1 ? 'vote' : 'votes'}
              </span>
            </div>
            <h3 id="photo-preview-title" className="font-bold text-lg text-[#F6F8F3] mt-0.5">
              {contestant.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#F0C35A] font-semibold mt-0.5 flex items-center gap-1.5">
              <span>{contestant.instagram || (contestant.costume?.startsWith('@') ? contestant.costume : `@${contestant.costume}`)}</span>
            </p>
          </div>

          {contestant.description && (
            <p className="text-xs text-[#A7BBA9] leading-relaxed line-clamp-3">
              {contestant.description}
            </p>
          )}

          {/* Action Button */}
          <div className="pt-1">
            {isVotedForThis ? (
              <div className="w-full py-2.5 rounded-xl bg-[#0D1F15] border border-[#E2C285] text-[#E2C285] text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2">
                <svg className="w-4 h-4 text-[#F0C35A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                YOU VOTED FOR THIS CONTESTANT
              </div>
            ) : hasVoted ? (
              <div className="w-full py-2.5 rounded-xl bg-[#112619] text-[#5F7765] text-xs font-semibold tracking-wider uppercase text-center border border-[#1B3826]">
                YOU HAVE ALREADY VOTED TONIGHT
              </div>
            ) : !votingActive ? (
              <div className="w-full py-2.5 rounded-xl bg-[#112619] text-[#7E9483] text-xs font-medium tracking-wider uppercase text-center border border-[#1B3826]">
                VOTING CURRENTLY CLOSED
              </div>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onVoteClick(contestant);
                }}
                className="w-full py-3 rounded-2xl bg-[#F0C35A] hover:bg-[#E0AE3E] active:scale-[0.98] text-[#0D1F15] text-xs font-extrabold tracking-widest uppercase transition-all duration-150 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>VOTE FOR {contestant.numberDisplay}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
