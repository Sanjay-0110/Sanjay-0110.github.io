// data/siteData.ts
// ─── Edit this file to update all site content ───────────────────────────────

export const profile = {
  name: "Sanjay",
  fullName: "Sanjay Keerthi",
  role: "Data Scientist",
  tagline: "Turning messy data into clear decisions.",
  bio: "I build forecasting and computer vision models. Most recently I studied why medical imaging models fail when they move between hospitals.",
  location: "Manchester, England",
  email: "sjai58066@gmail.com",
  avatarUrl: "/sanjay.jpg",
  cvUrl: "/cv.pdf",
  availableForWork: true,
  availability: "open to data scientist & ML roles · UK",
};

export const navigation = [
  { label: "home", href: "/" },
  { label: "experience", href: "/experience" },
  { label: "projects", href: "/projects" },
  { label: "research", href: "/research" },
  { label: "blog", href: "/blog" },
  // Hidden for now. To bring it back, uncomment this line and remove `robots`
  // from app/principles/page.tsx.
  // { label: "principles", href: "/principles" },
  // Jumps to the contact box on the home page. The old /contact page still exists
  // but is hidden: to use it again, change this to "/contact" and remove `robots`
  // from app/contact/page.tsx.
  { label: "contact", href: "/#contact" },
];

export const social = [
  { label: "GitHub", href: "https://github.com/sanjay-0110", icon: "github", username: "@sanjay-0110" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sanjayk1415/", icon: "linkedin", username: "@sanjayk1415" },
  { label: "Twitter / X", href: "https://x.com/debugmind", icon: "twitter", username: "@debugmind" },
  { label: "Email", href: "mailto:sjai58066@gmail.com", icon: "mail", username: "sjai58066@gmail.com" },
];

// Experience page (git history). Education is the main branch: the first entry
// sits at the top, the others below the jobs. Each job is a branch.
export const education = [
  {
    id: "edu-msc",
    degree: "MSc Data Science",
    school: "The University of Manchester",
    period: "Sep 2025 – Sep 2026",
    award: "Merit",
    note: "",
  },
  {
    id: "edu-be",
    degree: "BE Computer Science",
    school: "Panimalar Engineering College",
    period: "Aug 2021 – May 2025",
    award: "",
    note: "CGPA 8.58 / 10",
  },
];

export const experience = [
  {
    id: "exp-1", // used by the skill links on the home page
    company: "VCodez",
    role: "Data Scientist Intern",
    period: "Jan 2025 – Jul 2025",
    duration: "7 months",
    location: "Remote",
    description:
      "Built Airflow pipelines that ingest, clean and check climate data, then LSTM and ARIMA forecasts on top. Audited models for overfitting and data leakage before anyone relied on them.",
    results: [
      { value: "10M+", label: "rows of climate data" },
      { value: "6+ hours", label: "saved every sprint" },
      { value: "91%", label: "forecast accuracy" },
    ],
    tags: ["Python", "Airflow", "PyTorch", "TensorFlow", "LSTM", "ARIMA"],
  },
  {
    id: "exp-2",
    company: "PrepInsta",
    role: "Data Analytics Intern",
    period: "Jun 2024 – Oct 2024",
    duration: "5 months",
    location: "Remote",
    description:
      "Analysed campaign-spend data to find quality issues, improved models trained on imbalanced classes, and sped up reporting with Python and Tableau.",
    results: [
      { value: "+15%", label: "F1-score" },
      { value: "−25%", label: "reporting time" },
      { value: "team of 4", label: "on model validation" },
    ],
    tags: ["Python", "SQL", "Tableau", "EDA"],
  },
  {
    id: "exp-3",
    company: "InternSavvy",
    role: "Data Analyst Intern",
    period: "Aug 2023 – Sep 2023",
    duration: "2 months",
    location: "Remote",
    description:
      "Studied customer behaviour to sharpen marketing, predicted school enrolment, and built Python and SQL dashboards.",
    results: [
      { value: "+15%", label: "campaign ROI" },
      { value: "92%", label: "enrolment model accuracy" },
      { value: "−20%", label: "report prep time" },
    ],
    tags: ["Python", "SQL", "Machine learning"],
  },
];

// Projects page (file explorer). `featured: true` pins a project in the
// featured/ folder; the rest go in more/. Order here is the order on the page,
// and the first featured project is the one open by default.
export type Project = {
  id: string; // used by the skill links on the home page, e.g. /projects#proj-3
  title: string;
  category: string;
  highlight: { value: string; caption: string }; // the big green result
  summary: string;
  tags: string[];
  image: string; // 16:9, e.g. 1280×720
  imageAlt: string;
  featured: boolean;
  caseStudyUrl?: string;
  githubUrl?: string;
  downloadUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "proj-dissertation",
    title: "Domain-Robust Polyp Detection",
    category: "computer vision",
    highlight: { value: "−45%", caption: "Dice score lost on an unseen hospital" },
    summary:
      "Why does a polyp-detection model fail at a new hospital? For my MSc dissertation I tested whether scanner colour was the cause, but correcting it barely helped. Compressing only the middle layers held up better.",
    tags: ["PyTorch", "Segmentation", "HPC"],
    image: "/projects/cover-polyp.webp",
    imageAlt: "Two endoscope views: the model scores 0.72 Dice on its training hospital and 0.40 on a new one",
    featured: true,
    caseStudyUrl: "/research/polyp-detection",
    githubUrl: "https://github.com/Sanjay-0110/Final-Dissertation",
  },
  {
    id: "proj-10",
    title: "Global Retail Price Analysis",
    category: "data analysis",
    highlight: { value: "2,000 prices", caption: "cleaned across 20 currencies" },
    summary:
      "Found and logged 14 data issues in crowdsourced grocery prices, then built a formula-only Excel dashboard.",
    tags: ["Excel", "Data cleaning", "Dashboards"],
    image: "/projects/cover-retail.webp",
    imageAlt: "A grocery receipt counting 2,000 prices by currency, led by EUR with 994 and USD with 407",
    featured: true,
    downloadUrl: "/files/retail-prices-excel-project.xlsx",
  },
  {
    id: "proj-8",
    title: "FIFA World Cup 2026 Simulator",
    category: "simulation",
    highlight: { value: "48 teams", caption: "simulated from groups to final" },
    summary:
      "Plays out the whole tournament thousands of times with ELO ratings and Poisson scores to estimate who wins.",
    tags: ["Python", "Monte Carlo", "Poisson"],
    image: "/projects/cover-fifa.webp",
    imageAlt: "A knockout bracket drawn on a football pitch, narrowing from 48 teams to one champion",
    featured: true,
    githubUrl: "https://github.com/Sanjay-0110/FIFA26",
  },
  {
    id: "proj-1",
    title: "Traffic Flow Forecasting",
    category: "time series",
    highlight: { value: "2 h ahead", caption: "forecast from a 6-hour window" },
    summary:
      "An LSTM that predicts hourly traffic between Minneapolis and St Paul from past volume, weather and time.",
    tags: ["TensorFlow", "LSTM", "Streamlit"],
    image: "/projects/cover-traffic.webp",
    imageAlt: "Average hourly traffic: weekdays peak at 7 am and 4 pm, weekends rise to one broad midday peak",
    featured: false,
    githubUrl: "https://github.com/Sanjay-0110/Traffic_Prediction_Project",
  },
  {
    id: "proj-9",
    title: "Tamil Nadu 2026 Election",
    category: "data analysis",
    highlight: { value: "234 seats", caption: "compared with the 2021 result" },
    summary:
      "Scraped official results to see which seats changed hands since 2021.",
    tags: ["Python", "Web scraping", "Pandas"],
    image: "/projects/cover-election.webp",
    imageAlt: "The 234 seats won in 2026, drawn as an assembly: TVK 108, DMK 59, AIADMK 47, others 20",
    featured: false,
    githubUrl: "https://github.com/Sanjay-0110/TN26-ELECTION",
  },
  {
    id: "proj-2",
    title: "S&P 500 Direction Model",
    category: "machine learning",
    highlight: { value: "Up or down?", caption: "next-day S&P 500 direction" },
    summary:
      "A random forest that predicts market direction, scored on precision.",
    tags: ["scikit-learn", "Random forest", "Pandas"],
    image: "/projects/cover-stocks.webp",
    imageAlt: "Daily S&P 500 prices to 13 June 2024, with a question mark over the next day",
    featured: false,
    githubUrl: "https://github.com/Sanjay-0110/StockMarket-Prediction",
  },
  {
    id: "proj-3",
    title: "Number Plate Reader",
    category: "computer vision",
    highlight: { value: "Image → voice", caption: "reads a licence plate aloud" },
    summary:
      "Finds the plate in a photo, reads the characters and speaks them.",
    tags: ["OpenCV", "CNN", "TensorFlow"],
    image: "/projects/cover-plate.webp",
    imageAlt: "A number plate with each character boxed, turned into a sound wave",
    featured: false,
    githubUrl: "https://github.com/Sanjay-0110/mini_project",
  },
];

// Skills shown on the home page. Each one points to where it was used:
// `ref` is a project or experience id from above, `href` an external link.
// The first `usedIn` entry is the one the home page links to. `short` is an optional
// shorter name for the home page.
// Only list a skill here if you can point to real work for it.
export type SkillEvidence = { label: string; ref?: string; href?: string };
export type Skill = { name: string; short?: string; usedIn: SkillEvidence[] | string };

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "ml & deep learning",
    items: [
      { name: "PyTorch", usedIn: [{ label: "dissertation", ref: "proj-dissertation" }, { label: "vcodez", ref: "exp-1" }] },
      { name: "TensorFlow / Keras", usedIn: [{ label: "traffic lstm", ref: "proj-1" }, { label: "number plate cnn", ref: "proj-3" }] },
      { name: "scikit-learn", usedIn: [{ label: "stock prices", ref: "proj-2" }, { label: "traffic lstm", ref: "proj-1" }] },
      { name: "Computer vision", usedIn: [{ label: "dissertation", ref: "proj-dissertation" }, { label: "number plate cnn", ref: "proj-3" }] },
      { name: "Time-series forecasting", short: "Time series", usedIn: [{ label: "traffic lstm", ref: "proj-1" }, { label: "vcodez", ref: "exp-1" }] },
    ],
  },
  {
    group: "data & pipelines",
    items: [
      { name: "Python", usedIn: "every project" },
      { name: "SQL", usedIn: [{ label: "prepinsta", ref: "exp-2" }, { label: "internsavvy", ref: "exp-3" }] },
      { name: "Pandas / NumPy", usedIn: [{ label: "traffic lstm", ref: "proj-1" }, { label: "stock prices", ref: "proj-2" }] },
      { name: "Airflow", usedIn: [{ label: "vcodez", ref: "exp-1" }] },
      { name: "Excel (Tables, COUNTIFS, dashboards)", short: "Excel", usedIn: [{ label: "retail prices", ref: "proj-10" }] },
    ],
  },
  {
    group: "stats & methods",
    items: [
      { name: "Monte Carlo simulation", usedIn: [{ label: "fifa 26", ref: "proj-8" }, { label: "blog post", href: "https://medium.com/@sanjaykeerthi1415/from-casino-to-code-understanding-monte-carlo-simulation-in-python-70328151ae47" }] },
      { name: "Model validation & leakage checks", short: "Model validation", usedIn: [{ label: "dissertation", ref: "proj-dissertation" }, { label: "vcodez", ref: "exp-1" }, { label: "prepinsta", ref: "exp-2" }] },
      { name: "Imbalanced classification", short: "Imbalanced classes", usedIn: [{ label: "prepinsta", ref: "exp-2" }, { label: "internsavvy", ref: "exp-3" }] },
    ],
  },
];

export const tools = ["Git", "Docker", "Tableau", "Streamlit", "Linux / SLURM (HPC)"];

export const principles = [
  {
    id: "p-1",
    index: "01",
    title: "Reproducibility is not optional",
    body: "Every analysis should be a function: given the same inputs, it produces the same outputs. Version control data, environments, and random seeds. If a colleague cannot reproduce your result independently, the result does not exist.",
  },
  {
    id: "p-2",
    index: "02",
    title: "Simpler models ship and survive",
    body: "A logistic regression that goes live and gets maintained beats a transformer that never clears code review. Optimise for comprehensibility first; add complexity only when simpler approaches have demonstrably failed.",
  },
  {
    id: "p-3",
    index: "03",
    title: "Metrics are hypotheses, not ground truth",
    body: "Every metric encodes a judgement about what matters. Interrogate your loss functions. Question your evaluation sets. The model that maximises your metric may be solving the wrong problem entirely.",
  },
  {
    id: "p-4",
    index: "04",
    title: "Writing is thinking",
    body: "If you cannot explain a model decision in plain language, you do not understand it yet. Write the README before the code. Document assumptions, not just implementation.",
  },
  {
    id: "p-5",
    index: "05",
    title: "Slow down on data preparation",
    body: "Ninety percent of modelling errors originate in data handling: leakage, silent null handling, misaligned timestamps, distribution shift. Invest time here before tuning hyperparameters.",
  },
  {
    id: "p-6",
    index: "06",
    title: "Disagree in writing, commit in code",
    body: "Technical disagreements belong in pull request comments and design docs, not in passive implementation choices. State your concern clearly, give the team a chance to respond, then align and execute together.",
  },
];

export const blogMeta = {
  description:
    "Occasional writing on machine learning, data engineering, and working with uncertainty.",
};
