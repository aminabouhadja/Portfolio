const css = `
  * { box-sizing: border-box; }
  body { margin: 0; display: block; min-height: 100vh; background: #ffffff; color: #1f2937;
         font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; line-height: 1.6; }
  #root { max-width: 900px; margin: 0 auto; padding: 2rem 1.25rem; text-align: left; }
  a { color: #1F3A5F; text-decoration: none; }
  a:hover { text-decoration: underline; }
  nav { display: flex; gap: 1.25rem; flex-wrap: wrap; justify-content: flex-end; font-size: .95rem; }
  header { padding: 4rem 0 2rem; }
  h1 { font-size: 2.6rem; margin: 0; color: #1F3A5F; }
  .role { font-size: 1.2rem; color: #4b5563; margin: .5rem 0 1.5rem; }
  .btns { display: flex; gap: .75rem; flex-wrap: wrap; }
  .btn { padding: .6rem 1.1rem; border-radius: 8px; border: 1px solid #1F3A5F; }
  .btn.primary { background: #1F3A5F; color: #ffffff; font-weight: 600; }
  section { padding: 2rem 0; border-top: 1px solid #1F3A5F; }
  h2 { color: #1F3A5F; font-size: 1.5rem; margin-top: 0; }
  .card { background: #f3f6fa; border: 1px solid #dbe3ee; border-radius: 12px; padding: 1.1rem 1.25rem; margin-bottom: 1rem; }
  .card h3 { margin: 0 0 .3rem; color: #1F3A5F; font-size: 1.05rem; }
  .meta { color: #6b7280; font-size: .9rem; }
  .tags { display: flex; flex-wrap: wrap; gap: .5rem; }
  .tag { background: #f3f6fa; border: 1px solid #c7d2e0; color: #1F3A5F; border-radius: 999px; padding: .3rem .8rem; font-size: .9rem; }
  footer { text-align: center; color: #6b7280; font-size: .85rem; padding: 2rem 0 1rem; }
`;

const research = [
  { title: "EEG-based alcohol use disorder classification",
    text: "Dual-stream deep network with spatio-temporal saliency analysis to explain what the model relies on.",
    venue: "Accepted, ICNAS 2026" },
  { title: "Cocaine use disorder from resting-state fMRI",
    text: "A model that jointly learns temporal and functional connectivity.",
    venue: "Accepted, ICAASE 2026" },
  { title: "Predicting substance use disorder",
    text: "Stacking ensemble framework using demographics and personality traits.",
    venue: "International Journal of Computers and Applications, 2023" },
  { title: "Video game addiction detection",
    text: "Stacking ensemble combining machine learning and deep learning models.",
    venue: "RIF, 2024" },
];

const publications = [
  { ref: "Beyond Cocaine and Heroin Use: A Stacking Ensemble-Based Framework for Predicting the Likelihood of Subsequent Substance Use Disorder Using Demographics and Personality Traits. Int. J. of Computers and Applications, 45(11), 2023.",
    link: "https://doi.org/10.1080/1206212X.2023.2273011" },
  { ref: "A Review on Recent Machine Learning Applications for Addiction Disorders. IEEE PAIS, 2022.",
    link: "https://doi.org/10.1109/PAIS56586.2022.9946888" },
  { ref: "Advancing Video Game Addiction Detection: A Stacking Ensemble Approach Utilizing Machine Learning and Deep Learning Models. RIF, 2024." },
  { ref: "EEG-Based Alcohol Use Disorder Classification and Spatio-Temporal Saliency Analysis Using a Dual-Stream Network. ICNAS 2026 (accepted)." },
  { ref: "Joint Temporal and Functional Connectivity Learning for Cocaine Use Disorder Classification from Resting-State fMRI. ICAASE 2026 (accepted)." },
];

const teaching = [
  "Algorithms and Data Structures", "Human–Computer Interaction", "Formal Methods",
  "Project Management", "Software Quality Assurance and Testing",
];

const skills = [
  "Python", "Java", "C++", "HTML", "CSS", "JavaScript", "Machine Learning", "Deep Learning",
  "Ensemble Learning", "Model Interpretability", "EEG & fMRI analysis", "Software Testing",
  "Formal Methods", "Project Management",
];

const SCHOLAR = "https://scholar.google.com/citations?user=aiq6yQMAAAAJ&hl=en";
const EMAIL = "amina.bouhadja@univ-skikda.dz";

export default function App() {
  return (
    <>
      <style>{css}</style>
      <nav>
        <a href="#about">About</a>
        <a href="#research">Research</a>
        <a href="#publications">Publications</a>
        <a href="#teaching">Teaching</a>
        <a href="#contact">Contact</a>
      </nav>

      <header>
        <h1>Amina Bouhadja</h1>
        <p className="role">PhD researcher in Artificial Intelligence · Skikda, Algeria</p>
        <div className="btns">
          <a className="btn primary" href={`mailto:${EMAIL}`}>Contact me</a>
          <a className="btn" href={SCHOLAR} target="_blank" rel="noreferrer">Google Scholar</a>
        </div>
      </header>

      <section id="about">
        <h2>About</h2>
        <p>
          Final-year PhD student in Artificial Intelligence at the University of 20 August 1955, Skikda
          (graduating January 2027), with a Master's in Advanced Software Engineering. My research applies
          machine learning to substance use disorders: ensemble learning, deep learning on EEG and fMRI data,
          and model interpretability. I have taught computer science at university level for more than four years.
        </p>
      </section>

      <section id="research">
        <h2>Research</h2>
        {research.map((r) => (
          <div className="card" key={r.title}>
            <h3>{r.title}</h3>
            <p style={{ margin: ".2rem 0" }}>{r.text}</p>
            <span className="meta">{r.venue}</span>
          </div>
        ))}
      </section>

      <section id="publications">
        <h2>Publications</h2>
        <ol>
          {publications.map((p) => (
            <li key={p.ref} style={{ marginBottom: ".6rem" }}>
              A. Bouhadja, A. Bouramoul. {p.ref}{" "}
              {p.link && <a href={p.link} target="_blank" rel="noreferrer">DOI</a>}
            </li>
          ))}
        </ol>
      </section>

      <section id="teaching">
        <h2>Teaching</h2>
        <p className="meta">Teaching Assistant, Department of Computer Science, University of Skikda · 2022 – present</p>
        <div className="tags">
          {teaching.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <div className="tags">
          {skills.map((s) => <span className="tag" key={s}>{s}</span>)}
        </div>
        <p className="meta" style={{ marginTop: "1rem" }}>Languages: English, French, Arabic</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p>Google Scholar: <a href={SCHOLAR} target="_blank" rel="noreferrer">profile</a></p>
      </section>

      <footer>© {new Date().getFullYear()} Amina Bouhadja</footer>
    </>
  );
}
