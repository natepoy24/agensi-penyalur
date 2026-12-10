import React from 'react';

interface SerializedNode {
  type?: string;
  tag?: string;
  text?: string;
  format?: number | string;
  listType?: 'bullet' | 'number' | 'check' | string;
  start?: number;
  url?: string;
  rel?: string | null;
  target?: string | null;
  title?: string | null;
  src?: string;
  altText?: string;
  children?: SerializedNode[];
}

function normalizeUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return null;
  }
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    lower.startsWith('http://') ||
    lower.startsWith('https://') ||
    lower.startsWith('mailto:') ||
    lower.startsWith('tel:')
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function alignClass(format?: number | string): string {
  switch (format) {
    case 'center':
      return 'text-center';
    case 'right':
    case 'end':
      return 'text-right';
    case 'justify':
      return 'text-justify';
    default:
      return '';
  }
}

function renderFormattedText(text: string, format: number, key: string): React.ReactNode {
  let node: React.ReactNode = text;
  if (format & 16) {
    node = <code className="bg-slate-100 text-sm font-mono p-1 px-2 rounded-md">{node}</code>;
  }
  if (format & 32) {
    node = <sub>{node}</sub>;
  }
  if (format & 64) {
    node = <sup>{node}</sup>;
  }
  if (format & 4) {
    node = <s>{node}</s>;
  }
  if (format & 8) {
    node = <span className="underline">{node}</span>;
  }
  if (format & 2) {
    node = <em>{node}</em>;
  }
  if (format & 1) {
    node = <strong>{node}</strong>;
  }
  return <React.Fragment key={key}>{node}</React.Fragment>;
}

function renderNodes(nodes: SerializedNode[] | undefined, prefix: string): React.ReactNode {
  if (!Array.isArray(nodes)) return null;
  return nodes.map((node, index) => renderNode(node, `${prefix}-${index}`));
}

function renderNode(node: SerializedNode, key: string): React.ReactNode {
  if (!node || typeof node !== 'object') return null;
  const children = renderNodes(node.children, key);
  const align = alignClass(node.format);

  switch (node.type) {
    case 'root':
      return <React.Fragment key={key}>{children}</React.Fragment>;

    case 'text': {
      const fmt = typeof node.format === 'number' ? node.format : 0;
      return renderFormattedText(node.text || '', fmt, key);
    }

    case 'linebreak':
      return <br key={key} />;

    case 'paragraph': {
      const isEmpty = !node.children || node.children.length === 0;
      return (
        <p key={key} className={`mb-4 leading-relaxed text-slate-700 text-lg ${align}`}>
          {isEmpty ? <br /> : children}
        </p>
      );
    }

    case 'heading': {
      // Turunkan heading Lexical h1 menjadi h2 agar halaman tetap hanya memiliki satu <h1> utama (judul artikel)
      const tag = node.tag || 'h2';
      if (tag === 'h1' || tag === 'h2') {
        const cls = tag === 'h1'
          ? `text-3xl md:text-4xl font-extrabold mt-8 mb-5 text-slate-800 ${align}`
          : `text-2xl md:text-3xl font-bold mt-8 mb-4 text-slate-800 ${align}`;
        return <h2 key={key} className={cls}>{children}</h2>;
      }
      if (tag === 'h3') {
        return <h3 key={key} className={`text-xl md:text-2xl font-bold mt-6 mb-3 text-slate-800 ${align}`}>{children}</h3>;
      }
      return <h4 key={key} className={`text-lg md:text-xl font-bold mt-5 mb-2 text-slate-800 ${align}`}>{children}</h4>;
    }

    case 'quote':
      return (
        <blockquote
          key={key}
          className={`border-l-4 border-emerald-600 bg-emerald-50 p-4 my-6 text-emerald-950 italic rounded-r-lg text-lg ${align}`}
        >
          {children}
        </blockquote>
      );

    case 'list': {
      const isOrdered = node.listType === 'number' || node.tag === 'ol';
      if (isOrdered) {
        return (
          <ol
            key={key}
            start={node.start && node.start > 1 ? node.start : undefined}
            className="list-decimal list-outside mb-4 pl-6 text-slate-700 text-lg space-y-2"
          >
            {children}
          </ol>
        );
      }
      return (
        <ul key={key} className="list-disc list-outside mb-4 pl-6 text-slate-700 text-lg space-y-2">
          {children}
        </ul>
      );
    }

    case 'listitem': {
      const hasOnlyNestedList =
        Array.isArray(node.children) &&
        node.children.length === 1 &&
        node.children[0]?.type === 'list';
      return (
        <li key={key} className={hasOnlyNestedList ? 'list-none' : 'pl-1'}>
          {children}
        </li>
      );
    }

    case 'link':
    case 'autolink': {
      const href = normalizeUrl(node.url);
      if (!href) {
        return <React.Fragment key={key}>{children}</React.Fragment>;
      }
      const isExternal = /^https?:\/\//i.test(href) && !href.includes('penyalurkerja.com');
      return (
        <a
          key={key}
          href={href}
          title={node.title || undefined}
          target={isExternal ? '_blank' : node.target || undefined}
          rel={isExternal ? 'noopener noreferrer' : node.rel || undefined}
          className="text-emerald-800 underline font-medium hover:text-emerald-950"
        >
          {children}
        </a>
      );
    }

    case 'image': {
      if (!node.src) return null;
      return (
        <span key={key} className="flex justify-center my-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={node.src}
            alt={node.altText || 'Ilustrasi artikel Jasa Mandiri'}
            loading="lazy"
            decoding="async"
            className="max-w-full h-auto rounded-2xl shadow-md border border-slate-100"
          />
        </span>
      );
    }

    default:
      return children ? <React.Fragment key={key}>{children}</React.Fragment> : null;
  }
}

/**
 * Merender konten Lexical JSON ke elemen HTML semantik di Server Component (tanpa bundle editor klien).
 */
export default function LexicalRenderer({ content }: { content: string | object }) {
  if (!content) return null;

  try {
    const parsed = typeof content === 'string' ? JSON.parse(content) : content;
    if (parsed && typeof parsed === 'object' && 'root' in parsed) {
      return <div>{renderNode((parsed as { root: SerializedNode }).root, 'root')}</div>;
    }
  } catch {
    // Fallback ke teks biasa jika konten bukan JSON Lexical
  }

  const rawText = typeof content === 'string' ? content : '';
  return (
    <div className="space-y-4 text-slate-700 text-lg leading-relaxed whitespace-pre-line">
      {rawText}
    </div>
  );
}
