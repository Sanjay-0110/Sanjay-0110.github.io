import Link from "next/link";
import { skills, tools, type Skill, type SkillEvidence } from "@/data/siteData";

function evidenceHref(e: SkillEvidence) {
  if (e.href) return e.href;
  return e.ref?.startsWith("exp-") ? `/experience#${e.ref}` : `/projects#${e.ref}`;
}

function SkillLink({ skill }: { skill: Skill }) {
  const main = typeof skill.usedIn === "string" ? undefined : skill.usedIn[0];
  const label = main ? main.label : String(skill.usedIn);
  const body = (
    <>
      <span className="sk-name">{skill.short ?? skill.name}</span>{" "}
      <span className="sk-ev">{label}</span>
    </>
  );
  return main?.href ? (
    <a className="sk-link" href={main.href} target="_blank" rel="noopener noreferrer">{body}</a>
  ) : (
    <Link className="sk-link" href={main ? evidenceHref(main) : "/projects"}>{body}</Link>
  );
}

// Desktop: three cards, each skill beside the work that shows it.
// Phone: the same links as a compact set of chips.
export default function Skills() {
  return (
    <section>
      <div className="home-head">
        <h2>// skills<span className="sk-wide">, and where I used them</span></h2>
        <span className="sk-hint">tap to see where I used it</span>
      </div>

      <div className="sk-grid">
        {skills.map((g, i) => (
          <div key={g.group} className="sk-card">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s.name}><SkillLink skill={s} /></li>
              ))}
            </ul>
            {i === skills.length - 1 && (
              <div className="sk-tools">
                {tools.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        .sk-hint { display: none; }
        .sk-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        .sk-card { padding: 18px 20px; background: var(--bg-card); border: 1px solid var(--border); }
        .sk-card h3 { font-size: 0.84rem; font-weight: 400; color: var(--text-muted); margin-bottom: 8px; }
        .sk-card ul { list-style: none; }
        .sk-card li + li { border-top: 1px solid var(--border); }
        .sk-link {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 0 12px;
          padding: 6px 0;
          font-family: var(--font-mono);
          font-size: 0.86rem;
        }
        .sk-ev { font-size: 0.8rem; color: var(--accent); }
        .sk-link:hover .sk-ev { text-decoration: underline; }
        .sk-tools { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }

        @media (max-width: 860px) {
          .sk-wide, .sk-card h3, .sk-ev { display: none; }
          .sk-hint { display: inline; font-family: var(--font-mono); font-size: 0.74rem; color: var(--text-muted); }
          .sk-grid { display: flex; flex-wrap: wrap; gap: 8px; }
          .sk-card, .sk-card ul, .sk-card li, .sk-tools { display: contents; }
          .sk-link { padding: 5px 11px; font-size: 0.8rem; border: 1px solid var(--border-hover); }
          .sk-tools .tag { padding: 5px 11px; font-size: 0.8rem; line-height: 1.7; }
        }
      `}</style>
    </section>
  );
}
