import { useEffect, useRef, useState } from 'react';
import { Lock, Mail } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArticleEditor } from './components/ArticleEditor';
import { GoogleWordmark } from './components/GoogleWordmark';
import { RubricPanel, StandingsPanel } from './components/RubricAndStandings';
import { EvaluationStage, ScoreResultPanel } from './components/ScoreResultPanel';
import { ActiveTab, TopBar } from './components/TopBar';
import {
  COMPETITOR_USER,
  GRAND_FINAL_OPPONENT,
  GRAND_FINAL_R1_OPPONENT_SCORE,
  GRAND_FINAL_R1_USER_SCORE,
  GRAND_FINAL_R2_OPPONENT_SCORE,
  GRAND_FINAL_R2_USER_SCORE,
  GRAND_FINAL_R3_OPPONENT_SCORE,
  GRAND_FINAL_R3_USER_SCORE,
  GRAND_FINAL_ROUNDS,
  MATCH_1_CONFIG,
  MATCH_1_OPPONENT_SCORE,
  MATCH_1_USER_SCORE,
  MATCH_2_CONFIG,
  MATCH_2_OPPONENT_SCORE,
  MATCH_2_USER_SCORE,
  MATCH_3_CONFIG,
  MATCH_3_OPPONENT_SCORE,
  MATCH_3_USER_SCORE,
  MATCH_4_CONFIG,
  MATCH_4_OPPONENT_SCORE,
  MATCH_4_USER_SCORE,
  MATCH_5_CONFIG,
  MATCH_5_OPPONENT_SCORE,
  MATCH_5_USER_SCORE,
  MATCH_6_CONFIG,
  MATCH_6_OPPONENT_SCORE,
  MATCH_6_USER_SCORE,
  MATCH_7_CONFIG,
  MATCH_7_OPPONENT_SCORE,
  MATCH_7_USER_SCORE,
  MATCH_8_OPPONENT_1_SCORE,
  MATCH_8_OPPONENT_2_SCORE,
  MATCH_8_USER_SCORE,
  ROUND_OF_FAVOUR_CONFIG,
} from './data/competitionData';

const USER_EVAL_DELAY_SECONDS = 120; // 2 minutes to show Ayesha Khan's round score
const OPPONENT_EVAL_DELAY_SECONDS = 120; // 2 more minutes to show Sara Sharma's score & round outcome

type RoundNumber = 1 | 2 | 3;
type HistoryMatchId =
  | 'match8'
  | 'match7'
  | 'match6'
  | 'match5'
  | 'match4'
  | 'match3'
  | 'match2'
  | 'match1';

interface RoundSubmissionState {
  title: string;
  body: string;
  submittedAt: string;
  submissionTimestampMs: number | null;
}

interface RoundDraftState {
  title: string;
  body: string;
}

interface ComputedRoundStatus {
  stage: EvaluationStage;
  remainingSeconds: number;
  stageDurationSeconds: number;
}

const INITIAL_SUBMISSION: RoundSubmissionState = {
  title: '',
  body: '',
  submittedAt: '',
  submissionTimestampMs: null,
};

function computeRoundStatus(
  submissionTimestampMs: number | null,
  nowMs: number
): ComputedRoundStatus {
  if (submissionTimestampMs === null) {
    return {
      stage: 'idle',
      remainingSeconds: 0,
      stageDurationSeconds: USER_EVAL_DELAY_SECONDS,
    };
  }

  const elapsedSeconds = Math.max(0, (nowMs - submissionTimestampMs) / 1000);
  const totalWaitSeconds = USER_EVAL_DELAY_SECONDS + OPPONENT_EVAL_DELAY_SECONDS;

  if (elapsedSeconds < USER_EVAL_DELAY_SECONDS) {
    return {
      stage: 'evaluating_user',
      remainingSeconds: USER_EVAL_DELAY_SECONDS - elapsedSeconds,
      stageDurationSeconds: USER_EVAL_DELAY_SECONDS,
    };
  }

  if (elapsedSeconds < totalWaitSeconds) {
    return {
      stage: 'evaluating_opponent',
      remainingSeconds: totalWaitSeconds - elapsedSeconds,
      stageDurationSeconds: OPPONENT_EVAL_DELAY_SECONDS,
    };
  }

  return {
    stage: 'completed',
    remainingSeconds: 0,
    stageDurationSeconds: OPPONENT_EVAL_DELAY_SECONDS,
  };
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ActiveTab>('grandfinal');
  const [activeRound, setActiveRound] = useState<RoundNumber>(1);
  const [selectedHistoryMatch, setSelectedHistoryMatch] = useState<HistoryMatchId>('match8');

  const [roundDrafts, setRoundDrafts] = useState<Record<RoundNumber, RoundDraftState>>({
    1: { title: '', body: '' },
    2: { title: '', body: '' },
    3: { title: '', body: '' },
  });

  const [roundSubmissions, setRoundSubmissions] = useState<
    Record<RoundNumber, RoundSubmissionState>
  >({
    1: { ...INITIAL_SUBMISSION },
    2: { ...INITIAL_SUBMISSION },
    3: { ...INITIAL_SUBMISSION },
  });

  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const r1Status = computeRoundStatus(roundSubmissions[1].submissionTimestampMs, nowMs);
  const r2Status = computeRoundStatus(roundSubmissions[2].submissionTimestampMs, nowMs);
  const r3Status = computeRoundStatus(roundSubmissions[3].submissionTimestampMs, nowMs);

  const roundStatusMap: Record<RoundNumber, ComputedRoundStatus> = {
    1: r1Status,
    2: r2Status,
    3: r3Status,
  };

  const grandFinalStages: Record<RoundNumber, EvaluationStage> = {
    1: r1Status.stage,
    2: r2Status.stage,
    3: r3Status.stage,
  };

  const grandFinalTitles: Record<RoundNumber, string> = {
    1: roundSubmissions[1].title || roundDrafts[1].title,
    2: roundSubmissions[2].title || roundDrafts[2].title,
    3: roundSubmissions[3].title || roundDrafts[3].title,
  };

  const hasAnyActiveEvaluation = ([1, 2, 3] as RoundNumber[]).some(
    (roundNum) =>
      roundSubmissions[roundNum].submissionTimestampMs !== null &&
      roundStatusMap[roundNum].stage !== 'completed'
  );

  useEffect(() => {
    if (!hasAnyActiveEvaluation) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 250);

    return () => window.clearInterval(intervalId);
  }, [hasAnyActiveEvaluation]);

  const activeMatchConfig = GRAND_FINAL_ROUNDS[activeRound - 1];
  const activeRoundStatus = roundStatusMap[activeRound];
  const activeRoundDraft = roundDrafts[activeRound];
  const activeRoundSubmission = roundSubmissions[activeRound];
  const hasSubmittedActiveRound = activeRoundStatus.stage !== 'idle';

  const isRoundUnlocked = (roundNum: RoundNumber): boolean => {
    if (roundNum === 1) return true;
    if (roundNum === 2) return r1Status.stage === 'completed';
    return r2Status.stage === 'completed';
  };

  const handleFocusEditor = () => {
    if (hasSubmittedActiveRound) return;
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
      textareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleSubmitArticle = () => {
    if (hasSubmittedActiveRound) return;
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const ts = Date.now();
    const draft = roundDrafts[activeRound];

    setRoundSubmissions((prev) => ({
      ...prev,
      [activeRound]: {
        title: draft.title,
        body: draft.body,
        submittedAt: `Submitted today at ${formattedTime}`,
        submissionTimestampMs: ts,
      },
    }));
    setNowMs(ts);

    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSelectRound = (roundNum: RoundNumber) => {
    if (!isRoundUnlocked(roundNum)) return;
    setActiveRound(roundNum);
  };

  const historyMatchConfig =
    selectedHistoryMatch === 'match1'
      ? MATCH_1_CONFIG
      : selectedHistoryMatch === 'match2'
        ? MATCH_2_CONFIG
        : selectedHistoryMatch === 'match3'
          ? MATCH_3_CONFIG
          : selectedHistoryMatch === 'match4'
            ? MATCH_4_CONFIG
            : selectedHistoryMatch === 'match5'
              ? MATCH_5_CONFIG
              : selectedHistoryMatch === 'match6'
                ? MATCH_6_CONFIG
                : selectedHistoryMatch === 'match7'
                  ? MATCH_7_CONFIG
                  : ROUND_OF_FAVOUR_CONFIG;

  const activeWordmarkMatch = activeTab === 'history' ? historyMatchConfig : activeMatchConfig;

  const completedRoundsCount = ([1, 2, 3] as RoundNumber[]).filter(
    (r) => roundStatusMap[r].stage === 'completed'
  ).length;

  const seriesSummaryText =
    r3Status.stage === 'completed'
      ? 'Series Tied 1–1 (1 Draw) · Match Draw'
      : r2Status.stage === 'completed'
        ? 'Series Tied 1–1 · Round 3 Decider Next'
        : r1Status.stage === 'completed'
          ? `${GRAND_FINAL_OPPONENT} leads 1–0 · Round 2 Next`
          : '3-Round Championship Series';

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,rgba(26,115,232,0.045)_0%,rgba(251,188,5,0.03)_42%,#ffffff_100%)] text-[#202124]">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        hasSubmittedActiveRound={hasSubmittedActiveRound}
        onFocusEditor={handleFocusEditor}
      />

      <main className="flex-1 px-4 sm:px-6 pb-16">
        <div className="mx-auto max-w-6xl">
          <GoogleWordmark activeMatch={activeWordmarkMatch} />

          {activeTab === 'grandfinal' && (
            <>
              {/* Grand Final 3-Round Series Stepper */}
              <section
                aria-label="Grand Final 3-Round Series Progress"
                className="mx-auto mb-6 w-full max-w-4xl rounded-2xl border border-[#DADCE0] bg-white p-4 sm:p-5 shadow-[0_1px_4px_rgba(32,33,36,0.06)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="text-xs font-semibold text-[#1A73E8]">
                      Grand Final · 3-Round Championship Series
                    </div>
                    <div className="text-sm font-medium text-[#202124]">
                      {COMPETITOR_USER} vs {GRAND_FINAL_OPPONENT} — {seriesSummaryText}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-[#5F6368] tabular-nums">
                    {completedRoundsCount}/3 Rounds Completed
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {([1, 2, 3] as RoundNumber[]).map((roundNum) => {
                    const unlocked = isRoundUnlocked(roundNum);
                    const status = roundStatusMap[roundNum];
                    const isActive = activeRound === roundNum;
                    const roundCfg = GRAND_FINAL_ROUNDS[roundNum - 1];

                    let statusLabel = 'Ready to Submit';
                    if (!unlocked) {
                      statusLabel = `Unlocks after Round ${roundNum - 1}`;
                    } else if (status.stage === 'evaluating_user') {
                      statusLabel = `Evaluating ${COMPETITOR_USER}...`;
                    } else if (status.stage === 'evaluating_opponent') {
                      statusLabel = `${roundCfg.userScore}% · Reviewing ${GRAND_FINAL_OPPONENT}`;
                    } else if (status.stage === 'completed') {
                      statusLabel =
                        roundNum === 1
                          ? `${roundCfg.userScore}% vs ${roundCfg.opponentScore}% · ${GRAND_FINAL_OPPONENT} Won`
                          : roundNum === 2
                            ? `${roundCfg.userScore}% vs ${roundCfg.opponentScore}% · ${COMPETITOR_USER} Won`
                            : `${roundCfg.userScore}% vs ${roundCfg.opponentScore}% · Match Draw`;
                    }

                    return (
                      <button
                        key={roundNum}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => handleSelectRound(roundNum)}
                        className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                          isActive
                            ? 'border-[#1A73E8] bg-[#F8FBFF]'
                            : unlocked
                              ? 'border-[#DADCE0] bg-[#F8F9FA] hover:bg-white cursor-pointer'
                              : 'border-[#E8EAED] bg-[#F8F9FA] opacity-65 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-[#202124]">
                            Round {roundNum} of 3
                          </span>
                          {!unlocked && (
                            <Lock className="h-3.5 w-3.5 text-[#5F6368]" aria-hidden="true" />
                          )}
                        </div>
                        <div
                          className={`mt-1 text-xs font-medium tabular-nums ${
                            status.stage === 'completed'
                              ? roundNum === 2
                                ? 'text-[#137333]'
                                : roundNum === 3
                                  ? 'text-[#1A73E8]'
                                  : 'text-[#B06000]'
                              : 'text-[#5F6368]'
                          }`}
                        >
                          {statusLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <AnimatePresence initial={false} mode="wait">
                {!hasSubmittedActiveRound && (
                  <motion.div
                    key={`article-editor-round-${activeRound}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, height: 0, overflow: 'hidden' }
                    }
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ArticleEditor
                      match={activeMatchConfig}
                      title={activeRoundDraft.title}
                      body={activeRoundDraft.body}
                      onChangeTitle={(val) =>
                        setRoundDrafts((prev) => ({
                          ...prev,
                          [activeRound]: { ...prev[activeRound], title: val },
                        }))
                      }
                      onChangeBody={(val) =>
                        setRoundDrafts((prev) => ({
                          ...prev,
                          [activeRound]: { ...prev[activeRound], body: val },
                        }))
                      }
                      onSubmit={handleSubmitArticle}
                      textareaRef={textareaRef}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {activeRoundStatus.stage !== 'idle' && (
                <div ref={resultRef} className="scroll-mt-6">
                  <ScoreResultPanel
                    key={`result-round-${activeRound}`}
                    match={activeMatchConfig}
                    stage={activeRoundStatus.stage}
                    remainingSeconds={activeRoundStatus.remainingSeconds}
                    stageDurationSeconds={activeRoundStatus.stageDurationSeconds}
                    title={activeRoundSubmission.title}
                    body={activeRoundSubmission.body}
                    submittedAt={activeRoundSubmission.submittedAt}
                    onViewStandings={() => setActiveTab('standings')}
                    nextRoundLabel={
                      activeRound === 1
                        ? 'Proceed to Round 2'
                        : activeRound === 2
                          ? 'Proceed to Round 3'
                          : undefined
                    }
                    onProceedNextRound={
                      activeRound === 1
                        ? () => setActiveRound(2)
                        : activeRound === 2
                          ? () => setActiveRound(3)
                          : undefined
                    }
                  />
                </div>
              )}

              {/* Post-Last-Round Official Notice Below the Match */}
              {r3Status.stage === 'completed' && (
                <motion.section
                  aria-label="Official Post-Match Update Notice"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto mt-6 w-full max-w-4xl rounded-2xl border border-[#AECBFA] bg-[#F8FBFF] p-6 shadow-[0_1px_4px_rgba(32,33,36,0.06)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1A73E8] text-white">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#1A73E8]">
                          Grand Final Official Notice · After Final Round
                        </div>
                        <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-[#202124]">
                          Match Draw — Updates will be given through mail.
                        </h3>
                        <p className="mt-1 text-sm text-[#3C4043] leading-relaxed">
                          Round 1 ({COMPETITOR_USER} {GRAND_FINAL_R1_USER_SCORE}% vs{' '}
                          {GRAND_FINAL_OPPONENT} {GRAND_FINAL_R1_OPPONENT_SCORE}%), Round 2 (
                          {COMPETITOR_USER} {GRAND_FINAL_R2_USER_SCORE}% vs {GRAND_FINAL_OPPONENT}{' '}
                          {GRAND_FINAL_R2_OPPONENT_SCORE}%), and Round 3 ({COMPETITOR_USER}{' '}
                          {GRAND_FINAL_R3_USER_SCORE}% vs {GRAND_FINAL_OPPONENT}{' '}
                          {GRAND_FINAL_R3_OPPONENT_SCORE}%) ended in a 1–1–1 tie. Further
                          competition updates will be sent via official email.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.section>
              )}
            </>
          )}

          {activeTab === 'history' && (
            <div className="mx-auto w-full max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E8EAED] p-1">
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match8')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match8'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Round of Favour ({MATCH_8_USER_SCORE}% vs {MATCH_8_OPPONENT_1_SCORE}% &amp;{' '}
                    {MATCH_8_OPPONENT_2_SCORE}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match7')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match7'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Match 7 ({MATCH_7_USER_SCORE}% vs {MATCH_7_OPPONENT_SCORE}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match6')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match6'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Match 6 ({MATCH_6_USER_SCORE}% vs {MATCH_6_OPPONENT_SCORE}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match5')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match5'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Match 5 ({MATCH_5_USER_SCORE}% vs {MATCH_5_OPPONENT_SCORE}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match4')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match4'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Match 4 ({MATCH_4_USER_SCORE}% vs {MATCH_4_OPPONENT_SCORE}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match3')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match3'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Match 3 ({MATCH_3_USER_SCORE}% vs {MATCH_3_OPPONENT_SCORE}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match2')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match2'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Match 2 ({MATCH_2_USER_SCORE}% vs {MATCH_2_OPPONENT_SCORE}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryMatch('match1')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHistoryMatch === 'match1'
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    Match 1 ({MATCH_1_USER_SCORE}% vs {MATCH_1_OPPONENT_SCORE}%)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('grandfinal')}
                  className="rounded-md bg-[#1A73E8] px-4 py-2 text-xs font-medium text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Back to Grand Final
                </button>
              </div>

              <ScoreResultPanel
                key={historyMatchConfig.id}
                match={historyMatchConfig}
                stage="completed"
                remainingSeconds={0}
                stageDurationSeconds={USER_EVAL_DELAY_SECONDS}
                title={historyMatchConfig.sampleTitle}
                body={historyMatchConfig.sampleBody}
                submittedAt={`Completed in ${historyMatchConfig.label}`}
                onViewStandings={() => setActiveTab('standings')}
              />
            </div>
          )}

          {activeTab === 'rubric' && (
            <RubricPanel onBackToMatch={() => setActiveTab('grandfinal')} />
          )}

          {activeTab === 'standings' && (
            <StandingsPanel
              grandFinalStages={grandFinalStages}
              grandFinalTitles={grandFinalTitles}
              onBackToMatch={() => setActiveTab('grandfinal')}
            />
          )}
        </div>
      </main>

      <footer className="border-t border-[#DADCE0] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs text-[#5F6368]">
          <div>
            Google Article Writing Competition · M1 ({MATCH_1_USER_SCORE}% vs{' '}
            {MATCH_1_OPPONENT_SCORE}%) · M2 ({MATCH_2_USER_SCORE}% vs {MATCH_2_OPPONENT_SCORE}%) ·
            M3 ({MATCH_3_USER_SCORE}% vs {MATCH_3_OPPONENT_SCORE}%) · M4 ({MATCH_4_USER_SCORE}% vs{' '}
            {MATCH_4_OPPONENT_SCORE}%) · M5 ({MATCH_5_USER_SCORE}% vs {MATCH_5_OPPONENT_SCORE}%) ·
            M6 QF ({MATCH_6_USER_SCORE}% vs {MATCH_6_OPPONENT_SCORE}%) · M7 SF (
            {MATCH_7_USER_SCORE}% vs {MATCH_7_OPPONENT_SCORE}%) · Round of Favour (
            {MATCH_8_USER_SCORE}% vs {MATCH_8_OPPONENT_1_SCORE}% &amp; {MATCH_8_OPPONENT_2_SCORE}%)
            · Grand Final: {COMPETITOR_USER} vs {GRAND_FINAL_OPPONENT} (3 Rounds)
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('grandfinal')}
              className="hover:text-[#202124] cursor-pointer"
            >
              Grand Final
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className="hover:text-[#202124] cursor-pointer"
            >
              Last Matches
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('rubric')}
              className="hover:text-[#202124] cursor-pointer"
            >
              Scoring Rubric
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('standings')}
              className="hover:text-[#202124] cursor-pointer"
            >
              Match Standings
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

