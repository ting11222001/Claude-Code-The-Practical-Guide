import { render, screen } from '@testing-library/react';
import type { JSONContent } from '@tiptap/react';
import { describe, expect, test } from 'vitest';
import { NoteRenderer } from './NoteRenderer';

const text = (value: string, ...marks: string[]): JSONContent => ({
  type: 'text',
  text: value,
  marks: marks.map((type) => ({ type })),
});
const paragraph = (value: string): JSONContent => ({ type: 'paragraph', content: [text(value)] });

function renderDoc(...content: JSONContent[]) {
  return render(<NoteRenderer contentJson={JSON.stringify({ type: 'doc', content })} />).container;
}

describe('marks', () => {
  test.each([
    ['bold', 'strong'],
    ['italic', 'em'],
    ['strike', 's'],
    ['underline', 'u'],
    ['code', 'code'],
  ])('renders %s as <%s>', (mark, tag) => {
    const container = renderDoc({ type: 'paragraph', content: [text('hi', mark)] });
    expect(container.querySelector(tag)).toHaveTextContent('hi');
  });

  test('combines marks', () => {
    const container = renderDoc({ type: 'paragraph', content: [text('hi', 'bold', 'italic')] });
    expect(container.querySelector('em strong')).toHaveTextContent('hi');
  });

  test('renders a link mark as plain text', () => {
    const link = { type: 'link', attrs: { href: 'javascript:alert(1)' } };
    renderDoc({ type: 'paragraph', content: [{ type: 'text', text: 'click', marks: [link] }] });
    expect(screen.getByText('click')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});

describe('blocks', () => {
  // The page title is the h1, so note headings start at h2.
  test.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [9, 4],
    [undefined, 2],
  ])('renders heading level %s as <h%i>', (level, expected) => {
    renderDoc({ type: 'heading', attrs: { level }, content: [text('Title')] });
    expect(screen.getByRole('heading', { level: expected, name: 'Title' })).toBeInTheDocument();
  });

  test('renders bullet and ordered lists', () => {
    const item = { type: 'listItem', content: [paragraph('item')] };
    const container = renderDoc(
      { type: 'bulletList', content: [item, item] },
      { type: 'orderedList', attrs: { start: 3 }, content: [item] },
    );
    expect(container.querySelectorAll('ul > li')).toHaveLength(2);
    expect(container.querySelector('ol')).toHaveAttribute('start', '3');
    expect(container.querySelectorAll('ol > li')).toHaveLength(1);
  });

  test('keeps line breaks in code blocks', () => {
    const container = renderDoc({ type: 'codeBlock', content: [text('a\n  b')] });
    expect(container.querySelector('pre > code')?.textContent).toBe('a\n  b');
  });

  test('renders blockquotes, horizontal rules and hard breaks', () => {
    const container = renderDoc(
      { type: 'blockquote', content: [paragraph('quote')] },
      { type: 'horizontalRule' },
      { type: 'paragraph', content: [text('a'), { type: 'hardBreak' }, text('b')] },
    );
    expect(container.querySelector('blockquote p')).toHaveTextContent('quote');
    expect(container.querySelector('hr')).toBeInTheDocument();
    expect(container.querySelector('p br')).toBeInTheDocument();
  });

  test('renders the children of unknown nodes and skips unknown leaves', () => {
    const container = renderDoc(
      { type: 'mystery', content: [paragraph('inside')] },
      { type: 'iframe', attrs: { src: 'https://example.com' } },
    );
    expect(screen.getByText('inside')).toBeInTheDocument();
    expect(container.querySelector('iframe')).not.toBeInTheDocument();
  });
});

test('shows HTML in note text as text', () => {
  const html = '<img src=x onerror="alert(1)">';
  const container = renderDoc(paragraph(html));
  expect(screen.getByText(html)).toBeInTheDocument();
  expect(container.querySelector('img')).not.toBeInTheDocument();
});

test('shows a message for an empty document', () => {
  renderDoc();
  expect(screen.getByText('This note is empty.')).toBeInTheDocument();
});

test.each(['{oops', 'null', '"doc"', '{"type":"paragraph"}'])(
  'shows an error for invalid content: %s',
  (contentJson) => {
    render(<NoteRenderer contentJson={contentJson} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Unable to display this note.');
  },
);
