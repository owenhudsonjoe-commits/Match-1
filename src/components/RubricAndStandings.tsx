import React from 'react';
import {
  COMPETITOR_USER,
  GRAND_FINAL_OPPONENT,
  GRAND_FINAL_R1_OPPONENT_SCORE,
  GRAND_FINAL_R1_USER_SCORE,
  GRAND_FINAL_R2_OPPONENT_SCORE,
  GRAND_FINAL_R2_USER_SCORE,
  GRAND_FINAL_R3_OPPONENT_SCORE,
  GRAND_FINAL_R3_USER_SCORE,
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
  MATCH_STANDINGS,
  RUBRIC_BANDS,
} from '../data/competitionData';
import { EvaluationStage } from './ScoreResultPanel';

interface RubricPanelProps {
  onBackToMatch: () => void;
}

export const RubricPanel: React.FC<RubricPanelProps> = ({ onBackToMatch }) => {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-6">
      <div className="rounded-2xl border border-[#DADCE0] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F1F3F4] pb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#202124] tracking-tight">
              Official Competition Scoring Rubric
            </h2>
            <p className="mt-1 text-sm text-[#5F6368]">
              How Google Article Competition judges grade wording, impressive keywords, and structure.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToMatch}
            className="rounded-md bg-[#1A73E8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
          >
            Back to Grand Final
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {RUBRIC_BANDS.map((tier) => (
            <div
              key={tier.band}
              className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="font-display text-base font-semibold text-[#202124]">
                  {tier.rating}
                </div>
                <p className="mt-1 text-sm text-[#5F6368] max-w-2xl">{tier.description}</p>
              </div>
              <div className="font-mono text-lg font-bold text-[#1A73E8] tabular-nums shrink-0">
                {tier.band}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface StandingsPanelProps {
  grandFinalStages: Record<1 | 2 | 3, EvaluationStage>;
  grandFinalTitles: Record<1 | 2 | 3, string>;
  onBackToMatch: () => void;
}

const GRAND_FINAL_USER_SCORES: Record<1 | 2 | 3, number> = {
  1: GRAND_FINAL_R1_USER_SCORE,
  2: GRAND_FINAL_R2_USER_SCORE,
  3: GRAND_FINAL_R3_USER_SCORE,
};

const GRAND_FINAL_OPPONENT_SCORES: Record<1 | 2 | 3, number> = {
  1: GRAND_FINAL_R1_OPPONENT_SCORE,
  2: GRAND_FINAL_R2_OPPONENT_SCORE,
  3: GRAND_FINAL_R3_OPPONENT_SCORE,
};

export const StandingsPanel: React.FC<StandingsPanelProps> = ({
  grandFinalStages,
  grandFinalTitles,
  onBackToMatch,
}) => {
  return (
    <section className="mx-auto w-full max-w-4xl">
      <div className="rounded-2xl border border-[#DADCE0] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F1F3F4] pb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#202124] tracking-tight">
              Competition Standings — Matches 1 to 8 &amp; Grand Final (3 Rounds)
            </h2>
            <p className="mt-1 text-sm text-[#5F6368]">
              M1 ({MATCH_1_USER_SCORE}% vs {MATCH_1_OPPONENT} {MATCH_1_OPPONENT_SCORE}%), M2 (
              {MATCH_2_USER_SCORE}% vs {MATCH_2_OPPONENT} {MATCH_2_OPPONENT_SCORE}%), M3 (
              {MATCH_3_USER_SCORE}% vs {MATCH_3_OPPONENT} {MATCH_3_OPPONENT_SCORE}%), M4 (
              {MATCH_4_USER_SCORE}% vs {MATCH_4_OPPONENT} {MATCH_4_OPPONENT_SCORE}%), M5 (
              {MATCH_5_USER_SCORE}% vs {MATCH_5_OPPONENT} {MATCH_5_OPPONENT_SCORE}%), M6 QF (
              {MATCH_6_USER_SCORE}% vs {MATCH_6_OPPONENT} {MATCH_6_OPPONENT_SCORE}%), M7 SF (
              {MATCH_7_USER_SCORE}% vs {MATCH_7_OPPONENT} {MATCH_7_OPPONENT_SCORE}%), Round of Favour
              ({MATCH_8_USER_SCORE}% vs {MATCH_8_OPPONENT_1} {MATCH_8_OPPONENT_1_SCORE}% &amp;{' '}
              {MATCH_8_OPPONENT_2} {MATCH_8_OPPONENT_2_SCORE}%), and Grand Final (3 Rounds:{' '}
              {COMPETITOR_USER} vs {GRAND_FINAL_OPPONENT}).
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToMatch}
            className="rounded-md bg-[#1A73E8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
          >
            Back to Grand Final
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DADCE0] text-xs font-medium text-[#5F6368]">
                <th className="py-3 pr-4">Rank</th>
                <th className="py-3 pr-4">Competitor</th>
                <th className="py-3 pr-4">Match</th>
                <th className="py-3 pr-4">Article Title</th>
                <th className="py-3 pr-4 text-right">Score</th>
                <th className="py-3 pl-4">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F3F4] text-sm">
              {MATCH_STANDINGS.map((row) => {
                const isPreviousUserWin =
                  Boolean(row.isMatch1User) ||
                  Boolean(row.isMatch2User) ||
                  Boolean(row.isMatch3User) ||
                  Boolean(row.isMatch4User) ||
                  Boolean(row.isMatch5User) ||
                  Boolean(row.isMatch6User) ||
                  Boolean(row.isMatch7User) ||
                  Boolean(row.isMatch8User);
                const isGrandFinalUser = Boolean(row.isGrandFinalUser) && Boolean(row.grandFinalRound);
                const isGrandFinalOpponent =
                  Boolean(row.isGrandFinalOpponent) && Boolean(row.grandFinalRound);

                let resolvedTitle = row.articleTitle;
                let resolvedScore = row.score;
                let resolvedStatus = row.status;
                let highlightWinner = isPreviousUserWin;
                let highlightDraw = false;
                let highlightOpponentWin = false;

                if (isGrandFinalUser && row.grandFinalRound) {
                  const roundNum = row.grandFinalRound;
                  const stage = grandFinalStages[roundNum];
                  const customTitle = grandFinalTitles[roundNum]?.trim();
                  const userScore = GRAND_FINAL_USER_SCORES[roundNum];

                  resolvedTitle =
                    customTitle ||
                    (stage !== 'idle'
                      ? `Submitted Grand Final Round ${roundNum} Entry`
                      : `Awaiting Round ${roundNum} Submission`);

                  if (stage === 'idle') {
                    resolvedScore = 'Pending';
                    resolvedStatus =
                      roundNum === 1 || grandFinalStages[(roundNum - 1) as 1 | 2] === 'completed'
                        ? `Ready · Round ${roundNum}`
                        : `Locked · After Round ${roundNum - 1}`;
                  } else if (stage === 'evaluating_user') {
                    resolvedScore = 'Evaluating...';
                    resolvedStatus = 'Review in Progress';
                  } else if (
                    stage === 'evaluating_opponent' ||
                    stage === 'evaluating_second_opponent'
                  ) {
                    resolvedScore = `${userScore}%`;
                    resolvedStatus = 'Evaluated';
                  } else {
                    resolvedScore = `${userScore}%`;
                    resolvedStatus = row.status;
                    if (roundNum === 2) highlightWinner = true;
                    if (roundNum === 3) highlightDraw = true;
                  }
                } else if (isGrandFinalOpponent && row.grandFinalRound) {
                  const roundNum = row.grandFinalRound;
                  const stage = grandFinalStages[roundNum];
                  const oppScore = GRAND_FINAL_OPPONENT_SCORES[roundNum];

                  if (stage === 'idle') {
                    resolvedScore = 'Pending';
                    resolvedStatus = `Awaiting Round ${roundNum}`;
                  } else if (stage === 'evaluating_user' || stage === 'evaluating_opponent') {
                    resolvedScore = 'Evaluating...';
                    resolvedStatus = 'Review in Progress';
                  } else {
                    resolvedScore = `${oppScore}%`;
                    resolvedStatus = row.status;
                    if (roundNum === 1) highlightOpponentWin = true;
                    if (roundNum === 3) highlightDraw = true;
                  }
                }

                const statusClass = highlightWinner
                  ? 'text-[#137333]'
                  : highlightDraw
                    ? 'text-[#1A73E8]'
                    : highlightOpponentWin
                      ? 'text-[#B06000]'
                      : 'text-[#5F6368]';

                return (
                  <tr
                    key={`${row.match}-${row.competitor}`}
                    className={
                      isPreviousUserWin || isGrandFinalUser ? 'bg-[#F8FBFF]' : 'bg-white'
                    }
                  >
                    <td className="py-3.5 pr-4 font-mono text-[#5F6368] tabular-nums">
                      #{row.rank}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-[#202124] whitespace-nowrap">
                      {row.competitor}
                    </td>
                    <td className="py-3.5 pr-4 text-[#5F6368] whitespace-nowrap">{row.match}</td>
                    <td className="py-3.5 pr-4 text-[#3C4043] max-w-xs truncate">
                      {resolvedTitle}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono font-semibold text-[#202124] tabular-nums whitespace-nowrap">
                      {resolvedScore}
                    </td>
                    <td className={`py-3.5 pl-4 text-xs font-medium whitespace-nowrap ${statusClass}`}>
                      {resolvedStatus}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

