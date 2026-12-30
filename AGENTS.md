# Diretrizes do Agente & Skills do Workspace (ICENV SP Website)

Este documento define as diretrizes, regras arquiteturais e skills ativas para o agente Gemini no ambiente Google Antigravity IDE.

---

## 🎯 Skill de Domínio do Workspace

### `church-website-dev`
* **Caminho:** [SKILL.md](file:///C:/Docker/projects/icenv_site/.agents/skills/church-website-dev/SKILL.md)
* **Finalidade:** Governa o desenvolvimento do portal oficial da Igreja Cristã Evangélica Nova Vida em SP (`icenvsp.com.br`).
* **Gatilhos de Aplicação:**
  * Desenvolvimento e refatoração de componentes React 19 / Vite 6 / TypeScript.
  * Integração com Supabase (PostgreSQL, RLS, Edge Functions, Storage `church-media`).
  * Formulário de contato, Webhooks e notificações (Resend API e links diretos WhatsApp `wa.me`).
  * Bilinguismo (PT/EN) e internacionalização através de `DICTIONARY` (`src/data.ts`).
  * Rotinas de build Docker e pipeline de deploy Hostinger (`scripts/deploy-dev.ps1`).

### `modern-web-guidance`
* **Caminho:** [SKILL.md](file:///C:/Docker/projects/icenv_site/.agents/skills/modern-web-guidance/SKILL.md)
* **Finalidade:** Diretrizes oficiais do Google Chrome para padrões modernos da Web (HTML, CSS, JS client-side, acessibilidade, performance/CWV e fallbacks Baseline).
* **Gatilhos de Aplicação:**
  * Qualquer tarefa de UI web, layout/animação CSS, modais/dialogs/popovers, formulários, acessibilidade ou otimização de performance.

---

## 🎨 Design System

* **Especificação Visual:** [DESIGN.md](file:///C:/Docker/projects/icenv_site/DESIGN.md) (*Identidade Visual Oficial ICENV 2026*)
  * Paleta oficial:
    * Primária / Solidez e Reverência: `#0C3945` (Azul petróleo escuro / Deep Teal)
    * Secundária / Renovação e Vida: `#2A8182` (Teal / Verde-azulado)
    * Neutro / Sobriedade e Equilíbrio: `#515252` (Cinza escuro / Grafite)
    * Destaque / Leveza e Suavidade: `#BBD2D0` (Teal suave / Ice blue)
  * Tipografia oficial:
    * Display & Títulos: `Quartens` (Serifada clássica e solene; fallback `Cormorant Garamond`, `Georgia`)
    * Textos & UI: `Century Gothic` / `Inter` (Sans-serif límpida e legível)
  * Componentes com Tailwind CSS v4, tokens semânticos, bordas suaves e micro-animações.

---

## 🌐 Skills Globais Ativas no Ambiente Gemini

As seguintes skills operam em nível global (`~/.gemini/config/skills/`) e estão automaticamente disponíveis para este workspace:
* **`interface-design`:** Craft-first design para dashboards, componentes e páginas interativas.
* **`code-review`:** Revisão técnica de PRs, diffs, segurança e boas práticas de código.
* **`skill-creator`:** Desenvolvimento e benchmarking de novas skills para agentes.
* **`managing-python-dependencies`:** Gerenciamento seguro de ambientes e pacotes Python com `uv`.

---

## 🏗️ Padrões Arquiteturais do Projeto
* **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide React.
* **Backend BaaS:** Supabase (PostgreSQL 15+, RLS, Edge Functions, Realtime, Storage).
* **Ambiente:** Docker & Docker Compose (`http://localhost:3070`).
* **Deploy:** Script PowerShell FTP (`scripts/deploy-dev.ps1`) para Hostinger.
