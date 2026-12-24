"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

import type { DemoBlock, DemoResponse } from "./demoResponses";

type SampleResponseProps = {
  response: DemoResponse;
  streaming: boolean;
  onDone?: () => void;
};

const blockParts = (block: DemoBlock): string[] => {
  switch (block.type) {
    case "heading":
    case "paragraph":
      return [block.text];
    case "code":
      return [block.code];
    case "points":
      return [block.label, ...block.items];
    case "preview":
      return [block.title, block.caption, block.style, block.palette.join("")];
    case "note":
      return [block.label, block.text];
  }
};

const blockLength = (block: DemoBlock) =>
  blockParts(block).reduce((n, part) => n + part.length, 0);

// Split a block's text into visible slices given how many characters have been revealed.
const sliceParts = (parts: string[], budget: number): string[] => {
  let left = Math.max(0, budget);
  return parts.map((part) => {
    if (left <= 0) return "";
    const slice = part.slice(0, left);
    left -= slice.length;
    return slice;
  });
};

const CodePanel = ({
  filename,
  language,
  code,
}: {
  filename: string;
  language: string;
  code: string;
}) => {
  const lines = code.split("\n");
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070B09]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </span>
          <span className="font-mono text-[11px] text-white/55">{filename}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
          {language}
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[12px] leading-5 sm:text-[12.5px]">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="flex">
              <span
                aria-hidden="true"
                className="w-5 shrink-0 select-none text-right text-white/25"
              >
                {i + 1}
              </span>
              <span
                className={
                  line.trimStart().startsWith("//")
                    ? "pl-4 text-white/40"
                    : "pl-4 text-white/85"
                }
              >
                {line || " "}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
};

const ImagePreview = ({
  title,
  caption,
  style,
  palette,
}: {
  title: string;
  caption: string;
  style: string;
  palette: string[];
}) => (
  <figure className="overflow-hidden rounded-2xl border border-border bg-surface">
    <div className="relative aspect-[16/9] overflow-hidden bg-[#03160C]">
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-14 h-48 w-48 rounded-full bg-brand sm:h-56 sm:w-56"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-6 h-20 w-20 rounded-full border-[6px] border-brand/40"
      />
      <div
        aria-hidden="true"
        className="absolute left-6 top-6 h-1.5 w-16 rounded-full bg-white/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#03160C] to-transparent"
      />
      {title ? (
        <figcaption className="absolute bottom-4 left-5 right-5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
          {title}
        </figcaption>
      ) : null}
    </div>
    <div className="space-y-3 p-4">
      {caption ? (
        <p className="text-sm leading-6 text-muted">{caption}</p>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {style ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {style}
          </span>
        ) : null}
        <span className="flex items-center gap-1.5" aria-hidden="true">
          {palette.map((color, i) => (
            <span
              key={i}
              className="h-3.5 w-3.5 rounded-full border border-border"
              style={{ backgroundColor: color }}
            />
          ))}
        </span>
      </div>
    </div>
  </figure>
);

const renderBlock = (block: DemoBlock, budget: number, key: number): ReactNode => {
  if (budget <= 0) return null;

  if (block.type === "heading") {
    const [text] = sliceParts([block.text], budget);
    return (
      <h4
        key={key}
        className="text-[15px] font-semibold tracking-[-0.01em] text-foreground sm:text-base"
      >
        {text}
      </h4>
    );
  }

  if (block.type === "paragraph") {
    const [text] = sliceParts([block.text], budget);
    return (
      <p key={key} className="text-sm leading-6 text-foreground/85">
        {text}
      </p>
    );
  }

  if (block.type === "points") {
    const [label, ...items] = sliceParts([block.label, ...block.items], budget);
    return (
      <div key={key}>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {label}
        </p>
        <ul className="mt-2.5 space-y-2">
          {items.map((item, i) =>
            item ? (
              <li key={i} className="flex gap-2.5 text-sm leading-6 text-foreground/85">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                />
                <span>{item}</span>
              </li>
            ) : null,
          )}
        </ul>
      </div>
    );
  }

  if (block.type === "code") {
    const [code] = sliceParts([block.code], budget);
    return (
      <div key={key}>
        <CodePanel filename={block.filename} language={block.language} code={code} />
      </div>
    );
  }

  if (block.type === "preview") {
    const [title, caption, style, palette] = sliceParts(blockParts(block), budget);
    return (
      <div key={key}>
        <ImagePreview
          title={title}
          caption={caption}
          style={style}
          palette={palette ? block.palette : []}
        />
      </div>
    );
  }

  const [label, text] = sliceParts([block.label, block.text], budget);
  return (
    <div
      key={key}
      className="rounded-xl border border-border bg-background px-4 py-3"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-ink">
        {label}
      </p>
      <p className="mt-1.5 text-sm leading-6 text-foreground/85">{text}</p>
    </div>
  );
};

export function SampleResponse({ response, streaming, onDone }: SampleResponseProps) {
  const reduce = useReducedMotion();
  const lengths = useMemo(
    () => response.blocks.map(blockLength),
    [response],
  );
  const total = lengths.reduce((n, len) => n + len, 0);
  const shouldStream = streaming && !reduce;
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (!shouldStream) return;
    const duration = Math.min(3200, Math.max(1400, total * 5));
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const next = Math.min(total, Math.round(((now - start) / duration) * total));
      setRevealed(next);
      if (next < total) raf = requestAnimationFrame(tick);
      else onDone?.();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shouldStream, total, onDone]);

  useEffect(() => {
    if (streaming && reduce) onDone?.();
  }, [streaming, reduce, onDone]);

  const visible = shouldStream ? revealed : total;
  const active = shouldStream && visible < total;
  const offsets = lengths.map((_, i) =>
    lengths.slice(0, i).reduce((n, len) => n + len, 0),
  );

  return (
    <div className="space-y-3.5">
      {response.blocks.map((block, i) => {
        const node = renderBlock(block, visible - offsets[i], i);
        return node;
      })}
      {active ? (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-1.5 rounded-[1px] bg-brand align-middle motion-safe:animate-pulse"
        />
      ) : null}
    </div>
  );
}
