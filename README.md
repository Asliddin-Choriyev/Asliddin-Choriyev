# Asliddin Choriyev — Personal Portfolio Platform

Professional portfolio platform for **Asliddin Choriyev**, student of Foundation Digital Technologies / IT for Business at the **University of Digital Economics and Agrotechnologies (UDEA)** in academic partnership with **Coventry University (UK)**.

Focused on the convergence of business analysis, software engineering, and applied artificial intelligence.

---

## Architecture & Design Principles

- **Content-Driven:** Content collections (`src/collections/` and `src/data/`) are decoupled from presentation components. Adding new projects, skills, or journal entries requires updating content files, not modifying React components.
- **Evidence-Based Authenticity:** Every project, skill, and academic milestone strictly reflects genuine implementation status, distinguishing working code from conceptual specifications.
- **Deep-Linkable Routing:** Supports direct project links (`#/projects/:slug`) and section anchors (`#about`, `#education`, `#projects`, `#skills`, `#activities`, `#insights`, `#contact`) with native browser history support.
- **Zero-Cost Constraint:** Pure static frontend — no paid APIs, databases, or backend services required.

---

## Sections

1. **Hero** — Positioning, student narrative, primary CTAs, and verified channels.
2. **About Philosophy (`#about`)** — Perspective, core problem-solving principles, interest areas, and long-term academic targets.
3. **Education Journey (`#education`)** — Dual-institution curriculum overview (UDEA × Coventry University), current foundation modules, and degree progression pathway.
4. **Projects Showcase (`#projects`)** — Extensible project collection with dynamic category tabs and deep-linkable case study modals.
5. **Competency Matrix (`#skills`)** — Structured across Business & Strategic Analysis, Technical Foundations, and Professional Competencies.
6. **Activities & Certifications (`#activities`)** — University initiatives, hackathon/internship milestones, and verified credentials.
7. **Development Journal (`#insights`)** — Expandable analytical articles on technology, systems thinking, and strategy.
8. **Contact (`#contact`)** — Direct connection card with click-to-copy email and verified social links.

---

## Extensible Content Architecture

### Adding a New Project
1. Create a new entry file in `src/collections/projects/entries/<slug>.ts` conforming to the `ProjectEntry` schema:
   ```ts
   import { ProjectEntry } from '../types';

   export const myProject: ProjectEntry = {
     slug: 'my-project',
     title: 'My Project Title',
     tagline: 'Brief summary',
     primaryCategory: 'Software & AI',
     tags: ['TypeScript', 'Vite'],
     status: 'Prototype',
     ownership: 'Individual',
     summary: 'Detailed summary of the project.',
     visibility: 'published',
     updatedAt: '2026-11-15',
     caseStudy: {
       overview: 'Project overview...',
       myRole: { title: 'Lead Developer', ownershipModel: 'Individual', contributions: [...] },
       problemContext: { summary: '...', painPoints: [...] },
       // Optional sections: solution, architecture, workingCapabilities, plannedImprovements, etc.
     },
   };
   ```
2. Export it from `src/collections/projects/entries/index.ts`. The project will automatically appear in the grid, generate its category filter, and support its case study modal.

### Adding a Journal Article
Add an entry to `insightsData` in `src/data/insights.ts`.

### Updating Skills
Edit groups or items in `src/data/skills.ts`.

---

## Tech Stack

- **Framework:** React 18
- **Language:** TypeScript 5.5+
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React & Custom SVGs
- **Build Tool:** Vite 5
- **Fonts:** Plus Jakarta Sans, Inter, JetBrains Mono

---

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run TypeScript typecheck
npm run typecheck

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) configured for automated deployment to **GitHub Pages**.

To enable:
1. Push this repository to GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Future pushes to `main` will automatically build and deploy the portfolio.

---

## License

Private portfolio. Content and branding &copy; Asliddin Choriyev.
