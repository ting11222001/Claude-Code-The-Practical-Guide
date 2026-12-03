"use client";

import {
  EditorContent,
  useEditor,
  useEditorState,
  type Editor,
  type JSONContent,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

type NoteEditorProps = {
  labelId: string;
  onChange: (json: JSONContent) => void;
};

const extensions = [
  StarterKit.configure({
    heading: { levels: [1, 2, 3] },
    link: false,
    underline: false,
  }),
];

export function NoteEditor({ labelId, onChange }: NoteEditorProps) {
  const editor = useEditor({
    extensions,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelId,
        class:
          "tiptap min-h-60 px-3 py-2 text-sm outline-none focus-visible:outline-none",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getJSON()),
  });

  return (
    <div className="overflow-hidden rounded-md border border-neutral-300 bg-white shadow-xs focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/20 dark:border-neutral-700 dark:bg-neutral-900 dark:focus-within:border-neutral-100 dark:focus-within:ring-neutral-100/20">
      {editor ? (
        <>
          <Toolbar editor={editor} />
          <EditorContent editor={editor} />
        </>
      ) : (
        <div className="min-h-71" aria-hidden="true" />
      )}
    </div>
  );
}

type ToolbarButtonProps = {
  label: string;
  isActive?: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

function ToolbarButton({ label, isActive, onClick, children }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={isActive}
      onClick={onClick}
      className="min-w-8 rounded px-2 py-1 text-xs font-medium text-neutral-700 transition hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-neutral-900 aria-pressed:bg-neutral-900 aria-pressed:text-white dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-neutral-100 dark:aria-pressed:bg-neutral-100 dark:aria-pressed:text-neutral-900"
    >
      {children}
    </button>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
      paragraph: editor.isActive("paragraph"),
      h1: editor.isActive("heading", { level: 1 }),
      h2: editor.isActive("heading", { level: 2 }),
      h3: editor.isActive("heading", { level: 3 }),
      bulletList: editor.isActive("bulletList"),
      code: editor.isActive("code"),
      codeBlock: editor.isActive("codeBlock"),
    }),
  });

  const chain = () => editor.chain().focus();

  return (
    <div
      role="toolbar"
      aria-label="Formatting"
      className="flex flex-wrap items-center gap-1 border-b border-neutral-200 bg-neutral-50 p-1.5 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <ToolbarButton label="Bold" isActive={state.bold} onClick={() => chain().toggleBold().run()}>
        <strong>B</strong>
      </ToolbarButton>
      <ToolbarButton label="Italic" isActive={state.italic} onClick={() => chain().toggleItalic().run()}>
        <em>I</em>
      </ToolbarButton>

      <span className="mx-1 h-5 w-px bg-neutral-300 dark:bg-neutral-700" aria-hidden="true" />

      <ToolbarButton label="Normal text" isActive={state.paragraph} onClick={() => chain().setParagraph().run()}>
        P
      </ToolbarButton>
      <ToolbarButton label="Heading 1" isActive={state.h1} onClick={() => chain().toggleHeading({ level: 1 }).run()}>
        H1
      </ToolbarButton>
      <ToolbarButton label="Heading 2" isActive={state.h2} onClick={() => chain().toggleHeading({ level: 2 }).run()}>
        H2
      </ToolbarButton>
      <ToolbarButton label="Heading 3" isActive={state.h3} onClick={() => chain().toggleHeading({ level: 3 }).run()}>
        H3
      </ToolbarButton>

      <span className="mx-1 h-5 w-px bg-neutral-300 dark:bg-neutral-700" aria-hidden="true" />

      <ToolbarButton label="Bullet list" isActive={state.bulletList} onClick={() => chain().toggleBulletList().run()}>
        • List
      </ToolbarButton>
      <ToolbarButton label="Inline code" isActive={state.code} onClick={() => chain().toggleCode().run()}>
        <code className="font-mono">{"<>"}</code>
      </ToolbarButton>
      <ToolbarButton label="Code block" isActive={state.codeBlock} onClick={() => chain().toggleCodeBlock().run()}>
        <code className="font-mono">{"{ }"}</code>
      </ToolbarButton>
      <ToolbarButton label="Horizontal rule" onClick={() => chain().setHorizontalRule().run()}>
        ―
      </ToolbarButton>
    </div>
  );
}
