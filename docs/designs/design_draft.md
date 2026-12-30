# Technical Design Document: ICENV Portal Canonical Data Refactoring

* **Author:** Sandro Freitas & Antigravity Swarm
* **Date:** 2026-11-07
* **Status:** In Review (Drafting Phase)
* **Predecessor:** [`concepts_brief.md`](./concepts_brief.md)

---

## 1. Overview, Goals & Problem Statement

### 1.1 The Problem
The official web portal for the Igreja Cristã Evangélica Nova Vida (ICENV) currently contains artificial mock data introduced during initial prototyping:
- A fictitious pastor ("Rev. Marcos S. Oliveira"), simulated pastoral message, and invented council/presbytery members.
- Simulated sermon series with broken/placeholder YouTube links (`dQw4w9WgXcQ`).
- Fictitious events, dates, and non-existent telephone numbers.
- Unaligned bilingual dictionaries where English service times contradict the Portuguese operational schedule.

Because these placeholders are publicly visible on staging and risk leaking into production, church leadership cannot approve the site for migration to the primary domain (`icenvsp.com.br`). This stagnation blocks visitors, members, and regional denominational bodies (ICEB / MEAR) from accessing authoritative service hours, biblical teaching schedules, pastoral governance, and benevolence channels.

### 1.2 Solution Overview
Refactor the frontend data layer and presentation components to consume exclusively verified canonical data sourced from:
1. The master institutional record: `ICENV_Memoria_Institucional.md` in `main_vault/05_Areas/02_Igreja/`.
2. The official brand identity manual (2026) in `I:\Meu Drive\03. Tecnico\ID_Visual`.
3. The official 2026 expository preaching calendar: `sermonario2026.pdf` (Matthew and Advent series).
4. The verified social presence: Instagram `@icenovavidasp`.

The transition is strictly gated across three isolated environments:
- **Local Dev:** Docker container environment (`http://localhost:3000`).
- **Staging / Homologation:** Hostinger web hosting (`https://limegreen-salamander-658473.hostingersite.com/`) deployed via automated FTP script (`deploy-dev.ps1`) with a visible Staging Banner.
- **Production:** Primary domain (`https://icenvsp.com.br/`) completely frozen and untouched until explicit written approval from executive church leadership.

### 1.3 Goals
- **Zero Mock Data:** Purge 100% of synthetic names, phone numbers, sermons, and events from `src/data.ts`.
- **Authoritative Governance Display:** Present the actual elected 2026–2027 administration (Pr. Vinicius Araújo Ferreira, Executive Board, Presbytery, and Diaconate) using solemn typography rather than generic stock photos.
- **Centralize Sermonário 2026:** Anchor the preaching/sermons view around the official 2026 pulpit calendar, providing inline expository schedules, direct PDF download, and live-feed integration via Instagram.
- **Canonical Ministries:** Feature authentic community initiatives: "Corpo & Alma" social benevolence, Biblical Financial Stewardship training, and the Sylvia Brown Fernandes Fellowship Hall.
- **Bilingual Consistency:** Synchronize Portuguese and English dictionaries so operational hours, addresses, and doctrinal terms match identically.
- **Deterministic Deployment:** Validate builds locally inside Docker and publish exclusively to the staging host.

### 1.4 Non-Goals
- **Production Release:** No automated or manual deployment to `icenvsp.com.br` during this cycle.
- **CMS / Database Dynamic Overhaul:** No migration of static institutional data to new Supabase tables at this time. Static typed data in `src/data.ts` guarantees instant rendering (< 0.5s) without database latency.
- **Member Photo Ingestion:** No unverified personal photographs of church members or officers will be uploaded until official high-resolution, signed-release assets are provided.


---

## 2. Technical Plan

### 2.1 Architecture & Data Flow

```mermaid
flowchart TD
    subgraph Canonical_Sources ["🏛️ Canonical Truth Sources (External)"]
        Vault["Obsidian Vault: ICENV_Memoria_Institucional.md\n(Governance, Leadership 2026-2027, Address, CNPJ)"]
        Brand["ID_Visual / Charis Design\n(#0C3945, #2A8182, #515252, #BBD2D0, Quartens)"]
        Pulpit["Sermonário 2026 PDF\n(Expository preaching series: Matthew & Advent)"]
        Insta["Instagram @icenovavidasp\n(Announcements & Live streaming broadcasts)"]
    end

    subgraph Frontend_App ["💻 Frontend Application (React 19 + TypeScript + Vite 6)"]
        DataTS["src/data.ts\n(Typed Canonical Projections & Synchronized Dictionaries)"]
        TypesTS["src/types.ts\n(Strict Data Contracts & Resilient Interfaces)"]
        Views["Presentation Layer\n(HomeView, SobreView, CultosView, SermoesView, ContatoView)"]
        StagingBanner["Staging Notification Component\n(Indicates homologation version & revision hash)"]
    end

    subgraph Deployment_Pipeline ["🚀 Three-Stage Isolated Release Pipeline"]
        DevEnv["1. Local Docker Container\n(http://localhost:3000)"]
        StageEnv["2. Staging / Provisório\n(https://limegreen-salamander-658473.hostingersite.com)\nvia deploy-dev.ps1 FTP"]
        ProdEnv["3. Production Domain (FROZEN)\n(https://icenvsp.com.br)\nStrict Manual Leadership Sign-off Required"]
    end

    Vault --> DataTS
    Brand --> Views
    Pulpit --> DataTS
    Insta --> Views

    DataTS --> Views
    TypesTS --> Views
    StagingBanner --> Views

    Frontend_App --> DevEnv
    DevEnv -- "Automated FTP Deploy" --> StageEnv
    StageEnv -. "Formal Leadership Approval Only" .-> ProdEnv
```

### 2.2 Core Data Refactoring (`src/data.ts` & `src/types.ts`)

#### 2.2.1 Institutional Identity & Dictionaries
* **Leadership Harmonization:**
  * Pastoral President: **Pr. Vinicius Araújo Ferreira** (replacing "Rev. Marcos S. Oliveira").
  * Pastoral message updated to reflect canonical historical framing from 1912 without simulated first-person anecdotes.
  * Executive Board (Mesa Administrativa): Vice-President (Cesar Augusto Figueiredo), 1st Treasurer (Sandro D'Almeida Freitas), 2nd Treasurer (Marcelo José Santos de Campos), 1st Secretary (Mercia Santos Campos), 2nd Secretary (Gabriele Ramos Costa da Silva).
  * Presbytery (Spiritual oversight): Presb. Cesar Augusto Figueiredo, Presb. Edeilton Salustiano dos Santos Junior.
  * Diaconate (Care and assistance): Diác. Glaucia Oliani Chaves Leão, Diác. Filipe Carlos Barbosa, Diác. Fabio, Diác. Odezanir Pires de Oliveira.
* **Operational Schedule Synchronization (PT & EN):**
  * Sunday: 09:30 AM (Escola Bíblica Dominical / Sunday School) & 06:00 PM (Culto Solene de Adoração / Solemn Worship Service).
  * Tuesday: 08:00 PM (Reunião de Oração e Estudo Bíblico / Prayer & Bible Study).
* **Canonical Address & Registry:**
  * Rua Luiz Antônio dos Santos, 54, Santana / Mandaqui, São Paulo – SP, CEP 02460-000.
  * CNPJ: `48.222.723/0001-61`.

#### 2.2.2 Sermons View Re-architecting
* **Removal:** Remove the synthetic array of 12 mock sermons with dummy YouTube IDs (`dQw4w9WgXcQ`).
* **Addition:** Introduce the canonical `SERMONARIO_2026` structured schedule:
  * Expository cycle through the Gospel of Matthew and the seasonal Advent series.
  * Direct action link to download [`public/docs/sermonario2026.pdf`](file:///c:/Docker/igreja-crist-evan/public/docs/sermonario2026.pdf).
  * Interactive channel banner linking visitors to Instagram `@icenovavidasp` for live streams and sermon snippets.

#### 2.2.3 Authentic Ministries
* Replace generic corporate placeholder cards with documented ministries:
  1. **Ação Social "Corpo & Alma":** Ongoing community outreach, food basket distribution, and pastoral relief.
  2. **Treinamento em Gestão Financeira Bíblica:** 3-module stewardship curriculum (1. *Dinheiro x Bíblia*, 2. *Dinheiro x Consumo*, 3. *Dinheiro x Planejamento*).
  3. **Salão Social Sylvia Brown Fernandes:** Regulated fellowship facility serving church life and Christian community gatherings.

### 2.3 Component Presentation & Empty-State Defenses
* **`ChurchLogo.tsx`:** Consumes official transparent PNG brand assets from [`public/brand/`](file:///c:/Docker/igreja-crist-evan/public/brand) (`icenv-logo-horizontal.png`, `icenv-selo-circular-1912-colorido.png`).
* **`SermoesView.tsx`:** Gracefully switches from expecting an external video playlist to presenting:
  1. Featured sermon series highlight based on the current sermonario quarter.
  2. Searchable schedule table of expository units from `sermonario2026.pdf`.
  3. Download button for the complete liturgical PDF booklet.
  4. Embedded link to Instagram broadcasts.
* **`SobreView.tsx`:** Renders the 2026–2027 leadership hierarchy cleanly through structured cards (President, Board, Presbytery, Diaconate) with official denominational designations, eliminating dummy Unsplash headshots.
* **`StagingBanner.tsx`:** A discrete persistent top-bar banner visible exclusively when running on staging (`limegreen-salamander-658473.hostingersite.com`) or `localhost`, explicitly stating that the site is in review mode for leadership audit.

### 2.4 Deployment & Staging Gate Mechanics
* Deployments are executed strictly using [`deploy-dev.ps1`](file:///c:/Docker/igreja-crist-evan/deploy-dev.ps1) targeting Hostinger FTP credentials for the staging website.
* The production Hostinger domain configuration and DNS entries for `icenvsp.com.br` remain untouched throughout this process.


---

## 3. Alternatives Considered

### 3.1 Retaining Placeholder Mock Data Until Comprehensive Photos/Assets Arrive
* **Description:** Keep the current simulated pastor, sermon cards, and events visible until professional photography and expanded ministerial texts are formally authored and approved by all leaders.
* **Why Rejected:** This approach stalled project momentum for over a year and prevented the site from progressing beyond initial prototypes. Publishing fictitious names ("Rev. Marcos") and broken YouTube IDs on public-facing URLs directly damages institutional credibility, misinforms neighborhood seekers in Santana/Mandaqui, and conflicts with denominational transparency (ICEB/MEAR).

### 3.2 Stripping Dynamic Views and Displaying Generic "Under Construction" Notices
* **Description:** Remove the sermons, ministries, and leadership sections entirely and replace them with placeholder "Em Breve" (Coming Soon) banners.
* **Why Rejected:** An under-construction appearance gives visitors the impression of an abandoned or unmaintained church. The master institutional record (`ICENV_Memoria_Institucional.md`) and the official 2026 Pulpit Booklet (`sermonario2026.pdf`) already provide ample, verified, and high-value material to populate a dignified and informative web portal.

### 3.3 Instant Migration to Full Supabase Dynamic CMS
* **Description:** Move all institutional text, leadership listings, and sermon schedules into PostgreSQL tables within Supabase, building admin editing panels for leadership to update live.
* **Why Rejected:** 
  1. *Unnecessary Complexity (YAGNI):* Church governance, doctrinal statements, service schedules, and annual sermonario cycles change very infrequently (typically once per biennium or annually).
  2. *Performance & Reliability:* Statically typed records in `src/data.ts` provide sub-millisecond initial page renders, work completely offline, are immune to external database outages or cold starts, and are version-controlled via Git commits.
  3. *Scope Creep:* Introducing dynamic CRUD APIs at this stage introduces authentication, RLS security vectors, and maintenance overhead without solving the immediate goal of deploying verified content to production.

### 3.4 Complete Application Rewrite from Scratch
* **Description:** Discard the current React 19 + Tailwind CSS codebase and start over with a minimal static site generator.
* **Why Rejected:** The frontend architecture, responsive layout, bilingual switcher, form validation, and Docker container setup are modern, performant, and fully operational. The deficiency was strictly located within the data layer and mock strings, not the underlying application architecture.


---

## 4. Detailed Implementation Plan

### 4.1 Implementation Phases & Execution Order

1. **Phase 1: Contracts & Data Schema Alignment (`src/types.ts`)**
   - Adapt interface contracts to guarantee non-breaking optional fields for sermon entries, event rosters, and leadership hierarchies.
2. **Phase 2: Master Canonical Data Injection (`src/data.ts`)**
   - Inject the verified 2026–2027 leadership roster, the 3 authentic ministries, the sermonario expository table, synchronized bilingual dictionaries, and the canonical address/CNPJ.
   - Purge all 12 synthetic YouTube mock sermons, fictitious phone numbers, and placeholder events.
3. **Phase 3: Staging Guardrails & Presentation Updates (`src/components/*`)**
   - Implement `StagingBanner.tsx` to detect staging/localhost environments and visibly flag the review status.
   - Refactor `HomeView`, `SobreView`, `CultosView`, `SermoesView`, `ContatoView`, and `Footer` to consume the cleaned data contracts.
4. **Phase 4: Local Docker Build & Verification**
   - Execute production bundle compilation inside container `igreja-crist-evan-web-1` (`npm run build`).
   - Audit interactive UI and responsive layouts at `http://localhost:3000`.
5. **Phase 5: Homologation Deployment & Leadership Handoff**
   - Execute [`deploy-dev.ps1`](./deploy-dev.ps1) to sync `dist/` artifacts to `https://limegreen-salamander-658473.hostingersite.com/`.
   - Provide direct review checklist to executive leadership for sign-off prior to production.

---

### 4.2 Comprehensive File Impact Analysis

| File Path | Action | Rationale & Changes |
| :--- | :---: | :--- |
| [`src/types.ts`](./src/types.ts) | **Modify** | Update `Leader`, `LeadershipBiennium`, `Sermon`, and `ChurchEvent` interfaces. Introduce optional fields for sermon video embeds, ensuring views render cleanly when media links are omitted. |
| [`src/data.ts`](./src/data.ts) | **Modify** | Replace 100% of synthetic strings. Populate official Pr. Vinicius Araújo Ferreira leadership profile, 2026–2027 board roster, synchronized Sunday (9h30/18h00) & Tuesday (20h00) hours, Ação Social "Corpo & Alma", and Biblical Financial Stewardship curriculum. |
| [`src/components/StagingBanner.tsx`](./src/components/StagingBanner.tsx) | **Create** | New top-bar notification component rendered when `window.location.hostname` matches localhost or `hostingersite.com`, clearly alerting reviewers that this is the candidate homologation release. |
| [`src/App.tsx`](./src/App.tsx) | **Modify** | Mount `StagingBanner` above navigation to ensure immediate environment awareness for reviewers. |
| [`src/components/HomeView.tsx`](./src/components/HomeView.tsx) | **Modify** | Update hero message and pastor welcome to feature Pr. Vinicius Araújo Ferreira. Align carousel slides to 4 authentic fronts: Weekly Worship & EBD, Sermonário 2026, Ação Social "Corpo & Alma", and Financial Stewardship training. |
| [`src/components/SobreView.tsx`](./src/components/SobreView.tsx) | **Modify** | Display the 2026–2027 ecclesiastical governance table (President, Board, Presbytery, Diaconate) using typographic distinction instead of generic stock images. Document historical roots since 1912 and fellowship spaces (Salão Sylvia Brown Fernandes). |
| [`src/components/CultosView.tsx`](./src/components/CultosView.tsx) | **Modify** | Ensure service schedule cards display Sunday 9:30 AM (EBD), Sunday 6:00 PM (Solemn Worship), and Tuesday 8:00 PM (Prayer & Study), with geocoded Santana/Mandaqui map coordinates. |
| [`src/components/SermoesView.tsx`](./src/components/SermoesView.tsx) | **Modify** | Rebuild layout to feature the official **Sermonário 2026** expository series (Gospel of Matthew and Advent). Provide direct download of `sermonario2026.pdf` and link to live sermons on Instagram `@icenovavidasp`. |
| [`src/components/EventosView.tsx`](./src/components/EventosView.tsx) | **Modify** | Display ongoing ecclesiastical calendar and regular liturgical meetings, eliminating synthetic retreat dates. |
| [`src/components/ContatoView.tsx`](./src/components/ContatoView.tsx) | **Modify** | Remove fake telephone `(11) 3284-0000`. Keep official address, email form, and direct WhatsApp pastoral routing. |
| [`src/components/Footer.tsx`](./src/components/Footer.tsx) | **Modify** | Align CNPJ (`48.222.723/0001-61`), denominational affiliation (ICEB / MEAR), Instagram `@icenovavidasp` link, and official service hours. |
| [`deploy-dev.ps1`](./deploy-dev.ps1) | **Verify** | Confirm FTP parameters target exclusively the staging hosting directory on Hostinger (`limegreen-salamander-658473.hostingersite.com`) without touching production. |
