import type { Metadata } from "next";
import ProjectExplorer from "@/components/ProjectExplorer";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div style={{ paddingTop: 72, paddingBottom: 96 }}>
      <div className="container-wide">
        <header style={{ marginBottom: 32 }}>
          <p className="label" style={{ marginBottom: 12, color: "var(--accent)" }}>
            // projects
          </p>
          <h1 style={{ fontSize: "1.8rem" }}>Selected Work</h1>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginTop: 14 }}>
            My strongest work is pinned at the top. Pick any project to preview it.
          </p>
        </header>

        <ProjectExplorer />
      </div>
    </div>
  );
}
