// data/siteData.ts
// ─── Edit this file to update all site content ───────────────────────────────

export const profile = {
  name: "Sanjay",
  fullName: "Sanjay Keerthi",
  role: "Data Scientist",
  tagline: "Turning messy data into clear decisions.",
  bio: "MSc Data Science (University of Manchester). I build forecasting and computer vision models, most recently studying why medical imaging models fail when moved between hospitals.",
  location: "Manchester, England",
  email: "sjai58066@gmail.com",
  avatarUrl: "/sanjay.jpg",
  cvUrl: "/cv.pdf",
  availableForWork: true,
  availability: "open to data scientist & ML roles · UK",
  education: "MSc Data Science, University of Manchester (2025–2026)",
};

export const navigation = [
  { label: "home", href: "/" },
  { label: "experience", href: "/experience" },
  { label: "projects", href: "/projects" },
  { label: "research", href: "/research" },
  { label: "blog", href: "/blog" },
  { label: "principles", href: "/principles" },
  { label: "contact", href: "/contact" },
];

export const social = [
  { label: "GitHub", href: "https://github.com/sanjay-0110", icon: "github", username: "@sanjay-0110" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sanjayk1415/", icon: "linkedin", username: "@sanjayk1415" },
  { label: "Twitter / X", href: "https://x.com/debugmind", icon: "twitter", username: "@debugmind" },
  { label: "Email", href: "mailto:sjai58066@gmail.com", icon: "mail", username: "sjai58066@gmail.com" },
];

export const experience = [
  {
    id: "exp-1",
    company: "VCodez",
    role: "Data Scientist Intern",
    period: "Jan 2025 – Jul 2025",
    location: "Remote",
    description:
      "Built automated data ingestion, cleaning, and quality-validation pipelines in Airflow for 10M+ row climate-monitoring datasets, cutting 6+ hours of manual processing per sprint. Validated PyTorch and TensorFlow model outputs before they informed decisions, auditing for overfitting and data leakage. Built LSTM and ARIMA forecasting models on the validated pipelines, reaching 91% accuracy.",
    tags: ["Python", "Airflow", "PyTorch", "TensorFlow", "LSTM", "ARIMA"],
  },
  {
    id: "exp-2",
    company: "PrepInsta",
    role: "Data Analytics Intern",
    period: "Jun 2024 – Oct 2024",
    location: "Remote",
    description:
      "Ran exploratory and statistical analysis on customer campaign-spend data to find data quality issues and inform feature engineering. Worked with a team of four on cross-validation strategy for imbalanced classification models, improving F1-score by 15%. Cut reporting turnaround by 25% with Python-based analysis and Tableau dashboards.",
    tags: ["Python", "SQL", "Tableau", "EDA", "Machine Learning"],
  },
  {
    id: "exp-3",
    company: "InternSavvy",
    role: "Data Analyst Intern",
    period: "Aug 2023 – Sep 2023",
    location: "Remote",
    description:
      "Analysed customer behaviour using large datasets to improve targeted marketing, contributing to a 15 % increase in campaign ROI. Built a school enrolment prediction model achieving 92 % accuracy. Developed Python and SQL dashboards that cut report preparation time by 20 %. Gained practical experience handling messy real-world data — dealing with missing values, class imbalance, and feature scaling — building strong intuition for data quality issues before modelling.",
    tags: ["Python", "SQL", "Machine Learning", "Data Visualisation"],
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
  image: string;
  imageAlt: string;
  imageFit?: "cover"; // for photos; charts are shown whole by default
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
    image: "/projects/proj-dissertation.webp",
    imageAlt: "Bar chart: Dice falls from 0.72 on Kvasir-SEG to 0.40 on unseen CVC-ClinicDB, with almost no change from the colour normaliser",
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
    image: "/projects/proj-10.webp",
    imageAlt: "Excel dashboard with KPI cards (2,000 records, average price $4.82), a currency selector, a monthly average price chart and a records-by-currency chart",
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
    image: "/projects/proj-8.webp",
    imageAlt: "Aerial view of a football pitch (photo: Bence Balla-Schottner, Unsplash)",
    imageFit: "cover",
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
    image: "/projects/proj-1.webp",
    imageAlt: "Line chart of actual vs predicted traffic volume over time",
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
    image: "/projects/proj-9.webp",
    imageAlt: "Bar chart of seats won by TVK, broken down by the party that held each seat in 2021",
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
    image: "/projects/proj-2.webp",
    imageAlt: "S&P 500 closing price history used to train the model",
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
    image: "/projects/proj-3.webp",
    imageAlt: "Licence plate with each detected character outlined by a bounding box",
    featured: false,
    githubUrl: "https://github.com/Sanjay-0110/mini_project",
  },
];

// Skills shown on the home page. Each one points to where it was used:
// `ref` is a project or experience id from above, `href` an external link.
// Only list a skill here if you can point to real work for it.
export type SkillEvidence = { label: string; ref?: string; href?: string };
export type Skill = { name: string; usedIn: SkillEvidence[] | string };

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "ml & deep learning",
    items: [
      { name: "PyTorch", usedIn: [{ label: "dissertation", ref: "proj-dissertation" }, { label: "vcodez", ref: "exp-1" }] },
      { name: "TensorFlow / Keras", usedIn: [{ label: "traffic lstm", ref: "proj-1" }, { label: "number plate cnn", ref: "proj-3" }] },
      { name: "scikit-learn", usedIn: [{ label: "stock prices", ref: "proj-2" }, { label: "traffic lstm", ref: "proj-1" }] },
      { name: "Computer vision", usedIn: [{ label: "dissertation", ref: "proj-dissertation" }, { label: "number plate cnn", ref: "proj-3" }] },
      { name: "Time-series forecasting", usedIn: [{ label: "traffic lstm", ref: "proj-1" }, { label: "vcodez", ref: "exp-1" }] },
    ],
  },
  {
    group: "data & pipelines",
    items: [
      { name: "Python", usedIn: "every project" },
      { name: "SQL", usedIn: [{ label: "prepinsta", ref: "exp-2" }, { label: "internsavvy", ref: "exp-3" }] },
      { name: "Pandas / NumPy", usedIn: [{ label: "traffic lstm", ref: "proj-1" }, { label: "stock prices", ref: "proj-2" }] },
      { name: "Airflow", usedIn: [{ label: "vcodez", ref: "exp-1" }] },
      { name: "Excel (Tables, COUNTIFS, dashboards)", usedIn: [{ label: "retail prices", ref: "proj-10" }] },
    ],
  },
  {
    group: "stats & methods",
    items: [
      { name: "Monte Carlo simulation", usedIn: [{ label: "fifa 26", ref: "proj-8" }, { label: "blog post", href: "https://medium.com/@sanjaykeerthi1415/from-casino-to-code-understanding-monte-carlo-simulation-in-python-70328151ae47" }] },
      { name: "Model validation & leakage checks", usedIn: [{ label: "dissertation", ref: "proj-dissertation" }, { label: "vcodez", ref: "exp-1" }, { label: "prepinsta", ref: "exp-2" }] },
      { name: "Imbalanced classification", usedIn: [{ label: "prepinsta", ref: "exp-2" }, { label: "internsavvy", ref: "exp-3" }] },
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
