"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

import type { Capability } from "./demoResponses";

type PromptComposerProps = {
  capability: Capability;
  busy: boolean;
  onSubmit: (prompt: string) => void;
};

export function PromptComposer({ capability, busy, onSubmit }: PromptComposerProps) {
  const [value, setValue] = useState("");
  const inputId = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const trimmed = value.trim();

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const submit = () => {
    if (!trimmed || busy) return;
    onSubmit(trimmed);
    setValue("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  const pickExample = (example: string) => {
    if (busy) return;
    setValue(example);
    textareaRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-border bg-surface p-3 sm:p-4">
      <label htmlFor={inputId} className="sr-only">
        Prompt for {capability.label}
      </label>
      <div className="rounded-2xl border border-border bg-background transition-colors focus-within:border-brand/60">
        <textarea
          id={inputId}
          ref={textareaRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={capability.placeholder}
          rows={2}
          maxLength={400}
          disabled={busy}
          className="block max-h-40 w-full resize-none bg-transparent px-4 pt-3.5 pb-1 text-sm leading-6 text-foreground placeholder:text-muted focus:outline-none disabled:opacity-60"
        />
        <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Enter to send · Shift+Enter for a new line
          </span>
          <button
            type="submit"
            disabled={!trimmed || busy}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-brand px-3.5 text-xs font-semibold text-brand-foreground transition-[filter,opacity] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? "Preparing…" : "Send"}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-3.5 w-3.5"
            >
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Try
        </span>
        {capability.examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => pickExample(example)}
            disabled={busy}
            className="cursor-pointer rounded-full border border-border px-2.5 py-1 text-xs text-muted transition-colors hover:border-brand/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {example}
          </button>
        ))}
      </div>
    </form>
  );
}
