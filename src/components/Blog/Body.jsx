import Link from "next/link";

// Inline Markdown: **bold**, `code` and [links](address). Everything else is plain text, so no HTML is ever injected.
const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
function Text({ children }) {
  return children.split(INLINE).map((part, k) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={k}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={k}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!link) return part;
    const [, label, href] = link;
    if (/^https?:\/\//.test(href)) return <a key={k} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
    return /^[/#]/.test(href) ? <Link key={k} href={href}>{label}</Link> : label;
  });
}

export default function Body({ blocks }) {
  return blocks.map((b, k) => {
    if (b.type === "h2") return <h2 key={k} id={b.id}><Text>{b.text}</Text></h2>;
    if (b.type === "h3") return <h3 key={k} id={b.id}><Text>{b.text}</Text></h3>;
    if (b.type === "ul") return <ul key={k}>{b.items.map((t, n) => <li key={n}><Text>{t}</Text></li>)}</ul>;
    if (b.type === "ol") return <ol key={k}>{b.items.map((t, n) => <li key={n}><Text>{t}</Text></li>)}</ol>;
    if (b.type === "table") return (
      <div key={k} className="bl-table" tabIndex={0} role="region" aria-label={`Table: ${b.head.join(", ")}`}>
        <table>
          <thead><tr>{b.head.map((t, n) => <th key={n} scope="col"><Text>{t}</Text></th>)}</tr></thead>
          <tbody>{b.rows.map((r, n) => <tr key={n}>{r.map((t, c) => c === 0 ? <th key={c} scope="row"><Text>{t}</Text></th> : <td key={c}><Text>{t}</Text></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    return <p key={k}><Text>{b.text}</Text></p>;
  });
}
