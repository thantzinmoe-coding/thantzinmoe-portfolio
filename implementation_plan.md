# Implementation Plan: AI Engineer Portfolio & Real Project Case Studies

## Goal Description

Replace all placeholder project and role content in `my-portfolio` with accurate, production-grounded details for **Thant Zin Moe** positioned as an **AI Engineer**. Specifically:
1. Update personal profile, title tags, hero copy, and resume role from `Full-Stack & AI Engineer` / placeholders to **AI Engineer** (`Thant Zin Moe`, `thantzinmoe-coding`, `thantzinmoe893@gmail.com`, `https://www.linkedin.com/in/thant-zin-moe-coding`, `+959975161085`).
2. Replace the three placeholder projects (`Project One`, `Project Two`, `Project Three`) across both the landing page (`src/data/site.ts`) and print resume (`src/pages/resume.astro`) with your actual projects under `Gintama`, ordered **AI-first**:
   - **01 · AgroGuard** (`Ai-Youth_Festa_2026/AgroGuard`) — Modular 5-group plant disease CV classifier (PyTorch MobileNetV3-Large / ONNX Runtime / YOLO across 86 classes & 25 ASEAN crops), bilingual EN/MY LLM farming assistant with topic guardrails, satellite NDVI monitoring, and multi-agent pre-harvest council.
   - **02 · Gym Management System** (`GymManagementSystem`) — Full-stack platform featuring a dedicated FastAPI ML service (`gym-ml-service`) for 30-day member churn prediction (0.92 ROC-AUC, 0.62 PR-AUC, 34 leakage-guarded features, plain-language reason codes) and hybrid churn-aware package recommendations (89% top-pick goal match, 81% top-3 hit rate), backed by Spring Boot 3.5 + React 18.
   - **03 · Doctor Appointment System (DAS)** (`Doctor_appointment_system`) — Bilingual (EN/MY) healthcare appointment and hospital management platform refactored into a PHP 8.2 Modular Monolith using Domain-Driven Design (7 bounded contexts + Shared kernel) and Hexagonal architecture, backed by MySQL 8, Redis SHA-256 OTPs, Cloudinary, and Brevo.
3. Build real static case study pages at `/projects/[slug]` (`agroguard`, `gym-management-system`, `doctor-appointment-system`), replace the placeholder `"5-sec demo (GIF/video)"` / `"Architecture diagram"` boxes with custom SVG architecture diagrams per project, and conditionally hide `Live Demo` buttons when no live URL is configured.

---

## User Review Required

> [!IMPORTANT]
> **Profile & Resume Details Not Found in Git:**
> From your local git configs and remotes, I verified your name (`Thant Zin Moe`), email (`thantzinmoe893@gmail.com`), and GitHub handle (`thantzinmoe-coding`). The following fields are not in the repositories and will remain minimal/editable placeholders unless you provide them now or later:
> - LinkedIn URL (`https://linkedin.com/in/...`), phone number, portfolio domain, and city/timezone (currently UTC+06:30 inferred from local OS).
> - `Education` and `Experience` entries in `src/pages/resume.astro`.
> - `Live Demo` URLs: `AgroGuard/docs/DEPLOY_OPTION_1B.md` references `https://agroguard-v1.netlify.app` as an example/target URL, and no live URLs were found for `GymManagementSystem` or `Doctor_appointment_system`. By default, I will omit the `Live Demo` button unless you confirm an active URL.

> [!NOTE]
> **Role Attribution & Multi-Repo Links:**
> - **AgroGuard**: Credited as `AI Engineer · Team project` (linking to `https://github.com/thantzinmoe-coding/AgroGuard`).
> - **Gym Management System**: Credited as `AI & Full-Stack Engineer` (linking primarily to `https://github.com/thantzinmoe-coding/gym-ml-service` on the card, with links to `gym-management-system-java` and `gym-management-system-react` inside the case study page).
> - **Doctor Appointment System**: Credited as `Full-Stack & Systems Architect` (linking to `https://github.com/thantzinmoe-coding/doctor_appointment_system_php`).

---

## Proposed Changes

### 1. Portfolio Data & Content Model

#### [MODIFY] [site.ts](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/data/site.ts)
- Update `profile` with real identity and AI Engineer positioning:
  - `name`: `'Thant Zin Moe'`
  - `shortName`: `'TZM'`
  - `status`: `'Open to AI Engineer roles'`
  - `headline`: `'I design and ship production AI systems end-to-end.'`
  - `subtext`: `'AI Engineer focused on computer vision, LLM pipelines, and predictive ML systems — backed by full-stack APIs in Python, Java, TypeScript, and Docker.'`
  - `email`: `'thantzinmoe893@gmail.com'`
  - `github`: `'https://github.com/thantzinmoe-coding'`
  - `location`: `'Myanmar (UTC+6:30), Yangon, Hlaing Township'`
  - `about` & `learning`: Tailored to AI engineering (PyTorch/ONNX inference, agentic & RAG workflows, MLOps/system design, Machine Learning, Data Analytics).
- Update `nav` hrefs to root-relative anchors (`/#projects`, `/#skills`, `/#lab`, `/#contact`) so navigation works seamlessly from `/projects/[slug]` pages as well as `/`.
- Expand `Project` type to power both cards and dedicated case study pages:

```ts
export type ProjectRepo = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  demo?: string;
  repo: string;
  repos?: ProjectRepo[];
  caseStudy: string;
  diagramId: 'agroguard' | 'gym' | 'das';
  overview: string;
  highlights: { title: string; detail: string }[];
  metrics: { label: string; value: string }[];
};
```

- Populate `projects` in AI-first order:
  1. **`AgroGuard`** (`slug: 'agroguard'`):
     - Problem: Smallholder farmers in Myanmar lack accessible, localized tools to diagnose crop diseases, monitor vegetation stress, and get reliable farming guidance in Burmese and English.
     - Solution: Built a modular 5-group plant disease detection service (PyTorch MobileNetV3-Large / ONNX Runtime / YOLO over FastAPI), paired with bilingual LLM farming chat (topic guardrails + multi-provider routing), satellite NDVI analysis, and a multi-agent pre-harvest deliberation council.
     - Result: Covers 86 plant classes across 25 ASEAN crops (with `Not_A_Plant` rejection & pre-diagnosis photo quality checks) and runs lightweight ONNX inference in production containers alongside PostgreSQL/PostGIS and MongoDB GridFS.
     - Stack: `['Python', 'PyTorch / ONNX', 'FastAPI', 'React', 'PostgreSQL / PostGIS', 'MongoDB']`
  2. **`Gym Management System`** (`slug: 'gym-management-system'`):
     - Problem: Gym operators lose members without early warning of disengagement, and new members struggle to pick packages that match their goals and weekly schedules.
     - Solution: Engineered `gym-ml-service` (FastAPI + scikit-learn + pandas) with a 34-feature temporal pipeline, strict data-leakage guard, 30-day churn scoring with top-3 plain-language reason codes, and a 6-factor hybrid package recommender integrated into a Spring Boot 3.5 + React 18 platform.
     - Result: Achieved 0.92 ROC-AUC and 0.62 PR-AUC on held-out 5-month churn evaluation (+25% PR-AUC from preserving full booking lifecycles) and an 89% top-pick goal match (81% top-3 hit rate) in recommender replay.
     - Stack: `['Python', 'FastAPI', 'scikit-learn', 'Spring Boot', 'React', 'MySQL & Redis']`
  3. **`Doctor Appointment System`** (`slug: 'doctor-appointment-system'`):
     - Problem: Legacy healthcare booking workflows coupled UI and SQL directly, lacked brute-force-resistant verification, and broke down across multi-hospital schedules and bilingual users.
     - Solution: Refactored a PHP 8.2 application into a 7-bounded-context Modular Monolith following DDD and Hexagonal Architecture (`CommandBus`/`QueryBus`/`EventBus`), adding Redis SHA-256 OTP flows, Cloudinary media resolution, and Brevo transactional email.
     - Result: Enforced module isolation via `ArchitectureTest` and `deptrac.yaml` across 8 test suites, supporting 32 hospitals, 71 specialist doctors, and 350+ availability slots in a cloud-ready Docker/Railway deployment.
     - Stack: `['PHP 8.2', 'DDD / Hexagonal', 'MySQL 8', 'Redis', 'Docker', 'Bootstrap 5']`

---

### 2. Project Cards, Architecture Diagrams & Case Study Pages

#### [NEW] [ProjectDiagram.astro](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/components/ProjectDiagram.astro)
- Renders a clean, theme-aware inline SVG architecture schematic tailored to each project (`diagramId: 'agroguard' | 'gym' | 'das'`), matching `Schematic.astro`'s visual language (`--surface`, `--border`, `--accent`, `--accent-2`):
  - `agroguard`: `React + Vite SPA` → `FastAPI Core (:8000)` + `Disease ML · PyTorch/ONNX (:8001)` + `LLM Chat & Council` → `PostGIS + MongoDB GridFS`
  - `gym`: `React 18 + STOMP WS` → `Spring Boot 3.5 API` ↔ `FastAPI ML (:8000, Churn & Recs)` → `MySQL 8 + Redis`
  - `das`: `EN/MY Web UI` → `Router + Buses (DDD)` → `7 Bounded Contexts` → `MySQL 8 + Redis OTP + Cloudinary/Brevo`

#### [MODIFY] [CaseStudies.astro](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/components/CaseStudies.astro)
- Replace the placeholder `<span class="media-tag">...</span>` block with `<ProjectDiagram id={p.diagramId} />` (keeping the subtle `01`/`02`/`03` watermark badge).
- Render the `Live Demo` button only when `p.demo` is defined (`{p.demo && <a class="btn btn-primary btn-sm" href={p.demo} ...>Live Demo</a>}`), promoting `Read case study →` or `GitHub Repo` cleanly when `demo` is omitted.
- Link `Read case study →` to `/projects/${p.slug}`.

#### [NEW] [\[slug\].astro](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/pages/projects/[slug].astro)
- Uses `getStaticPaths()` over `projects` from `src/data/site.ts` to statically build `/projects/agroguard`, `/projects/gym-management-system`, and `/projects/doctor-appointment-system`.
- Reuses `Base`, `Nav`, `Footer`, and `ProjectDiagram` to display:
  - Breadcrumb back to `/#projects`
  - Role badge, title, overview, and stack chips
  - Full-width architecture schematic (`ProjectDiagram`)
  - Key metrics strip (e.g., `86` plant classes / `25` crops; `0.92` ROC-AUC / `89%` goal match; `7` bounded contexts / `32` hospitals)
  - Problem / Solution / Result breakdown
  - Engineering & AI deep-dive highlights
  - Repository links (including all 3 repositories for Gym Management System) and optional Live Demo link.

---

### 3. Role Update Across Layout, Hero Schematic & Print Resume

#### [MODIFY] [Base.astro](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/layouts/Base.astro)
- Update default `<title>` from `` `${profile.name} — Full-Stack & AI Engineer` `` to `` `${profile.name} — AI Engineer` ``.

#### [MODIFY] [Nav.astro](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/components/Nav.astro)
- Change brand link `href="#top"` to `href="/"` so clicking the brand from `/projects/[slug]` returns home.

#### [MODIFY] [Schematic.astro](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/components/Schematic.astro)
- Refine the hero SVG node labels to match your AI Engineer stack (`Client · React / TS`, `API · FastAPI / Spring`, `Vision · PyTorch / ONNX`, `ML & LLM · Agents / RAG`, `Postgres · Mongo · Redis`).

#### [MODIFY] [resume.astro](file:///c:/Users/Thant%20Zin%20Moe/Desktop/Gintama/my-portfolio/src/pages/resume.astro)
- Update `r.name` to `'Thant Zin Moe'`, `r.title` to `'AI Engineer'`, `r.contact` email/GitHub (`tmoe8123@gmail.com`, `github.com/thantzinmoe-coding`), `r.skills` to highlight AI/ML + backend/frontend capabilities, `r.profile` to an AI Engineer summary, and `r.projects` to the 3 real projects (`AgroGuard`, `Gym Management System`, `Doctor Appointment System`).

---

## Verification Plan

### Automated Checks
1. **Astro production build & route generation:**
   ```powershell
   npm run build
   ```
   Verify exit code `0` and confirm `dist/index.html`, `dist/resume/index.html`, `dist/projects/agroguard/index.html`, `dist/projects/gym-management-system/index.html`, and `dist/projects/doctor-appointment-system/index.html` are generated.
2. **TypeScript / Astro check (if available via `npx astro check`):**
   ```powershell
   npx astro check
   ```

### Manual & Visual Verification (Browser)
1. Start the Astro dev server in background mode per `AGENTS.md`:
   ```powershell
   npx astro dev --background
   ```
2. Open `http://localhost:4321/` in the browser subagent to verify:
   - Hero role badge, headline, GitHub/email links, and updated `Schematic.astro` diagram.
   - The 3 project cards in AI-first order (`AgroGuard`, `Gym Management System`, `Doctor Appointment System`) with custom SVG architecture diagrams and no placeholder text.
   - Navigating into each `/projects/<slug>` case study page, clicking navbar links back to `/#projects`, and toggling light/dark theme.
   - Opening `http://localhost:4321/resume` to confirm the A4 print layout reflects `AI Engineer` and the 3 projects cleanly without overflowing the page.
3. Optionally regenerate `public/resume.pdf` (`npm run resume:pdf`) while the dev server is running, then stop the server with `npx astro dev stop`.
