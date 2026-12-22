import type { Metadata } from "next";
import CareerGraph from "@/components/CareerGraph";
import HashHighlight from "@/components/HashHighlight";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <div style={{ paddingTop: 72, paddingBottom: 96 }}>
      <div className="container-wide">
        <HashHighlight />

        <header style={{ marginBottom: 32 }}>
          <p className="label" style={{ marginBottom: 12, color: "var(--accent)" }}>
            // experience
          </p>
          <h1 style={{ fontSize: "1.8rem" }}>Experience &amp; Education</h1>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginTop: 14 }}>
            My career as a git history. Education is the main branch; each internship branches off
            and merges back.
          </p>
        </header>

        <CareerGraph />
      </div>
    </div>
  );
}
