import type { ReactNode } from "react";

/** Renders **bold** spans as <strong>; everything else stays plain text. */
function inline(text: string): ReactNode[] {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>,
  );
}

/**
 * Minimal, safe answer formatting: bullet/numbered lines become lists,
 * **bold** becomes <strong>, blank lines split paragraphs. Text is rendered
 * through React nodes only — no HTML injection from model output.
 */
export function AnswerText({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] | null = null;

  const flushList = (key: string) => {
    if (list && list.length > 0) {
      const items = list;
      blocks.push(
        <ul key={key} className="chat-list">
          {items.map((item, i) => (
            <li key={i}>{inline(item)}</li>
          ))}
        </ul>,
      );
    }
    list = null;
  };

  text.split("\n").forEach((line, index) => {
    const trimmed = line.trim();
    const bullet = trimmed.match(/^[-*•]\s+(.*)$/) ?? trimmed.match(/^\d+[.)]\s+(.*)$/);
    if (bullet) {
      (list ??= []).push(bullet[1]);
      return;
    }
    flushList(`list-${index}`);
    if (trimmed) blocks.push(<p key={`p-${index}`}>{inline(trimmed)}</p>);
  });
  flushList("list-end");

  return <>{blocks.length > 0 ? blocks : <p>{text}</p>}</>;
}
