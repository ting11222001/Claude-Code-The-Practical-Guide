"use client";

import { useEditorState, type Editor } from "@tiptap/react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tool = {
  id: string;
  label: string;
  icon: ReactNode;
  /** TipTap shortcut; "Mod" = Ctrl (⌘ on Mac). */
  keys?: readonly string[];
  run: (editor: Editor) => boolean;
  can: (editor: Editor) => boolean;
  isActive?: (editor: Editor) => boolean;
};

type ToolGroup = { label: string; tools: readonly Tool[] };

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function TextIcon({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="text-xs font-semibold">
      {children}
    </span>
  );
}

const headingTool = (level: 1 | 2 | 3): Tool => ({
  id: `h${level}`,
  label: `Heading ${level}`,
  icon: <TextIcon>H{level}</TextIcon>,
  keys: ["Mod", "Alt", String(level)],
  run: (e) => e.chain().focus().toggleHeading({ level }).run(),
  can: (e) => e.can().toggleHeading({ level }),
  isActive: (e) => e.isActive("heading", { level }),
});

const TOOL_GROUPS: readonly ToolGroup[] = [
  {
    label: "History",
    tools: [
      {
        id: "undo",
        label: "Undo",
        icon: (
          <Icon>
            <path d="M9 14 4 9l5-5" />
            <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
          </Icon>
        ),
        keys: ["Mod", "Z"],
        run: (e) => e.chain().focus().undo().run(),
        can: (e) => e.can().undo(),
      },
      {
        id: "redo",
        label: "Redo",
        icon: (
          <Icon>
            <path d="m15 14 5-5-5-5" />
            <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
          </Icon>
        ),
        keys: ["Mod", "Shift", "Z"],
        run: (e) => e.chain().focus().redo().run(),
        can: (e) => e.can().redo(),
      },
    ],
  },
  {
    label: "Text style",
    tools: [
      {
        id: "bold",
        label: "Bold",
        icon: (
          <Icon>
            <path d="M6 4h7a4 4 0 0 1 0 8H6z" />
            <path d="M6 12h8a4 4 0 0 1 0 8H6z" />
          </Icon>
        ),
        keys: ["Mod", "B"],
        run: (e) => e.chain().focus().toggleBold().run(),
        can: (e) => e.can().toggleBold(),
        isActive: (e) => e.isActive("bold"),
      },
      {
        id: "italic",
        label: "Italic",
        icon: (
          <Icon>
            <path d="M19 4h-9" />
            <path d="M14 20H5" />
            <path d="M15 4 9 20" />
          </Icon>
        ),
        keys: ["Mod", "I"],
        run: (e) => e.chain().focus().toggleItalic().run(),
        can: (e) => e.can().toggleItalic(),
        isActive: (e) => e.isActive("italic"),
      },
      {
        id: "code",
        label: "Inline code",
        icon: (
          <Icon>
            <path d="m16 18 6-6-6-6" />
            <path d="m8 6-6 6 6 6" />
          </Icon>
        ),
        keys: ["Mod", "E"],
        run: (e) => e.chain().focus().toggleCode().run(),
        can: (e) => e.can().toggleCode(),
        isActive: (e) => e.isActive("code"),
      },
    ],
  },
  {
    label: "Block type",
    tools: [
      {
        id: "paragraph",
        label: "Normal text",
        icon: <TextIcon>¶</TextIcon>,
        keys: ["Mod", "Alt", "0"],
        run: (e) => e.chain().focus().setParagraph().run(),
        can: (e) => e.can().setParagraph(),
        isActive: (e) => e.isActive("paragraph"),
      },
      headingTool(1),
      headingTool(2),
      headingTool(3),
    ],
  },
  {
    label: "Insert",
    tools: [
      {
        id: "bulletList",
        label: "Bullet list",
        icon: (
          <Icon>
            <path d="M9 6h11" />
            <path d="M9 12h11" />
            <path d="M9 18h11" />
            <path d="M4 6h.01" />
            <path d="M4 12h.01" />
            <path d="M4 18h.01" />
          </Icon>
        ),
        keys: ["Mod", "Shift", "8"],
        run: (e) => e.chain().focus().toggleBulletList().run(),
        can: (e) => e.can().toggleBulletList(),
        isActive: (e) => e.isActive("bulletList"),
      },
      {
        id: "codeBlock",
        label: "Code block",
        icon: (
          <Icon>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="m10 9-3 3 3 3" />
            <path d="m14 9 3 3-3 3" />
          </Icon>
        ),
        keys: ["Mod", "Alt", "C"],
        run: (e) => e.chain().focus().toggleCodeBlock().run(),
        can: (e) => e.can().toggleCodeBlock(),
        isActive: (e) => e.isActive("codeBlock"),
      },
      {
        id: "horizontalRule",
        label: "Horizontal rule",
        icon: (
          <Icon>
            <path d="M3 12h18" />
            <path d="M8 6h8" opacity="0.4" />
            <path d="M8 18h8" opacity="0.4" />
          </Icon>
        ),
        run: (e) => e.chain().focus().setHorizontalRule().run(),
        can: (e) => e.can().setHorizontalRule(),
      },
    ],
  },
];

const ALL_TOOLS = TOOL_GROUPS.flatMap((group) => group.tools);
const TOOL_INDEX = new Map(ALL_TOOLS.map((tool, i) => [tool.id, i]));

const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

function shortcutLabel(keys: readonly string[]): string {
  if (isMac()) {
    const mac: Record<string, string> = { Mod: "⌘", Alt: "⌥", Shift: "⇧" };
    return keys.map((k) => mac[k] ?? k).join("");
  }
  return keys.map((k) => (k === "Mod" ? "Ctrl" : k)).join("+");
}

function ariaShortcuts(keys: readonly string[]): string {
  return ["Control", "Meta"]
    .map((mod) => keys.map((k) => (k === "Mod" ? mod : k)).join("+"))
    .join(" ");
}

export function EditorToolbar({ editor }: { editor: Editor }) {
  const [focusIndex, setFocusIndex] = useState(0);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const state = useEditorState({
    editor,
    selector: ({ editor }) =>
      Object.fromEntries(
        ALL_TOOLS.map((tool) => [
          tool.id,
          {
            active: tool.isActive?.(editor) ?? false,
            enabled: tool.can(editor),
          },
        ]),
      ),
  });

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = ALL_TOOLS.length - 1;
    const next = {
      ArrowRight: focusIndex === last ? 0 : focusIndex + 1,
      ArrowLeft: focusIndex === 0 ? last : focusIndex - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setFocusIndex(next);
    buttonRefs.current[next]?.focus();
  }

  return (
    <div
      role="toolbar"
      aria-label="Formatting"
      aria-orientation="horizontal"
      onKeyDown={handleKeyDown}
      className="sticky top-0 z-10 flex flex-wrap items-center gap-1 rounded-t-md border-b border-neutral-200 bg-neutral-50/95 p-1.5 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/95"
    >
      {TOOL_GROUPS.map((group, groupIndex) => (
        <div key={group.label} className="flex items-center gap-1">
          {groupIndex > 0 && (
            <span
              className="mx-1 h-5 w-px bg-neutral-300 dark:bg-neutral-700"
              aria-hidden="true"
            />
          )}
          <div role="group" aria-label={group.label} className="flex gap-0.5">
            {group.tools.map((tool) => {
              const i = TOOL_INDEX.get(tool.id) ?? 0;
              const { active, enabled } = state[tool.id];
              const hint = tool.keys
                ? `${tool.label} (${shortcutLabel(tool.keys)})`
                : tool.label;

              return (
                <button
                  key={tool.id}
                  ref={(el) => {
                    buttonRefs.current[i] = el;
                  }}
                  type="button"
                  tabIndex={i === focusIndex ? 0 : -1}
                  aria-label={tool.label}
                  aria-keyshortcuts={tool.keys && ariaShortcuts(tool.keys)}
                  aria-pressed={tool.isActive ? active : undefined}
                  aria-disabled={!enabled}
                  title={hint}
                  onMouseDown={(event) => event.preventDefault()}
                  onFocus={() => setFocusIndex(i)}
                  onClick={() => {
                    if (enabled) tool.run(editor);
                  }}
                  className="inline-flex size-8 items-center justify-center rounded text-neutral-700 transition-colors focus-visible:outline-2 focus-visible:outline-neutral-900 not-aria-disabled:hover:bg-neutral-200 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-pressed:bg-neutral-900 aria-pressed:text-white dark:text-neutral-300 dark:focus-visible:outline-neutral-100 dark:not-aria-disabled:hover:bg-neutral-800 dark:aria-pressed:bg-neutral-100 dark:aria-pressed:text-neutral-900"
                >
                  {tool.icon}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
