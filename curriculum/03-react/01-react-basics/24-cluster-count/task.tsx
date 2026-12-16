// Bug report (hlášení chyby): karta API ukazuje „Okruhy: 2“, ale clusters (okruhy) má tři.
// Oprav to tak, aby se to stát znovu nemohlo.

type Notebook = { id: string; name: string; clusters: string[] };

const notebooks: Notebook[] = [
  { id: "starter", name: "Starter", clusters: ["React", "TypeScript", "CSS"] },
  { id: "api", name: "API", clusters: ["Základy", "REST", "Auth"] },
  { id: "backend", name: "Backend", clusters: ["Node.js", "PostgreSQL"] },
  { id: "frontend", name: "Frontend", clusters: [] },
];

const NotebookCard = ({ notebook }: { notebook: Notebook }) => (
  <li>
    <h2>{notebook.name}</h2>
    <p>{notebook.clusters.join(", ")}</p>
    <p>Okruhy: {notebook.clusters.length}</p>
  </li>
);

export const Task = () => (
  <ul>
    {notebooks.map((notebook) => (
      <NotebookCard key={notebook.id} notebook={notebook} />
    ))}
  </ul>
);

// stránka má ukázat:
// Starter / React, TypeScript, CSS / Okruhy: 3
// API / Základy, REST, Auth / Okruhy: 3
// Backend / Node.js, PostgreSQL / Okruhy: 2
// Frontend / Okruhy: 0
