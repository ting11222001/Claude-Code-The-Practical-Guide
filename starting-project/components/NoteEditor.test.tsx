import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { JSONContent } from '@tiptap/react';
import { describe, expect, test, vi } from 'vitest';
import { docJson } from '@/test/doc';
import { NoteEditor } from './NoteEditor';

// Real TipTap, driven through the toolbar.
const onChange = vi.fn<(json: JSONContent) => void>();

async function renderEditor(content = docJson('hello')) {
  render(
    <>
      <span id='label'>Content</span>
      <NoteEditor labelId='label' initialContent={JSON.parse(content)} onChange={onChange} />
    </>,
  );
  const textbox = await screen.findByRole('textbox', { name: 'Content' });
  return { user: userEvent.setup(), textbox };
}

const tool = (name: string) => screen.getByRole('button', { name });
const lastBlocks = () => onChange.mock.lastCall?.[0].content;

test('shows the initial content without reporting a change', async () => {
  const { textbox } = await renderEditor();
  expect(textbox).toHaveTextContent('hello');
  expect(onChange).not.toHaveBeenCalled();
});

describe('toolbar', () => {
  test.each([
    ['Heading 1', { type: 'heading', attrs: { level: 1 } }],
    ['Heading 2', { type: 'heading', attrs: { level: 2 } }],
    ['Heading 3', { type: 'heading', attrs: { level: 3 } }],
    ['Bullet list', { type: 'bulletList' }],
    ['Code block', { type: 'codeBlock' }],
  ])('%s changes the block and is shown as active', async (name, block) => {
    const { user } = await renderEditor();
    expect(tool(name)).toHaveAttribute('aria-pressed', 'false');

    await user.click(tool(name));
    expect(lastBlocks()?.[0]).toMatchObject(block);
    expect(tool(name)).toHaveAttribute('aria-pressed', 'true');
  });

  test('Normal text turns a heading back into a paragraph', async () => {
    const { user } = await renderEditor();
    await user.click(tool('Heading 1'));
    await user.click(tool('Normal text'));
    expect(lastBlocks()?.[0]).toMatchObject({ type: 'paragraph' });
  });

  test('Horizontal rule inserts a rule', async () => {
    const { user } = await renderEditor();
    await user.click(tool('Horizontal rule'));
    expect(lastBlocks()?.map((block) => block.type)).toContain('horizontalRule');
  });

  test.each(['Bold', 'Italic', 'Inline code'])('%s toggles on and off', async (name) => {
    const { user } = await renderEditor();
    await user.click(tool(name));
    expect(tool(name)).toHaveAttribute('aria-pressed', 'true');
    await user.click(tool(name));
    expect(tool(name)).toHaveAttribute('aria-pressed', 'false');
  });

  test('undo and redo are enabled only when they can be used', async () => {
    const { user } = await renderEditor();
    expect(tool('Undo')).toHaveAttribute('aria-disabled', 'true');

    await user.click(tool('Heading 1'));
    expect(tool('Undo')).toHaveAttribute('aria-disabled', 'false');

    await user.click(tool('Undo'));
    expect(lastBlocks()?.[0].type).toBe('paragraph');

    await user.click(tool('Redo'));
    expect(lastBlocks()?.[0].type).toBe('heading');
  });

  test('arrow, Home and End keys move focus, wrapping at the ends', async () => {
    const { user } = await renderEditor();
    const buttons = within(screen.getByRole('toolbar')).getAllByRole('button');
    buttons[0].focus();

    await user.keyboard('{ArrowRight}');
    expect(buttons[1]).toHaveFocus();
    await user.keyboard('{Home}{ArrowLeft}');
    expect(buttons.at(-1)).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(buttons[0]).toHaveFocus();
    await user.keyboard('{End}');
    expect(buttons.at(-1)).toHaveFocus();

    // Only one button is in the tab order.
    expect(buttons.filter((button) => button.tabIndex === 0)).toEqual([buttons.at(-1)]);
  });
});
