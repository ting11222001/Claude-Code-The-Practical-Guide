"use client";

import { EditorContent, useEditor, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { EditorToolbar } from "./EditorToolbar";

type NoteEditorProps = {
  labelId: string;
  /** Initial document; only read when the editor is created. */
  initialContent?: JSONContent;
  onChange: (json: JSONContent) => void;
};

const extensions = [
  StarterKit.configure({
    heading: { levels: [1, 2, 3] },
    link: false,
    underline: false,
  }),
];

export function NoteEditor({
  labelId,
  initialContent,
  onChange,
}: NoteEditorProps) {
  const editor = useEditor({
    extensions,
    content: initialContent,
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
    <div className="rounded-md border border-neutral-300 bg-white shadow-xs focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/20 dark:border-neutral-700 dark:bg-neutral-900 dark:focus-within:border-neutral-100 dark:focus-within:ring-neutral-100/20">
      {editor ? (
        <>
          <EditorToolbar editor={editor} />
          <EditorContent editor={editor} />
        </>
      ) : (
        <div className="min-h-71" aria-hidden="true" />
      )}
    </div>
  );
}
