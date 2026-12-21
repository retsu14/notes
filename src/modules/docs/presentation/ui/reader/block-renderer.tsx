import type { ReactNode } from "react";
import { extractHeadings, type Block, type Inline, type TableContent } from "../../../domain/blocks";
import { CopyCode } from "./copy-buttons";

/** Only web, mail and site-relative links and image sources are ever rendered. */
function safeUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const url = raw.trim();
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url) ? url : null;
}

function renderInline(content: Inline[] | undefined): ReactNode {
  return (content ?? []).map((item, i) => {
    if (item.type === "link") {
      const href = safeUrl(item.href);
      const inner = renderInline(item.content);
      if (!href) return <span key={i}>{inner}</span>;
      const external = /^https?:/i.test(href);
      return (
        <a key={i} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {inner}
        </a>
      );
    }
    let node: ReactNode = item.text;
    const st = item.styles ?? {};
    if (st.code) node = <code>{node}</code>;
    if (st.bold) node = <strong>{node}</strong>;
    if (st.italic) node = <em>{node}</em>;
    if (st.underline) node = <u>{node}</u>;
    if (st.strike) node = <s>{node}</s>;
    return <span key={i}>{node}</span>;
  });
}

const isTable = (c: Block["content"]): c is TableContent =>
  !!c && !Array.isArray(c) && (c as TableContent).type === "tableContent";

const LIST_TYPES = new Set(["bulletListItem", "numberedListItem", "checkListItem"]);

/** Renders stored blocks as plain HTML on the server. Heading ids match `extractHeadings`, so the TOC links work. */
export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  const headings = extractHeadings(blocks);
  let h = 0;

  const renderBlock = (b: Block): ReactNode => {
    const inline = Array.isArray(b.content) ? b.content : undefined;
    const kids = b.children?.length ? renderList(b.children) : null;
    switch (b.type) {
      case "heading": {
        const hasText = inline?.some((i) => (i.type === "text" ? i.text.trim() : true));
        const id = hasText ? headings[h++]?.id : undefined;
        const level = Math.min(Math.max(Number(b.props?.level ?? 1), 1), 3);
        const Tag = (`h${level + 1}` as "h2" | "h3" | "h4");
        return (
          <Tag key={b.id} id={id}>
            {id ? (
              <a className="anchor" href={`#${id}`}>
                {renderInline(inline)}
              </a>
            ) : (
              renderInline(inline)
            )}
          </Tag>
        );
      }
      case "quote":
        return <blockquote key={b.id}>{renderInline(inline)}{kids}</blockquote>;
      case "callout":
        return (
          <div key={b.id} className="callout" data-kind={String(b.props?.kind ?? "note")}>
            <p>{renderInline(inline)}</p>
            {kids}
          </div>
        );
      case "divider":
        return <hr key={b.id} />;
      case "codeBlock": {
        const code = (inline ?? []).map((i) => (i.type === "text" ? i.text : "")).join("");
        const lang = String(b.props?.language ?? "");
        return (
          <figure key={b.id} className="code">
            <figcaption>
              <span>{lang && lang !== "text" ? lang : "code"}</span>
              <CopyCode text={code} />
            </figcaption>
            <pre tabIndex={0}><code>{code}</code></pre>
          </figure>
        );
      }
      case "image": {
        const src = safeUrl(b.props?.url);
        if (!src) return null;
        const caption = String(b.props?.caption ?? "");
        return (
          <figure key={b.id} className="img">
            {/* eslint-disable-next-line @next/next/no-img-element -- author-supplied URLs of any origin */}
            <img src={src} alt={caption} loading="lazy" />
            {caption ? <figcaption>{caption}</figcaption> : null}
          </figure>
        );
      }
      case "table": {
        if (!isTable(b.content)) return null;
        const head = Number((b.content as { headerRows?: number }).headerRows ?? 0);
        const cell = (c: Inline[] | { content: Inline[] }) => renderInline(Array.isArray(c) ? c : c.content);
        return (
          <div key={b.id} className="table-wrap">
            <table>
              {head > 0 ? (
                <thead>
                  {b.content.rows.slice(0, head).map((r, i) => (
                    <tr key={i}>{r.cells.map((c, j) => <th key={j}>{cell(c)}</th>)}</tr>
                  ))}
                </thead>
              ) : null}
              <tbody>
                {b.content.rows.slice(head).map((r, i) => (
                  <tr key={i}>{r.cells.map((c, j) => <td key={j}>{cell(c)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      case "paragraph":
      default:
        return inline && inline.length ? <p key={b.id}>{renderInline(inline)}{kids}</p> : kids ? <div key={b.id}>{kids}</div> : null;
    }
  };

  const renderList = (list: Block[]): ReactNode[] => {
    const out: ReactNode[] = [];
    for (let i = 0; i < list.length; ) {
      const b = list[i];
      if (LIST_TYPES.has(b.type)) {
        const kind = b.type;
        const items: Block[] = [];
        while (i < list.length && list[i].type === kind) items.push(list[i++]);
        const lis = items.map((it) => (
          <li key={it.id} className={kind === "checkListItem" ? "task" : undefined}>
            {kind === "checkListItem" ? <input type="checkbox" checked={!!it.props?.checked} disabled aria-label="Checklist item" /> : null}
            {renderInline(Array.isArray(it.content) ? it.content : undefined)}
            {it.children?.length ? renderList(it.children) : null}
          </li>
        ));
        out.push(kind === "numberedListItem" ? <ol key={b.id}>{lis}</ol> : <ul key={b.id} className={kind === "checkListItem" ? "tasks" : undefined}>{lis}</ul>);
      } else {
        out.push(renderBlock(b));
        i++;
      }
    }
    return out;
  };

  return <div className="doc">{renderList(blocks)}</div>;
}
