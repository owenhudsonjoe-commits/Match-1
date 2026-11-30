import React from 'react';
import {
  COMPETITOR_USER,
  MATCH_1_OPPONENT,
  MATCH_1_OPPONENT_SCORE,
  MATCH_1_USER_SCORE,
  MATCH_2_OPPONENT,
  MATCH_2_OPPONENT_SCORE,
  MATCH_2_USER_SCORE,
  MATCH_3_OPPONENT,
  MATCH_3_OPPONENT_SCORE,
  MATCH_3_USER_SCORE,
  MATCH_4_OPPONENT,
  MATCH_4_OPPONENT_SCORE,
  MATCH_4_USER_SCORE,
  MATCH_5_OPPONENT,
  MATCH_5_OPPONENT_SCORE,
  MATCH_5_USER_SCORE,
  MATCH_6_OPPONENT,
  MATCH_6_OPPONENT_SCORE,
  MATCH_6_USER_SCORE,
  MATCH_7_OPPONENT,
  MATCH_7_OPPONENT_SCORE,
  MATCH_7_USER_SCORE,
  MATCH_8_OPPONENT_1,
  MATCH_8_OPPONENT_1_SCORE,
  MATCH_8_OPPONENT_2,
  MATCH_8_OPPONENT_2_SCORE,
  MATCH_8_USER_SCORE,
  MatchConfig,
} from '../data/competitionData';

interface GoogleWordmarkProps {
  activeMatch: MatchConfig;
}

export const GoogleWordmark: React.FC<GoogleWordmarkProps> = ({ activeMatch }) => {
  const previousMatches = [
    {
      label: 'Match 1 · R16',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_1_USER_SCORE}%`,
      opponentSummary: `${MATCH_1_OPPONENT} ${MATCH_1_OPPONENT_SCORE}%`,
    },
    {
      label: 'Match 2 · R16',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_2_USER_SCORE}%`,
      opponentSummary: `${MATCH_2_OPPONENT} ${MATCH_2_OPPONENT_SCORE}%`,
    },
    {
      label: 'Match 3 · R16',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_3_USER_SCORE}%`,
      opponentSummary: `${MATCH_3_OPPONENT} ${MATCH_3_OPPONENT_SCORE}%`,
    },
    {
      label: 'Match 4 · R16',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_4_USER_SCORE}%`,
      opponentSummary: `${MATCH_4_OPPONENT} ${MATCH_4_OPPONENT_SCORE}%`,
    },
    {
      label: 'Match 5 · R16',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_5_USER_SCORE}%`,
      opponentSummary: `${MATCH_5_OPPONENT} ${MATCH_5_OPPONENT_SCORE}%`,
    },
    {
      label: 'Match 6 · QF',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_6_USER_SCORE}%`,
      opponentSummary: `${MATCH_6_OPPONENT} ${MATCH_6_OPPONENT_SCORE}%`,
    },
    {
      label: 'Match 7 · SF',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_7_USER_SCORE}%`,
      opponentSummary: `${MATCH_7_OPPONENT} ${MATCH_7_OPPONENT_SCORE}%`,
    },
    {
      label: 'Round of Favour · 3-Way',
      summary: `${COMPETITOR_USER.split(' ')[0]} ${MATCH_8_USER_SCORE}%`,
      opponentSummary: `${MATCH_8_OPPONENT_1} ${MATCH_8_OPPONENT_1_SCORE}% · ${MATCH_8_OPPONENT_2} ${MATCH_8_OPPONENT_2_SCORE}%`,
    },
  ];

  const isGrandFinalActive = activeMatch.id.startsWith('grandfinal_');

  return (
    <section className="pt-8 pb-6 text-center">
      {/* Unboxed Stage Kicker */}
      <div className="mb-2.5 flex items-center justify-center gap-2 text-xs font-medium text-[#5F6368]">
        <span className="font-semibold text-[#B06000]">
          {isGrandFinalActive ? 'Grand Final Stage' : activeMatch.label}
        </span>
        <span aria-hidden="true">·</span>
        <span>
          {isGrandFinalActive
            ? '3-Round Championship Series'
            : activeMatch.bracketSubtitle}
        </span>
      </div>

      {/* Big Google Title */}
      <h1
        className="font-display text-6xl sm:text-7xl md:text-[5.25rem] font-bold tracking-tight leading-none select-none"
        aria-label="Google"
      >
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </h1>

      <p className="mt-3 font-display text-xl sm:text-2xl font-medium text-[#202124] tracking-tight">
        Article Writing Competition
      </p>

      {/* Elevated Matchup Header Card */}
      <div className="mt-5 mx-auto max-w-3xl rounded-2xl border border-[#DADCE0] bg-white px-5 py-3.5 shadow-[0_1px_4px_rgba(32,33,36,0.06)]">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#5F6368]">
          <span className="font-semibold text-[#1A73E8]">{activeMatch.label}</span>
          <span aria-hidden="true">·</span>
          <span>{activeMatch.bracketSubtitle}</span>
          {isGrandFinalActive && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#137333] font-medium">8–0 Entering Grand Final</span>
            </>
          )}
        </div>

        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-base sm:text-lg">
          <span className="font-display font-bold text-[#202124]">{activeMatch.user}</span>
          <span className="font-mono text-xs font-semibold text-[#B06000]">vs</span>
          <span className="font-display font-semibold text-[#3C4043]">{activeMatch.opponent}</span>
          {activeMatch.secondOpponent && (
            <>
              <span className="font-mono text-xs font-semibold text-[#B06000]">vs</span>
              <span className="font-display font-semibold text-[#3C4043]">
                {activeMatch.secondOpponent.name}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Last Matches Score Ledger (Matches 1–8) */}
      <div className="mt-3.5 mx-auto max-w-5xl rounded-2xl border border-[#E8EAED] bg-[#F8F9FA]/90 px-4 py-3 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#E8EAED] text-xs">
          <span className="font-semibold text-[#202124]">
            Last Matches Score Record (R16, Quarterfinal, Semifinal &amp; Round of Favour)
          </span>
          <span className="font-mono text-[#137333] font-medium tabular-nums">
            Ayesha Khan · 8 Wins · 0 Losses
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-2 text-xs">
          {previousMatches.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2 py-0.5 font-mono tabular-nums"
            >
              <span className="text-[#5F6368] shrink-0">{item.label}</span>
              <span className="truncate text-right" title={`${item.summary} vs ${item.opponentSummary}`}>
                <span className="font-semibold text-[#137333]">{item.summary}</span>{' '}
                <span className="text-[#80868B]">vs</span>{' '}
                <span className="text-[#3C4043]">{item.opponentSummary}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
