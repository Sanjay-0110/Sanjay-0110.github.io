"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/data/siteData";

const folders = [
  { name: "★ featured/", featured: true, items: projects.filter((p) => p.featured) },
  { name: "more/", featured: false, items: projects.filter((p) => !p.featured) },
].filter((f) => f.items.length > 0);

const MOBILE = "(max-width: 860px)";

// Every preview is in the page, straight after its button, and only the open
// one is shown. On desktop the grid moves it to the right-hand column; on
// phones it simply stays under the button that was tapped.
export default function ProjectExplorer() {
  const [openId, setOpenId] = useState(folders[0]?.items[0]?.id);
  const scrollToOpen = useRef(false);

  // Open the project a skill link points to (e.g. /projects#proj-3)
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (projects.some((p) => p.id === id)) {
        scrollToOpen.current = true;
        setOpenId(id);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  // On phones, closing a preview above moves the tapped button, so bring it back
  useEffect(() => {
    if (!scrollToOpen.current || !openId) return;
    scrollToOpen.current = false;
    if (window.matchMedia(MOBILE).matches) {
      document.getElementById(openId)?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [openId]);

  const open = (id: string) => {
    scrollToOpen.current = id !== openId;
    setOpenId(id);
  };

  return (
    <div className="px">
      <div className="px-bar">$ ls ~/projects</div>
      <div className="px-grid">
        {folders.map((folder) => (
          <Fragment key={folder.name}>
            <h2 className={`px-folder ${folder.featured ? "px-folder-featured" : ""}`}>
              <span>{folder.name}</span>
              <span>{folder.items.length}</span>
            </h2>
            {folder.items.map((p) => (
              <Fragment key={p.id}>
                <button
                  type="button"
                  id={p.id}
                  className={`px-item ${p.featured ? "px-item-featured" : ""}`}
                  aria-expanded={p.id === openId}
                  aria-controls={`${p.id}-preview`}
                  onClick={() => open(p.id)}
                >
                  {p.featured && (
                    <Image src={p.image} alt="" width={96} height={54} className="px-thumb" />
                  )}
                  <span className="px-name">
                    {p.title}
                    {p.featured && <span className="px-value">{p.highlight.value}</span>}
                    {p.featured && <span className="px-cat">{p.category}</span>}
                  </span>
                  {!p.featured && <span className="px-cat">{p.category}</span>}
                </button>
                <Preview p={p} hidden={p.id !== openId} />
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>

      <style>{`
        .px { border: 1px solid var(--border); background: var(--bg-card); }
        /* Slightly lighter greys than the rest of the site, so small text is readable */
        [data-theme="dark"] .px { --text-secondary: #a3a3a3; --text-muted: #858585; }
        .px-bar, .px-folder, .px-item, .px-kicker, .px-links { font-family: var(--font-mono); }
        .px-bar {
          padding: 10px 20px;
          font-size: 0.8rem;
          color: var(--text-secondary);
          background: var(--bg-subtle);
          border-bottom: 1px solid var(--border);
        }
        .px-grid {
          display: grid;
          grid-template-columns: 400px minmax(0, 1fr);
          grid-template-rows: repeat(${projects.length + folders.length}, auto) 1fr;
        }
        .px-folder, .px-item { grid-column: 1; }
        .px-preview {
          grid-column: 2;
          grid-row: 1 / -1;
          border-left: 1px solid var(--border);
        }
        .px-preview[hidden] { display: none; }

        .px-folder {
          display: flex;
          justify-content: space-between;
          padding: 12px 20px;
          font-size: 0.8rem;
          font-weight: 400;
          letter-spacing: 0;
          line-height: 1.6;
          color: var(--text-secondary);
        }
        .px-item + .px-preview + .px-folder { border-top: 1px solid var(--border); }
        .px-folder-featured { color: var(--accent); font-weight: 500; }

        .px-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          width: 100%;
          padding: 17px 20px;
          border: 0;
          border-top: 1px solid var(--border);
          background: none;
          color: var(--text-secondary);
          font-size: 0.86rem;
          line-height: 1.5;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s;
        }
        .px-item:hover { background: var(--bg-subtle); }
        .px-item-featured {
          justify-content: flex-start;
          color: var(--text-primary);
          font-size: 0.88rem;
          font-weight: 500;
        }
        .px-item[aria-expanded="true"] {
          color: var(--text-primary);
          background: color-mix(in srgb, var(--accent) 10%, var(--bg-card));
          box-shadow: inset 3px 0 var(--accent);
        }
        .px-item:focus-visible, .px a:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
        .px-thumb { width: 96px; height: 54px; object-fit: cover; background: #fff; flex: none; }
        .px-value { display: block; font-size: 1rem; color: var(--accent); }
        .px-cat { font-size: 0.74rem; font-weight: 400; color: var(--text-muted); white-space: nowrap; }

        .px-image {
          display: block;
          width: 100%;
          height: 300px;
          object-fit: contain;
          background: #fff;
          border-bottom: 1px solid var(--border);
        }
        .px-image-cover { object-fit: cover; }
        .px-body { padding: 24px 28px 28px; }
        .px-kicker { font-size: 0.76rem; color: var(--accent); }
        .px-body h3 { font-size: 1.25rem; line-height: 1.35; margin: 4px 0 8px; }
        .px-summary { font-size: 0.95rem; line-height: 1.65; color: var(--text-secondary); }
        .px-result {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 2px 14px;
          margin: 14px 0 18px;
          font-size: 0.92rem;
          color: var(--text-secondary);
        }
        .px-result strong {
          font-family: var(--font-mono);
          font-size: 1.75rem;
          font-weight: 500;
          line-height: 1.4;
          color: var(--accent);
        }
        .px-foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px 20px; }
        .px-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .px-links { display: flex; flex-wrap: wrap; gap: 6px 20px; font-size: 0.84rem; }
        .px-links a { color: var(--accent); }
        .px-links a:hover { text-decoration: underline; }

        @media ${MOBILE} {
          .px-grid { display: block; }
          .px-preview { border-left: 0; border-top: 1px solid var(--border); }
          .px-image { height: auto; aspect-ratio: 16 / 9; }
          .px-body { padding: 20px; }
          .px-item, .px-folder { padding-left: 16px; padding-right: 16px; }
        }
      `}</style>
    </div>
  );
}

function Preview({ p, hidden }: { p: Project; hidden: boolean }) {
  return (
    <section
      id={`${p.id}-preview`}
      className="px-preview"
      aria-label={`${p.title} preview`}
      hidden={hidden}
    >
      <Image
        src={p.image}
        alt={p.imageAlt}
        width={960}
        height={540}
        className={`px-image ${p.imageFit === "cover" ? "px-image-cover" : ""}`}
      />
      <div className="px-body">
        <p className="px-kicker">{p.featured ? `★ featured · ${p.category}` : p.category}</p>
        <h3>{p.title}</h3>
        <p className="px-summary">{p.summary}</p>
        <p className="px-result">
          <strong>{p.highlight.value}</strong>
          {p.highlight.caption}
        </p>
        <div className="px-foot">
          <div className="px-tags">
            {p.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <div className="px-links">
            {p.caseStudyUrl && <Link href={p.caseStudyUrl}>read the case study →</Link>}
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">live demo ↗</a>
            )}
            {p.downloadUrl && <a href={p.downloadUrl} download>download workbook ↓</a>}
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">github ↗</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
