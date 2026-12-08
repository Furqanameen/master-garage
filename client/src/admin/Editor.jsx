import { useEffect, useRef, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import { adminApi } from './adminApi.js';

function Btn({ on, active, children, title, disabled }) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      className={active ? 'ed-btn ed-btn--on' : 'ed-btn'}
      onClick={on}
    >
      {children}
    </button>
  );
}

/**
 * Shared rich-text editor for Services, Specializations, Blogs and Careers.
 * Visual mode = TipTap; Source mode = raw HTML textarea.
 */
export default function Editor({
  value,
  onChange,
  placeholder = 'Write the page the same way as the current blogs: headings, paragraphs, lists and images.',
}) {
  const fileRef = useRef();
  const [mode, setMode] = useState('visual'); // visual | source
  const [source, setSource] = useState(value || '');
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] } }),
      Underline,
      Image.configure({ inline: false, allowBase64: false }),
      Link.configure({ openOnClick: false, autolink: true, HTMLAttributes: { rel: 'noopener noreferrer' } }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || '',
    onUpdate: ({ editor: ed }) => {
      const html = ed.getHTML();
      setSource(html);
      onChange(html);
    },
  });

  // Keep TipTap in sync when parent loads a different record.
  useEffect(() => {
    const next = value || '';
    setSource(next);
    if (!editor) return;
    const current = editor.getHTML();
    if (normalizeHtml(current) !== normalizeHtml(next)) {
      editor.commands.setContent(next || '', false);
    }
  }, [value, editor]);

  function normalizeHtml(html) {
    return String(html || '').replace(/\s+/g, ' ').trim();
  }

  function switchMode(next) {
    if (next === mode) return;
    if (next === 'source') {
      const html = editor ? editor.getHTML() : source;
      setSource(html);
      onChange(html);
      setMode('source');
      return;
    }
    // source → visual
    const html = source;
    if (editor) editor.commands.setContent(html || '', false);
    onChange(html);
    setMode('visual');
  }

  function onSourceChange(e) {
    const html = e.target.value;
    setSource(html);
    onChange(html);
  }

  async function addImage(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editor || mode !== 'visual') return;
    const body = new FormData();
    body.append('file', file);
    const { url } = await adminApi('/upload', { method: 'POST', body });
    editor.chain().focus().setImage({ src: url, alt: file.name.replace(/\.[^.]+$/, '') }).run();
  }

  function addLink() {
    if (!editor || mode !== 'visual') return;
    const prev = editor.getAttributes('link').href || '';
    const url = window.prompt('Link URL (e.g. /maintenance-service/ or https://…)', prev);
    if (url === null) return;
    if (!url) editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }

  if (!editor) return <div className="ed-shell">Loading editor…</div>;

  const visual = mode === 'visual';

  return (
    <div className="ed-shell">
      <div className="ed-bar" role="toolbar" aria-label="Formatting">
        <div className="ed-mode" role="group" aria-label="Editor mode">
          <Btn title="Visual editor" active={visual} on={() => switchMode('visual')}>Visual</Btn>
          <Btn title="HTML source" active={!visual} on={() => switchMode('source')}>Source</Btn>
        </div>
        <span className="ed-sep" />
        <Btn title="Bold" disabled={!visual} active={editor.isActive('bold')} on={() => editor.chain().focus().toggleBold().run()}><b>B</b></Btn>
        <Btn title="Italic" disabled={!visual} active={editor.isActive('italic')} on={() => editor.chain().focus().toggleItalic().run()}><i>I</i></Btn>
        <Btn title="Underline" disabled={!visual} active={editor.isActive('underline')} on={() => editor.chain().focus().toggleUnderline().run()}><u>U</u></Btn>
        <span className="ed-sep" />
        <Btn title="Heading 2" disabled={!visual} active={editor.isActive('heading', { level: 2 })} on={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</Btn>
        <Btn title="Heading 3" disabled={!visual} active={editor.isActive('heading', { level: 3 })} on={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>H3</Btn>
        <span className="ed-sep" />
        <Btn title="Bullet list" disabled={!visual} active={editor.isActive('bulletList')} on={() => editor.chain().focus().toggleBulletList().run()}>• List</Btn>
        <Btn title="Numbered list" disabled={!visual} active={editor.isActive('orderedList')} on={() => editor.chain().focus().toggleOrderedList().run()}>1. List</Btn>
        <Btn title="Quote" disabled={!visual} active={editor.isActive('blockquote')} on={() => editor.chain().focus().toggleBlockquote().run()}>Quote</Btn>
        <span className="ed-sep" />
        <Btn title="Link" disabled={!visual} active={editor.isActive('link')} on={addLink}>Link</Btn>
        <Btn title="Insert image" disabled={!visual} on={() => fileRef.current?.click()}>Image</Btn>
        <Btn title="Horizontal line" disabled={!visual} on={() => editor.chain().focus().setHorizontalRule().run()}>Line</Btn>
        <Btn title="Undo" disabled={!visual} on={() => editor.chain().focus().undo().run()}>Undo</Btn>
      </div>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => addImage(e).catch((err) => window.alert(err.message))} />
      {visual ? (
        <EditorContent editor={editor} className="ed-body prose" />
      ) : (
        <textarea
          className="ed-source"
          value={source}
          onChange={onSourceChange}
          spellCheck={false}
          placeholder="HTML source — headings, paragraphs, lists, images…"
          aria-label="HTML source"
        />
      )}
    </div>
  );
}
