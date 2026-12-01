import React from 'react';
import type { Contestant } from '../types/index.ts';
import { mediaUrl } from '../utils/basePath.ts';

interface VoteConfirmModalProps {
  contestant: Contestant | null;
  outletName: string;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const VoteConfirmModal: React.FC<VoteConfirmModalProps> = ({
  contestant,
  outletName,
  isSubmitting,
  onConfirm,
  onCancel,
}) => {
  if (!contestant) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-vote-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in"
    >
      <div className="kgt-frame w-full max-w-sm bg-[#16301F] rounded-[28px] p-5 shadow-2xl flex flex-col items-center text-center">
        {/* Event logo */}
        <div className="h-16 mb-2 flex items-center justify-center">
          <img
            src={mediaUrl("/assets/kgt/wonderland-logo.webp")}
            alt="Black Owl Christmas Wonderland"
            className="h-16 w-auto object-contain drop-shadow"
          />
        </div>

        <h3 id="confirm-vote-title" className="font-['Fredoka'] text-lg font-bold text-[#F6F8F3] tracking-wider uppercase mb-1">
          CONFIRM YOUR VOTE?
        </h3>
        <p className="text-xs text-[#A7BBA9] mb-4">
          Kids Got Talent &amp; Dog Show at {outletName}
        </p>

        {/* Contestant Highlight Card */}
        <div className="w-full bg-[#0D1F15] rounded-2xl border border-[#2D5A3E]/60 p-3 mb-4 flex items-center gap-3.5 text-left">
          <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#10241A] flex-shrink-0">
            <img
              src={mediaUrl(contestant.imageUrl)}
              alt={contestant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-['Fredoka'] font-bold text-[#E2C285]">
              {contestant.numberDisplay}
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[11px] font-bold text-[#E2C285] tracking-wider uppercase block">
              Contestant {contestant.numberDisplay}
            </span>
            <h4 className="font-semibold text-sm text-[#F6F8F3] truncate mt-0.5">
              {contestant.name}
            </h4>
            <p className="text-xs text-[#F0C35A] truncate font-medium mt-0.5">
              {contestant.instagram || (contestant.costume?.startsWith('@') ? contestant.costume : `@${contestant.costume}`)}
            </p>
          </div>
        </div>

        <p className="text-[11px] text-[#A7BBA9] mb-5 leading-relaxed px-2">
          Guests receive <span className="text-[#F0C35A] font-semibold">one vote per outlet</span>. Once cast, this choice cannot be modified.
        </p>

        {/* Buttons */}
        <div className="w-full flex flex-col gap-2.5">
          <button
            onClick={onConfirm}
            disabled={isSubmitting}
            className="w-full py-3 rounded-2xl bg-[#F0C35A] hover:bg-[#E0AE3E] text-[#0D1F15] font-extrabold text-xs tracking-widest uppercase transition-all duration-150 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span>RECORDING VOTE...</span>
              </>
            ) : (
              <span>CAST VOTE NOW</span>
            )}
          </button>

          <button
            onClick={onCancel}
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-2xl bg-transparent hover:bg-[#112619] text-[#A7BBA9] hover:text-[#F6F8F3] text-xs font-semibold tracking-wider transition-colors cursor-pointer"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};
