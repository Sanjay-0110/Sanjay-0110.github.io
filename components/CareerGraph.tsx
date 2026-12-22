import type { CSSProperties } from "react";
import { education, experience } from "@/data/siteData";

const BRANCH_COLORS = ["var(--accent-blue)", "var(--accent-orange)", "var(--accent-purple)"];

type Degree = (typeof education)[number];
type Job = (typeof experience)[number];

// Work history drawn as a git graph: education is the main branch, and each
// job branches off and merges back. Every row draws its own piece of the
// graph, so the lines always match the height of the card beside them.
export default function CareerGraph() {
  const [latest, ...earlier] = education;

  return (
    <div className="cg">
      <div className="cg-bar">
        <span>$ git log --graph career</span>
        <span className="cg-legend" aria-hidden="true">
          <span className="cg-work">● work</span>
          <span className="cg-edu">● education</span>
        </span>
      </div>

      <ol className="cg-list">
        {latest && <DegreeRow d={latest} position="first" />}
        {experience.map((job, i) => (
          <JobRow key={job.id} job={job} color={BRANCH_COLORS[i % BRANCH_COLORS.length]} />
        ))}
        {earlier.map((d, i) => (
          <DegreeRow key={d.id} d={d} position={i === earlier.length - 1 ? "last" : "middle"} />
        ))}
      </ol>

      <style>{`
        .cg {
          --main: 40px;    /* x of the education line */
          --branch: 90px;  /* x of the job lines */
          --gutter: 130px; /* where the cards start */
          --curve: 54px;
          border: 1px solid var(--border);
          background: var(--bg-card);
        }
        /* Same lighter greys as the projects page, so small text is readable */
        [data-theme="dark"] .cg { --text-secondary: #a3a3a3; --text-muted: #858585; }
        .cg-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 2px 20px;
          padding: 10px 20px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-secondary);
          background: var(--bg-subtle);
          border-bottom: 1px solid var(--border);
        }
        .cg-legend { display: flex; gap: 20px; }
        .cg-work { color: var(--accent-blue); }
        .cg-edu { color: var(--accent); }
        .cg-list { list-style: none; margin: 0; padding: 28px 24px 28px 0; }
        .cg-row { position: relative; padding-left: var(--gutter); }

        /* ── Graph ── */
        .cg-line, .cg-side, .cg-dot, .cg-curve { position: absolute; }
        .cg-line {
          left: var(--main);
          top: 0;
          bottom: 0;
          width: 3px;
          margin-left: -1.5px;
          background: var(--accent);
        }
        .cg-first .cg-line { top: 24px; }
        .cg-last .cg-line { bottom: auto; height: 24px; }
        .cg-side {
          left: var(--branch);
          top: calc(8px + var(--curve));
          bottom: calc(8px + var(--curve));
          width: 3px;
          margin-left: -1.5px;
          background: var(--c);
        }
        .cg-curve {
          left: var(--main);
          width: calc(var(--branch) - var(--main));
          height: var(--curve);
          overflow: visible;
          fill: none;
          stroke: var(--c);
          stroke-width: 3;
        }
        .cg-curve path { vector-effect: non-scaling-stroke; }
        .cg-curve-out { top: 8px; }
        .cg-curve-in { bottom: 8px; }
        .cg-dot {
          left: var(--main);
          width: 16px;
          height: 16px;
          border: 4px solid var(--accent);
          border-radius: 50%;
          background: var(--bg-card);
          transform: translate(-50%, -50%);
        }
        .cg-dot-out { top: 8px; }
        .cg-dot-in { bottom: 8px; transform: translate(-50%, 50%); }
        .cg-dot-job { left: var(--branch); top: calc(8px + var(--curve)); width: 20px; height: 20px; border-color: var(--c); }
        .cg-dot-degree { top: 24px; width: 24px; height: 24px; }

        /* ── Degrees ── */
        .cg-degree { padding-top: 10px; padding-bottom: 22px; }
        .cg-last { padding-bottom: 0; }
        .cg-degree-body {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 2px 20px;
          align-items: baseline;
          padding-right: 24px;
        }
        .cg-degree-name { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 14px; }
        .cg h2 { font-size: 1.1rem; line-height: 1.5; }
        .cg-school { font-size: 0.95rem; color: var(--text-secondary); }
        .cg-award {
          padding: 1px 10px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 500;
          color: var(--accent);
          border: 1px solid var(--accent);
          border-radius: 99px;
          background: color-mix(in srgb, var(--accent) 10%, var(--bg-card));
        }
        .cg-period { font-family: var(--font-mono); font-size: 0.88rem; color: var(--text-primary); white-space: nowrap; }
        .cg-small { font-family: var(--font-mono); font-size: 0.84rem; color: var(--text-muted); }

        /* ── Jobs ── */
        .cg-job { padding-top: 14px; padding-bottom: 14px; }
        .cg-card {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 16px 40px;
          padding: 20px 24px;
          background: var(--bg-subtle);
          border: 1px solid var(--border);
          border-left: 4px solid var(--c);
        }
        .cg-company { font-family: var(--font-mono); font-size: 0.9rem; font-weight: 500; color: var(--c); }
        .cg-company .cg-small { margin-left: 12px; font-weight: 400; }
        .cg-when { text-align: right; }
        .cg-when > * { display: block; }
        .cg-desc { font-size: 0.95rem; line-height: 1.65; color: var(--text-secondary); }
        .cg-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
        .cg-results { display: grid; gap: 6px; align-content: start; }
        .cg-results > div {
          display: grid;
          grid-template-columns: 112px minmax(0, 1fr);
          gap: 14px;
          align-items: baseline;
          padding: 4px 10px;
          background: color-mix(in srgb, var(--c) 7%, transparent);
        }
        .cg-results dt { font-size: 0.86rem; color: var(--text-secondary); }
        .cg-results dd {
          order: -1;
          font-family: var(--font-mono);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--c);
          text-align: right;
          white-space: nowrap;
        }

        @media (max-width: 860px) {
          .cg { --main: 18px; --branch: 32px; --gutter: 46px; --curve: 40px; }
          .cg-list { padding: 20px 14px 24px 0; }
          .cg-dot { width: 12px; height: 12px; border-width: 3px; }
          .cg-dot-job { width: 14px; height: 14px; }
          .cg-dot-degree { width: 18px; height: 18px; }
          .cg-degree-body, .cg-card { grid-template-columns: minmax(0, 1fr); }
          .cg-degree-body { padding-right: 0; }
          .cg-card { gap: 12px; padding: 16px; }
          .cg-when { text-align: left; margin-top: -10px; }
          .cg-when > * { display: inline; font-size: 0.8rem; color: var(--text-muted); }
          .cg-when .cg-small::before { content: "· "; }
          .cg-results { grid-row: 3; }
          .cg-results > div { grid-template-columns: 100px minmax(0, 1fr); gap: 12px; }
          .cg-results dd { text-align: left; }
        }
      `}</style>
    </div>
  );
}

function DegreeRow({ d, position }: { d: Degree; position: "first" | "middle" | "last" }) {
  return (
    <li id={d.id} className={`cg-row cg-degree cg-${position}`}>
      <span className="cg-line" aria-hidden="true" />
      <span className="cg-dot cg-dot-degree" aria-hidden="true" />
      <div className="cg-degree-body">
        <div className="cg-degree-name">
          <h2>{d.degree}</h2>
          {d.award && <span className="cg-award">{d.award}</span>}
          <span className="cg-school">{d.school}</span>
        </div>
        <span className="cg-period">{d.period}</span>
        {d.note && <span className="cg-small">{d.note}</span>}
      </div>
    </li>
  );
}

function JobRow({ job, color }: { job: Job; color: string }) {
  return (
    <li className="cg-row cg-job" style={{ "--c": color } as CSSProperties}>
      <div aria-hidden="true">
        <span className="cg-line" />
        <svg className="cg-curve cg-curve-out" viewBox="0 0 10 10" preserveAspectRatio="none">
          <path d="M0 0C0 6 10 4 10 10" />
        </svg>
        <span className="cg-side" />
        <svg className="cg-curve cg-curve-in" viewBox="0 0 10 10" preserveAspectRatio="none">
          <path d="M10 0C10 6 0 4 0 10" />
        </svg>
        <span className="cg-dot cg-dot-out" />
        <span className="cg-dot cg-dot-in" />
        <span className="cg-dot cg-dot-job" />
      </div>

      <article id={job.id} className="cg-card">
        <div>
          <h2>{job.role}</h2>
          <p className="cg-company">
            {job.company}
            <span className="cg-small">{job.location.toLowerCase()}</span>
          </p>
        </div>
        <p className="cg-when">
          <span className="cg-period">{job.period}</span>{" "}
          <span className="cg-small">{job.duration}</span>
        </p>
        <div>
          <p className="cg-desc">{job.description}</p>
          <div className="cg-tags">
            {job.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
        <dl className="cg-results">
          {job.results.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </li>
  );
}
