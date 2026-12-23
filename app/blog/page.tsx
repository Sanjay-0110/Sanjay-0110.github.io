import type { Metadata } from "next";
import BlogList from "@/components/BlogList";
import { blogPostsMeta } from "@/data/blogPosts";
import { blogMeta } from "@/data/siteData";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = [...blogPostsMeta]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({
      ...p,
      dateLabel: new Date(p.date).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }),
    }));

  return (
    <div style={{ paddingTop: 72, paddingBottom: 96 }}>
      <div className="container-wide">
        <header style={{ marginBottom: 32 }}>
          <p className="label" style={{ marginBottom: 12, color: "var(--accent)" }}>
            // blog
          </p>
          <h1 style={{ fontSize: "1.8rem" }}>Writing</h1>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginTop: 14 }}>
            {blogMeta.description}
          </p>
        </header>

        <BlogList posts={posts} />
      </div>
    </div>
  );
}
