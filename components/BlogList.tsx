"use client";
import { useState } from "react";
import Image from "next/image";
import type { BlogPostMeta } from "@/data/blogPosts";

// `dateLabel` is formatted on the server so it can't differ in the browser.
type Post = BlogPostMeta & { dateLabel: string };

export default function BlogList({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState("all");
  const filters = ["all", ...new Set(posts.map((p) => p.category))];
  const count = (f: string) => posts.filter((p) => f === "all" || p.category === f).length;
  const visible = posts.filter((p) => filter === "all" || p.category === filter);

  return (
    <div className="bl">
      <div className="bl-bar">
        <span>$ ls ~/writing</span>
        <div className="bl-filters" role="group" aria-label="Filter posts">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f} {count(f)}
            </button>
          ))}
        </div>
      </div>

      <ul>
        {visible.map((p) => (
          <li key={p.slug}>
            <a
              className={`bl-post bl-${p.category}${p.image ? "" : " bl-no-image"}`}
              href={p.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.image && <Image src={p.image} alt="" width={1280} height={720} />}
              <div>
                <p className="bl-category">{p.category}</p>
                <h2>{p.title}</h2>
                <p className="bl-summary">{p.summary}</p>
              </div>
              <div className="bl-meta">
                <time dateTime={p.date}>{p.dateLabel}</time>
                <span className="bl-length">{p.readingTime}</span>
                <span className="bl-site">{p.site} ↗</span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <style>{`
        .bl { border: 1px solid var(--border); background: var(--bg-card); }
        /* Same lighter greys as the projects page, so small text is readable */
        [data-theme="dark"] .bl { --text-secondary: #a3a3a3; --text-muted: #858585; }
        .bl ul { list-style: none; }
        .bl li + li { border-top: 1px solid var(--border); }
        .bl-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 8px 20px;
          padding: 9px 20px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-secondary);
          background: var(--bg-subtle);
          border-bottom: 1px solid var(--border);
        }
        .bl-filters { display: flex; flex-wrap: wrap; gap: 8px; }
        .bl-filters button {
          padding: 3px 12px;
          font: inherit;
          color: var(--text-secondary);
          background: none;
          border: 1px solid var(--border-hover);
          border-radius: 99px;
          cursor: pointer;
          transition: color 0.15s, border-color 0.15s;
        }
        .bl-filters button:hover { color: var(--accent); }
        .bl-filters button[aria-pressed="true"] {
          color: var(--accent);
          border-color: var(--accent);
          background: color-mix(in srgb, var(--accent) 10%, transparent);
        }

        .bl-post {
          --c: var(--accent);
          display: grid;
          grid-template-columns: 232px minmax(0, 1fr) auto;
          gap: 28px;
          padding: 24px;
          transition: background 0.15s;
        }
        .bl-personal { --c: var(--accent-purple); }
        .bl-no-image { grid-template-columns: minmax(0, 1fr) auto; }
        .bl-post:hover { color: inherit; background: var(--bg-subtle); }
        .bl-post img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; }
        .bl-category { font-family: var(--font-mono); font-size: 0.82rem; line-height: 1.4; color: var(--c); }
        .bl h2 { max-width: 520px; margin: 6px 0 8px; font-size: 1.1rem; line-height: 1.45; }
        .bl-summary { max-width: 520px; font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); }
        .bl-meta { display: flex; flex-direction: column; align-items: flex-end; font-family: var(--font-mono); font-size: 0.84rem; white-space: nowrap; }
        .bl-length { color: var(--text-muted); }
        .bl-site { margin-top: auto; font-weight: 500; color: var(--c); }
        .bl-post:hover .bl-site { text-decoration: underline; }

        @media (max-width: 860px) {
          .bl-bar { padding: 10px 16px; }
          .bl-post, .bl-no-image { grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 16px; }
          .bl h2 { font-size: 1.02rem; }
          .bl-meta { flex-direction: row; align-items: baseline; gap: 12px; font-size: 0.78rem; }
          .bl-site { margin: 0 0 0 auto; }
        }
      `}</style>
    </div>
  );
}
