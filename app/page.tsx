import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Skills from "@/components/Skills";
import { education, profile, projects, social } from "@/data/siteData";

export const metadata: Metadata = {
  title: `${profile.fullName} — ${profile.role}`,
};

export default function HomePage() {
  const degree = education[0];
  const bestWork = projects.filter((p) => p.featured).slice(0, 3);
  const github = social.find((s) => s.icon === "github");
  const linkedin = social.find((s) => s.icon === "linkedin");

  const facts = [
    { label: "role", value: profile.role },
    { label: "degree", value: [degree.degree, degree.award].filter(Boolean).join(", "), accent: true },
    { label: "from", value: degree.school.replace(/^The University/, "Uni") },
    { label: "based in", value: profile.location },
  ];

  return (
    <div className="home container-wide">
      {/* ── Intro ── */}
      <section className="home-intro">
        <div>
          {profile.availableForWork && (
            <p className="home-pill fade-up fade-up-1">{profile.availability}</p>
          )}
          <div className="home-title fade-up fade-up-2">
            <Image className="home-avatar" src={profile.avatarUrl} alt="" width={84} height={84} />
            <h1>{profile.fullName}</h1>
          </div>
          <p className="home-tagline fade-up fade-up-3">{profile.tagline}</p>
          <p className="home-bio fade-up fade-up-4">{profile.bio}</p>
          <p className="home-facts-short fade-up fade-up-4">
            {facts[1].value} · {profile.location.split(",")[0]}
          </p>
          <div className="home-actions fade-up fade-up-5">
            <Link className="home-btn home-btn-main" href="/projects">view projects →</Link>
            <a className="home-btn" href={profile.cvUrl} download>download cv ↓</a>
            <span className="home-social">
              {github && <a href={github.href} target="_blank" rel="noopener noreferrer">github ↗</a>}
              {linkedin && <a href={linkedin.href} target="_blank" rel="noopener noreferrer">linkedin ↗</a>}
            </span>
          </div>
        </div>

        <div className="home-whoami">
          <p>$ whoami</p>
          <Image src={profile.avatarUrl} alt={profile.fullName} width={400} height={400} priority />
          <dl>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd className={f.accent ? "accent" : undefined}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Best work: the `featured` projects in siteData ── */}
      <section>
        <div className="home-head">
          <h2>// best work</h2>
          <Link href="/projects">see all {projects.length}<span className="home-wide"> projects</span> →</Link>
        </div>
        <div className="home-work">
          {bestWork.map((p) => (
            <Link key={p.id} className="home-card" href={p.caseStudyUrl ?? `/projects#${p.id}`}>
              <Image src={p.image} alt={p.imageAlt} width={1280} height={720} />
              <div>
                <h3>{p.title}</h3>
                <p className="home-value">{p.highlight.value}</p>
                <p className="home-caption">{p.highlight.caption}</p>
                <p className="home-more">{p.caseStudyUrl ? "case study" : "view project"} →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Skills />

      {/* ── Contact ── */}
      <section id="contact" className="home-hire">
        <div>
          <h2>{profile.availableForWork ? "Hiring for a data role?" : "Get in touch"}</h2>
          {profile.availableForWork && (
            <p>I am in {profile.location.split(",")[0]} and open to work across the UK.</p>
          )}
          <a className="home-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div className="home-actions">
          <a className="home-btn home-btn-main" href={`mailto:${profile.email}`}>email me →</a>
          {linkedin && (
            <a className="home-btn" href={linkedin.href} target="_blank" rel="noopener noreferrer">linkedin ↗</a>
          )}
        </div>
      </section>

      <style>{`
        .home { display: grid; grid-template-columns: minmax(0, 1fr); gap: 72px; padding-top: 56px; padding-bottom: 32px; }
        /* Same lighter greys as the projects and experience pages */
        [data-theme="dark"] .home { --text-secondary: #a3a3a3; --text-muted: #858585; }

        /* ── Intro ── */
        .home-intro { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 64px; align-items: center; }
        .home-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 3px 14px 3px 12px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--accent);
          border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          border-radius: 99px;
          background: color-mix(in srgb, var(--accent) 8%, transparent);
        }
        .home-pill::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); }
        .home-title { display: flex; align-items: center; gap: 16px; margin: 22px 0 12px; }
        .home h1 { font-size: clamp(2.3rem, 5.2vw, 3.6rem); font-weight: 600; line-height: 1.1; }
        .home-avatar { display: none; }
        .home-tagline { font-family: var(--font-mono); font-size: 1.35rem; font-weight: 500; line-height: 1.4; color: var(--accent); }
        .home-bio { max-width: 560px; margin-top: 16px; font-size: 1.12rem; color: var(--text-secondary); }
        .home-facts-short { display: none; }
        .home-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
        .home-intro .home-actions { margin-top: 30px; }
        .home-btn {
          padding: 9px 20px;
          font-family: var(--font-mono);
          font-size: 0.9rem;
          font-weight: 500;
          white-space: nowrap;
          border: 1px solid var(--border-hover);
          border-radius: 99px;
          transition: border-color 0.15s, opacity 0.15s;
        }
        .home-btn:hover { border-color: var(--accent); }
        .home-btn-main { color: var(--bg); background: var(--accent); border-color: var(--accent); font-weight: 600; }
        .home-btn-main:hover { color: var(--bg); opacity: 0.85; }
        .home-social { display: flex; gap: 20px; margin-left: 8px; font-family: var(--font-mono); font-size: 0.86rem; color: var(--text-secondary); }
        .home-whoami { border: 1px solid var(--border); background: var(--bg-card); font-family: var(--font-mono); }
        .home-whoami > p { padding: 6px 16px; font-size: 0.8rem; color: var(--text-secondary); background: var(--bg-subtle); border-bottom: 1px solid var(--border); }
        .home-whoami img { display: block; width: 100%; height: auto; aspect-ratio: 7 / 6; object-fit: cover; }
        .home-whoami dl { padding: 12px 16px 14px; }
        .home-whoami dl > div { display: grid; grid-template-columns: 82px minmax(0, 1fr); align-items: baseline; }
        .home-whoami dt { font-size: 0.8rem; color: var(--text-muted); }
        .home-whoami dd { font-size: 0.84rem; font-weight: 500; }

        /* ── Best work ── */
        .home-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-bottom: 14px; font-family: var(--font-mono); font-size: 0.88rem; }
        .home-head h2 { font-size: 0.84rem; font-weight: 400; letter-spacing: 0; color: var(--accent); }
        .home-work { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        .home-card { display: block; background: var(--bg-card); border: 1px solid var(--border); transition: border-color 0.15s; }
        .home-card:hover { color: inherit; border-color: var(--accent); }
        .home-card img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; }
        .home-card > div { padding: 18px 20px 16px; }
        .home-card h3 { font-size: 1rem; line-height: 1.4; }
        .home-value { margin-top: 8px; font-family: var(--font-mono); font-size: 1.55rem; font-weight: 600; line-height: 1.4; color: var(--accent); }
        .home-caption { font-size: 0.94rem; line-height: 1.5; color: var(--text-secondary); }
        .home-more { margin-top: 10px; font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary); }
        .home-card:hover .home-more { color: var(--accent); }

        /* ── Contact ── */
        .home-hire {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 16px 32px;
          padding: 26px 32px;
          border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          background: color-mix(in srgb, var(--accent) 8%, transparent);
        }
        .home-hire h2 { font-size: 1.2rem; }
        .home-hire p { margin-top: 4px; color: var(--text-secondary); }
        .home-email { display: inline-block; margin-top: 6px; font-family: var(--font-mono); font-size: 0.92rem; font-weight: 500; color: var(--accent); }
        .home-email:hover { text-decoration: underline; }

        @media (max-width: 860px) {
          .home { gap: 48px; padding-top: 28px; }
          .home-intro { grid-template-columns: minmax(0, 1fr); }
          .home-whoami, .home-wide, .home-social { display: none; }
          .home-pill { font-size: 0.74rem; }
          .home-avatar { display: block; flex: none; border-radius: 50%; object-fit: cover; }
          .home h1 { font-size: 1.75rem; line-height: 1.2; }
          .home-tagline { font-size: 1.12rem; }
          .home-bio { margin-top: 10px; font-size: 1rem; }
          .home-facts-short { display: block; margin-top: 10px; font-family: var(--font-mono); font-size: 0.82rem; font-weight: 500; }
          .home-intro .home-actions { margin-top: 20px; }
          .home-btn { padding: 9px 17px; font-size: 0.86rem; }
          /* First project large, the others as compact rows */
          .home-work { grid-template-columns: minmax(0, 1fr); gap: 12px; }
          .home-card:not(:first-child) { display: grid; grid-template-columns: 120px minmax(0, 1fr); }
          .home-card:not(:first-child) img { height: 100%; aspect-ratio: auto; min-height: 92px; }
          .home-card:not(:first-child) > div { padding: 12px 14px; }
          .home-card:not(:first-child) h3 { font-size: 0.88rem; }
          .home-card:not(:first-child) .home-value { margin-top: 4px; font-size: 1.05rem; }
          .home-card:not(:first-child) .home-caption, .home-more { display: none; }
          .home-hire { padding: 20px 18px; }
        }
      `}</style>
    </div>
  );
}
