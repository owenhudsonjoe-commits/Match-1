import React, { useState } from 'react';
import { ClipboardPaste, FileText, RotateCcw, Search, Send } from 'lucide-react';
import { analyzeArticleText, MatchConfig } from '../data/competitionData';

interface ArticleEditorProps {
  match: MatchConfig;
  title: string;
  body: string;
  onChangeTitle: (value: string) => void;
  onChangeBody: (value: string) => void;
  onSubmit: () => void;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  submitDisabled?: boolean;
  submitDisabledLabel?: string;
}

export const ArticleEditor: React.FC<ArticleEditorProps> = ({
  match,
  title,
  body,
  onChangeTitle,
  onChangeBody,
  onSubmit,
  textareaRef,
  submitDisabled = false,
  submitDisabledLabel,
}) => {
  const [notice, setNotice] = useState<string | null>(null);
  const stats = analyzeArticleText(body);

  const handlePasteFromClipboard = async () => {
    setNotice(null);
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const clipText = await navigator.clipboard.readText();
        if (clipText.trim()) {
          onChangeBody(clipText);
          setNotice('Pasted article text from your clipboard.');
          textareaRef.current?.focus();
          return;
        }
        setNotice('Your clipboard is empty. Copy an article first or type directly below.');
      } else {
        setNotice('Press Ctrl+V (or Cmd+V) directly inside the paste box below.');
        textareaRef.current?.focus();
      }
    } catch {
      setNotice('Clipboard permission was blocked. Use Ctrl+V or Cmd+V inside the paste box below.');
      textareaRef.current?.focus();
    }
  };

  const handleLoadSample = () => {
    setNotice(null);
    if (!title.trim()) {
      onChangeTitle(match.sampleTitle);
    }
    onChangeBody(match.sampleBody);
    textareaRef.current?.focus();
  };

  const handleClear = () => {
    setNotice(null);
    onChangeTitle('');
    onChangeBody('');
    textareaRef.current?.focus();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitDisabled) {
      setNotice(
        `Please wait for ${match.opponent} to finish writing before submitting your article.`
      );
      return;
    }
    if (!body.trim()) {
      setNotice('Please write or paste your article before submitting.');
      textareaRef.current?.focus();
      return;
    }
    setNotice(null);
    onSubmit();
  };

  return (
    <section aria-labelledby="paste-section-heading" className="mx-auto w-full max-w-4xl">
      <form
        onSubmit={handleFormSubmit}
        className="rounded-3xl border border-[#D2DCE8] bg-white shadow-[0_6px_24px_rgba(32,33,36,0.07)] transition-shadow focus-within:shadow-[0_8px_28px_rgba(26,115,232,0.11)] focus-within:border-[#AECBFA]"
      >
        {/* Google Search-Bar Style Semifinal Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8EAED] bg-[#FAFBFD] rounded-t-3xl px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <Search className="h-5 w-5 shrink-0 text-[#1A73E8]" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="paste-section-heading"
                className="font-display text-base font-semibold text-[#202124] truncate"
              >
                {match.secondOpponent
                  ? `${match.label} Triple Threat Workspace`
                  : `${match.label} Editorial Workspace`}
              </h2>
              <p className="text-xs text-[#5F6368] truncate">
                Writer: <span className="font-medium text-[#202124]">{match.user}</span>
                <span aria-hidden="true"> · </span>
                {match.secondOpponent ? 'Opponents: ' : 'Opponent: '}
                <span className="font-medium text-[#202124]">
                  {match.opponent}
                  {match.secondOpponent ? ` & ${match.secondOpponent.name}` : ''}
                </span>
                <span aria-hidden="true"> · </span>
                <span>Single submission</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePasteFromClipboard}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-3 py-1.5 text-xs font-medium text-[#3C4043] hover:bg-[#F1F3F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
            >
              <ClipboardPaste className="h-3.5 w-3.5 text-[#1A73E8]" aria-hidden="true" />
              Paste from Clipboard
            </button>
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-medium text-[#3C4043] hover:bg-[#F8F9FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
            >
              <FileText className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
              Use Sample Article
            </button>
          </div>
        </div>

        {/* Article Headline Input */}
        <div className="border-b border-[#F1F3F4] px-6 py-3.5">
          <label htmlFor="article-title-input" className="sr-only">
            Article Title
          </label>
          <input
            id="article-title-input"
            type="text"
            value={title}
            onChange={(e) => onChangeTitle(e.target.value)}
            placeholder="Enter your article headline (optional)..."
            className="w-full bg-transparent font-display text-lg sm:text-xl font-semibold text-[#202124] placeholder:text-[#80868B] focus:outline-none"
          />
        </div>

        {/* Main Paste & Write Textarea */}
        <div className="px-6 py-4">
          <label htmlFor="article-paste-area" className="sr-only">
            Write or paste your article here
          </label>
          <textarea
            ref={textareaRef}
            id="article-paste-area"
            rows={11}
            value={body}
            onChange={(e) => {
              onChangeBody(e.target.value);
              if (notice) setNotice(null);
            }}
            placeholder={`${match.user} — write or paste your ${match.label} competition article vs ${match.opponent}${
              match.secondOpponent ? ` & ${match.secondOpponent.name}` : ''
            } here (Ctrl+V / Cmd+V)...`}
            className="w-full resize-y bg-transparent text-[15px] leading-[1.7] text-[#202124] placeholder:text-[#80868B] focus:outline-none min-h-[260px]"
          />
        </div>

        {/* Inline Validation / Clipboard Feedback */}
        {notice && (
          <div
            role="status"
            className="mx-6 mb-3 rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#3C4043]"
          >
            {notice}
          </div>
        )}

        {/* Google-Style Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F1F3F4] bg-[#F8F9FA] rounded-b-3xl px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5F6368] font-mono tabular-nums">
            <span>{stats.words} words</span>
            <span aria-hidden="true">·</span>
            <span>{stats.characters} characters</span>
            <span aria-hidden="true">·</span>
            <span>{stats.paragraphs} paragraphs</span>
            <span aria-hidden="true">·</span>
            <span>{stats.readingMinutes} min read</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {body.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DADCE0] bg-white px-4 py-2 text-sm font-medium text-[#3C4043] hover:bg-[#F1F3F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
              >
                <RotateCcw className="h-4 w-4 text-[#5F6368]" aria-hidden="true" />
                Clear
              </button>
            )}
            <button
              type="submit"
              disabled={submitDisabled}
              className={`inline-flex items-center gap-2 rounded-md px-6 py-2 text-sm font-medium text-white shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] focus-visible:ring-offset-2 ${
                submitDisabled
                  ? 'bg-[#80868B] cursor-not-allowed'
                  : 'bg-[#1A73E8] hover:bg-[#1557B0] cursor-pointer'
              }`}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitDisabled && submitDisabledLabel ? submitDisabledLabel : 'Submit Article'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};
