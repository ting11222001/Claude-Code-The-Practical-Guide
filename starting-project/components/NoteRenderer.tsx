import type { JSONContent } from "@tiptap/react";
import type { ReactNode } from "react";

type NoteRendererProps = {
  contentJson: string;
};

const inlineCodeClass =
  "rounded bg-neutral-100 px-1 py-0.5 font-mono text-[0.9em] dark:bg-neutral-800";

function parseDoc(contentJson: string): JSONContent | null {
  try {
    const doc: unknown = JSON.parse(contentJson);
    return doc && typeof doc === "object" && (doc as JSONContent).type === "doc"
      ? (doc as JSONContent)
      : null;
  } catch {
    return null;
  }
}

function renderText(node: JSONContent, key: number): ReactNode {
  let output: ReactNode = node.text ?? "";
  for (const mark of node.marks ?? []) {
    switch (mark.type) {
      case "bold":
        output = <strong className="font-semibold">{output}</strong>;
        break;
      case "italic":
        output = <em>{output}</em>;
        break;
      case "strike":
        output = <s>{output}</s>;
        break;
      case "underline":
        output = <u>{output}</u>;
        break;
      case "code":
        output = <code className={inlineCodeClass}>{output}</code>;
        break;
      // Unknown marks (incl. link, disabled in the editor) render as plain text.
    }
  }
  return <span key={key}>{output}</span>;
}

function renderChildren(node: JSONContent): ReactNode[] {
  return (node.content ?? []).map(renderNode);
}

function renderNode(node: JSONContent, key: number): ReactNode {
  switch (node.type) {
    case "text":
      return renderText(node, key);
    case "paragraph":
      return (
        <p key={key} className="min-h-[1lh]">
          {renderChildren(node)}
        </p>
      );
    case "heading": {
      // The page title owns <h1>, so note headings H1–H3 map to <h2>–<h4>.
      const level = Math.min(Math.max(Number(node.attrs?.level) || 1, 1), 3);
      const children = renderChildren(node);
      if (level === 1)
        return (
          <h2 key={key} className="text-2xl font-semibold tracking-tight">
            {children}
          </h2>
        );
      if (level === 2)
        return (
          <h3 key={key} className="text-xl font-semibold tracking-tight">
            {children}
          </h3>
        );
      return (
        <h4 key={key} className="text-lg font-semibold">
          {children}
        </h4>
      );
    }
    case "bulletList":
      return (
        <ul key={key} className="list-disc space-y-1 pl-6">
          {renderChildren(node)}
        </ul>
      );
    case "orderedList":
      return (
        <ol
          key={key}
          start={Number(node.attrs?.start) || undefined}
          className="list-decimal space-y-1 pl-6"
        >
          {renderChildren(node)}
        </ol>
      );
    case "listItem":
      return (
        <li key={key} className="[&>*+*]:mt-2">
          {renderChildren(node)}
        </li>
      );
    case "codeBlock":
      return (
        <pre
          key={key}
          className="overflow-x-auto rounded-md bg-neutral-900 p-3 font-mono text-sm text-neutral-100 dark:bg-neutral-950"
        >
          <code>{(node.content ?? []).map((child) => child.text ?? "").join("")}</code>
        </pre>
      );
    case "blockquote":
      return (
        <blockquote
          key={key}
          className="border-l-4 border-neutral-300 pl-3 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400 [&>*+*]:mt-3"
        >
          {renderChildren(node)}
        </blockquote>
      );
    case "horizontalRule":
      return (
        <hr key={key} className="my-6 border-neutral-300 dark:border-neutral-700" />
      );
    case "hardBreak":
      return <br key={key} />;
    default:
      // Unknown node types: render their children, if any.
      return node.content ? <div key={key}>{renderChildren(node)}</div> : null;
  }
}

export function NoteRenderer({ contentJson }: NoteRendererProps) {
  const doc = parseDoc(contentJson);

  if (!doc) {
    return (
      <p role="alert" className="text-sm text-red-600 dark:text-red-400">
        Unable to display this note.
      </p>
    );
  }

  if (!doc.content?.length) {
    return (
      <p className="text-sm italic text-neutral-500 dark:text-neutral-400">
        This note is empty.
      </p>
    );
  }

  return (
    <div className="leading-relaxed [&>*+*]:mt-3">{renderChildren(doc)}</div>
  );
}
