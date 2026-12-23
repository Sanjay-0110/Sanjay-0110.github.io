// data/blogPosts.ts
// Blog posts are hosted externally (Substack / Medium); this lists them on /blog.
// The page sorts them by date, newest first, and builds the filters from `category`.

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string; // the published date, YYYY-MM-DD
  category: "technical" | "personal";
  summary: string;
  readingTime: string; // e.g. "5 min read"
  site: string; // where it is published, e.g. "Medium"
  externalUrl: string;
  image?: string; // optional cover, 16:9, e.g. 1280×720
}

export const blogPostsMeta: BlogPostMeta[] = [
  {
    slug: "monte-carlo-simulation-python",
    title: "From Casino to Code: Understanding Monte Carlo Simulation in Python",
    date: "2026-04-28",
    category: "technical",
    summary: "Throw enough random points at a problem and the answer appears. I estimate π this way, then explain why the noise settles down.",
    readingTime: "6 min read",
    site: "Medium",
    externalUrl: "https://medium.com/@sanjaykeerthi1415/from-casino-to-code-understanding-monte-carlo-simulation-in-python-70328151ae47",
    image: "/blog/cover-monte-carlo.webp",
  },
  {
    slug: "the-b-side-of-brilliance",
    title: "The B-Side of Brilliance: Understanding the Unseen",
    date: "2024-06-16",
    category: "personal",
    summary: "The struggles, doubts, and quiet work that never make the highlight reel.",
    readingTime: "4 min read",
    site: "Substack",
    externalUrl: "https://sjai58066.substack.com/p/the-b-side-of-brilliance-understanding",
    image: "/blog/cover-b-side.webp",
  },
  {
    slug: "lonely-nights-and-fighting-souls",
    title: "Lonely Nights and Fighting Souls",
    date: "2024-02-05",
    category: "personal",
    summary: "A personal essay on solitude, resilience, and what it means to keep going.",
    readingTime: "3 min read",
    site: "Substack",
    externalUrl: "https://sjai58066.substack.com/p/lonely-nights-and-fighting-souls",
    image: "/blog/cover-lonely-nights.webp",
  },
];
