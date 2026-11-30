import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, PenLine, Trophy } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArticleEditor } from './components/ArticleEditor';
import { FireworksCelebration } from './components/FireworksCelebration';
import { GoogleWordmark } from './components/GoogleWordmark';
import { RubricPanel, StandingsPanel } from './components/RubricAndStandings';
import { EvaluationStage, ScoreResultPanel } from './components/ScoreResultPanel';
import { ActiveTab, TopBar } from './components/TopBar';
import {
  COMPETITOR_USER,
  GRAND_FINAL_CONFIG,
  GRAND_FINAL_OPPONENT,
  GRAND_FINAL_OPPONENT_SCORE,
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

const OPPONENT_WRITING_SECONDS = 180; // 3 minutes while Sara Sharma writes her article
const USER_EVAL_DELAY_SECONDS = 120; // 2 minutes after submission before revealing Ayesha Khan's result & celebration
const CELEBRATION_DURATION_SECONDS = 120; // 2 minutes of winning celebration & fireworks

type HistoryMatchId =
  | 'match8'
  | 'match7'
  | 'match6'
  | 'match5'
  | 'match4'
  | 'match3'
  | 'match2'
  | 'match1';

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ActiveTab>('grandfinal');
  const [selectedHistoryMatch, setSelectedHistoryMatch] = useState<HistoryMatchId>('match8');

  const [articleTitle, setArticleTitle] = useState('');
  const [articleBody, setArticleBody] = useState('');

  const [submittedTitle, setSubmittedTitle] = useState('');
  const [submittedBody, setSubmittedBody] = useState('');
  const [submittedAt, setSubmittedAt] = useState('');
  const [submissionTimestampMs, setSubmissionTimestampMs] = useState<number | null>(null);

  const [appOpenedAtMs] = useState<number>(() => Date.now());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const opponentElapsedSeconds = Math.max(0, (nowMs - appOpenedAtMs) / 1000);
  const opponentReady = opponentElapsedSeconds >= OPPONENT_WRITING_SECONDS;
  const opponentRemainingSeconds = Math.max(0, OPPONENT_WRITING_SECONDS - opponentElapsedSeconds);
  const opponentProgressPct = Math.min(
    100,
    Math.max(0, (opponentElapsedSeconds / OPPONENT_WRITING_SECONDS) * 100)
  );

  const hasSubmittedFinal = submissionTimestampMs !== null;
  const postSubmitElapsedSeconds =
    submissionTimestampMs !== null ? Math.max(0, (nowMs - submissionTimestampMs) / 1000) : 0;

  const userResultStage: EvaluationStage = !hasSubmittedFinal
    ? 'idle'
    : postSubmitElapsedSeconds < USER_EVAL_DELAY_SECONDS
      ? 'evaluating_user'
      : 'completed';

  const userEvalRemainingSeconds =
    userResultStage === 'evaluating_user'
      ? Math.max(0, USER_EVAL_DELAY_SECONDS - postSubmitElapsedSeconds)
      : 0;

  const celebrationElapsedSeconds =
    userResultStage === 'completed'
      ? Math.max(0, postSubmitElapsedSeconds - USER_EVAL_DELAY_SECONDS)
      : 0;
  const celebrationActive =
    userResultStage === 'completed' && celebrationElapsedSeconds < CELEBRATION_DURATION_SECONDS;
  const celebrationRemainingSeconds =
    userResultStage === 'completed'
      ? Math.max(0, CELEBRATION_DURATION_SECONDS - celebrationElapsedSeconds)
      : 0;

  useEffect(() => {
    const needsTick =
      !opponentReady ||
      userResultStage === 'evaluating_user' ||
      celebrationActive;

    if (!needsTick) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 250);

    return () => window.clearInterval(intervalId);
  }, [opponentReady, userResultStage, celebrationActive]);

  const handleFocusEditor = () => {
    if (hasSubmittedFinal) return;
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
      textareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleSubmitArticle = () => {
    if (!opponentReady || hasSubmittedFinal) return;
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const ts = Date.now();
    setSubmittedTitle(articleTitle);
    setSubmittedBody(articleBody);
    setSubmittedAt(`Submitted today at ${formattedTime}`);
    setSubmissionTimestampMs(ts);
    setNowMs(ts);

    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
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

  const activeWordmarkMatch = activeTab === 'history' ? historyMatchConfig : GRAND_FINAL_CONFIG;

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,rgba(26,115,232,0.045)_0%,rgba(251,188,5,0.03)_42%,#ffffff_100%)] text-[#202124]">
      <FireworksCelebration
        active={celebrationActive}
        remainingSeconds={celebrationRemainingSeconds}
      />

      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        hasSubmittedActiveRound={hasSubmittedFinal}
        onFocusEditor={handleFocusEditor}
      />

      <main className="relative z-10 flex-1 px-4 sm:px-6 pb-16">
        <div className="mx-auto max-w-6xl">
          <GoogleWordmark activeMatch={activeWordmarkMatch} />

          {activeTab === 'grandfinal' && (
            <>
              {/* Opponent Live Writing Timer (3 minutes) & 97% Result Reveal (stays visible until final result reveals) */}
              {userResultStage !== 'completed' && (
                <section
                  aria-label="Grand Final Opponent Status"
                  className="mx-auto mb-6 w-full max-w-4xl"
                >
                  {!opponentReady ? (
                    <div className="rounded-2xl border border-[#FDE293] bg-[#FEF7E0]/75 p-5 sm:p-6 shadow-[0_1px_6px_rgba(32,33,36,0.06)]">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#B06000]">
                            <PenLine className="h-4 w-4" aria-hidden="true" />
                            <span>Grand Final Live Stage · Opponent Writing</span>
                          </div>
                          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#202124] tracking-tight">
                            {GRAND_FINAL_OPPONENT} is writing her Grand Final article...
                          </h2>
                          <p className="text-sm text-[#3C4043] max-w-xl leading-relaxed">
                            You can draft or paste your article below while waiting. Once the
                            3-minute timer finishes, {GRAND_FINAL_OPPONENT}&rsquo;s official score
                            will appear and your submission button will unlock.
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#FDE293] bg-white px-5 py-4 text-center shrink-0 min-w-[152px]">
                          <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#5F6368]">
                            <Clock className="h-3.5 w-3.5 text-[#B06000]" aria-hidden="true" />
                            <span>Result reveals in</span>
                          </div>
                          <div className="mt-1 font-mono text-3xl font-bold text-[#B06000] tabular-nums">
                            {formatCountdown(opponentRemainingSeconds)}
                          </div>
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="flex items-center justify-between text-xs text-[#5F6368] mb-2">
                          <span>
                            {GRAND_FINAL_OPPONENT} composing &amp; finalizing Grand Final entry
                          </span>
                          <span className="font-mono tabular-nums">
                            {Math.round(opponentProgressPct)}%
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8EAED]">
                          <div
                            className="h-full rounded-full bg-[#FBBC05] transition-[width] duration-300"
                            style={{ width: `${opponentProgressPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      className="rounded-2xl border border-[#AECBFA] bg-[#F8FBFF] p-5 sm:p-6 shadow-[0_1px_6px_rgba(32,33,36,0.06)]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#1A73E8]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Grand Final Opponent Result Revealed</span>
                          </div>
                          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#202124] tracking-tight">
                            {GRAND_FINAL_OPPONENT} scored {GRAND_FINAL_OPPONENT_SCORE}%
                          </h2>
                          <p className="text-sm text-[#3C4043]">
                            Article: &ldquo;{GRAND_FINAL_CONFIG.opponentArticleTitle}&rdquo;.{' '}
                            {userResultStage === 'evaluating_user'
                              ? `${COMPETITOR_USER}\u2019s submission is under 2-minute evaluation below.`
                              : `Now ${COMPETITOR_USER}, submit your Grand Final article below to compete for the 2026 title.`}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#D2E3FC] bg-white px-5 py-3.5 text-center shrink-0 min-w-[140px]">
                          <div className="text-xs font-medium text-[#5F6368]">
                            {GRAND_FINAL_OPPONENT}
                          </div>
                          <div className="mt-0.5 font-mono text-3xl font-bold text-[#1A73E8] tabular-nums">
                            {GRAND_FINAL_OPPONENT_SCORE}%
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#E8EAED]">
                        <div
                          className="h-full rounded-full bg-[#4285F4]"
                          style={{ width: `${GRAND_FINAL_OPPONENT_SCORE}%` }}
                        />
                      </div>
                    </motion.div>
                  )}
                </section>
              )}

              {/* 2-Minute Fireworks Celebration Live Strip (Visible right above result while fireworks run) */}
              {userResultStage === 'completed' && celebrationActive && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto mb-6 w-full max-w-4xl rounded-2xl border border-[#FDE293] bg-[linear-gradient(90deg,#E6F4EA_0%,#FEF7E0_50%,#E8F0FE_100%)] px-5 py-4 shadow-[0_4px_18px_rgba(251,188,5,0.16)] flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#137333] text-white">
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#137333]">
                        2026 Grand Final Fireworks Celebration Active
                      </div>
                      <div className="text-sm font-medium text-[#202124]">
                        Celebrating {COMPETITOR_USER}&rsquo;s historic 2026 Championship victory (99%
                        vs 97%)!
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#FDE293] bg-white px-3.5 py-2 font-mono text-sm font-bold text-[#B06000] tabular-nums">
                    {formatCountdown(celebrationRemainingSeconds)} remaining
                  </div>
                </motion.div>
              )}

              {/* One-submission locked ArticleEditor */}
              <AnimatePresence initial={false}>
                {!hasSubmittedFinal && (
                  <motion.div
                    key="article-editor-wrapper"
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
                      match={GRAND_FINAL_CONFIG}
                      title={articleTitle}
                      body={articleBody}
                      onChangeTitle={setArticleTitle}
                      onChangeBody={setArticleBody}
                      onSubmit={handleSubmitArticle}
                      textareaRef={textareaRef}
                      submitDisabled={!opponentReady}
                      submitDisabledLabel={`Waiting for ${GRAND_FINAL_OPPONENT} (${formatCountdown(
                        opponentRemainingSeconds
                      )})`}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Grand Final 2-Minute Evaluation Timer -> Result & 2026 Champion Celebration */}
              {userResultStage !== 'idle' && (
                <div ref={resultRef} className="scroll-mt-6">
                  <ScoreResultPanel
                    match={GRAND_FINAL_CONFIG}
                    stage={userResultStage}
                    remainingSeconds={userEvalRemainingSeconds}
                    stageDurationSeconds={USER_EVAL_DELAY_SECONDS}
                    title={submittedTitle}
                    body={submittedBody}
                    submittedAt={submittedAt}
                    onViewStandings={() => setActiveTab('standings')}
                    celebrationRemainingSeconds={celebrationRemainingSeconds}
                  />
                </div>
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
                stageDurationSeconds={CELEBRATION_DURATION_SECONDS}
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
              grandFinalOpponentReady={opponentReady}
              grandFinalUserStage={userResultStage}
              grandFinalArticleTitle={submittedTitle || articleTitle}
              onBackToMatch={() => setActiveTab('grandfinal')}
            />
          )}
        </div>
      </main>

      <footer className="relative z-10 border-t border-[#DADCE0] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs text-[#5F6368]">
          <div>
            Google Article Writing Competition · M1 ({MATCH_1_USER_SCORE}% vs{' '}
            {MATCH_1_OPPONENT_SCORE}%) · M2 ({MATCH_2_USER_SCORE}% vs {MATCH_2_OPPONENT_SCORE}%) ·
            M3 ({MATCH_3_USER_SCORE}% vs {MATCH_3_OPPONENT_SCORE}%) · M4 ({MATCH_4_USER_SCORE}% vs{' '}
            {MATCH_4_OPPONENT_SCORE}%) · M5 ({MATCH_5_USER_SCORE}% vs {MATCH_5_OPPONENT_SCORE}%) ·
            M6 QF ({MATCH_6_USER_SCORE}% vs {MATCH_6_OPPONENT_SCORE}%) · M7 SF (
            {MATCH_7_USER_SCORE}% vs {MATCH_7_OPPONENT_SCORE}%) · Round of Favour (
            {MATCH_8_USER_SCORE}% vs {MATCH_8_OPPONENT_1_SCORE}% &amp; {MATCH_8_OPPONENT_2_SCORE}%)
            · 2026 Grand Final: {COMPETITOR_USER} vs {GRAND_FINAL_OPPONENT}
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


