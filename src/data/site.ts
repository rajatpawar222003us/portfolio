export const profile = {
  name: "Rajat Pawar",
  role: "Data Scientist",
  tagline:
    "Models, apps and analysis built from messy real-world data, with a clear account of what the data can't tell you.",
  location: "Toledo, Ohio",
  school: "B.S. Data Science, University of Toledo",
  graduation: "December 2026",
  email: "rpawar@rockets.utoledo.edu",
  linkedin: "https://www.linkedin.com/in/rajat-pawar-a248ab251",
  // Your GitHub profile URL. Links to it appear wherever this is set.
  github: "https://github.com/rajatpawar222003us",
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  stack: string[];
  stats: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "pjm-datacenter-load",
    title: "AI Datacenter Load Growth in PJM",
    kicker: "Causal analysis · Forecasting",
    summary:
      "A weather-adjusted counterfactual of electricity demand across five PJM zones, which isolates growth that weather doesn't explain. It points to AI datacenter zones running well above baseline.",
    stack: ["Python", "LightGBM", "PyTorch", "SHAP", "Streamlit"],
    stats: [
      { value: "6.7–13.1%", label: "above baseline in datacenter zones" },
      { value: "55–69%", label: "better than a naive forecast" },
    ],
  },
];


export const skills = [
  { group: "Languages & data", items: ["Python", "R", "SQL", "Pandas", "NumPy"] },
  { group: "Machine learning", items: ["LightGBM", "PyTorch", "scikit-learn", "SHAP"] },
  { group: "Geospatial", items: ["GeoPandas", "OSMnx", "H3", "Leaflet", "Folium"] },
  { group: "Causal inference", items: ["Counterfactual regression", "Difference-in-differences", "Empirical Bayes"] },
  { group: "Apps & engineering", items: ["FastAPI", "React", "Streamlit", "REST APIs", "Git"] },
];
