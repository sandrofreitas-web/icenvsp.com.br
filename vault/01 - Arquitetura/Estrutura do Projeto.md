# 🏗️ Estrutura do Projeto

tags: #projeto #arquitetura #componentes
related: [[🏠 Início]] · [[Git — Branches e Histórico]] · [[Design System]]

---

## Stack Tecnológica

| Camada | Tecnologia | Versão |
|---|---|---|
| Framework UI | React | 19 |
| Build Tool | Vite | 6.x |
| Linguagem | TypeScript | ~5.8 |
| Estilização | TailwindCSS | v4 |
| Ícones | Lucide React | ^0.546 |
| Animações | Motion (Framer) | ^12 |
| Backend/DB | Supabase | ^2.110 |
| Runtime Dev | Docker + Node | 22-alpine |

---

## 📁 Estrutura de Diretórios

```text
icenv_site/
│
├── 📂 src/                        ← Código-fonte principal
│   ├── App.tsx                    ← Root: roteamento entre views
│   ├── config.ts                  ← Flags de ambiente (ex: IS_LIMITED_MODE)
│   ├── main.tsx                   ← Entry point do React
│   ├── data.ts                    ← Conteúdo estático + dicionário PT/EN
│   ├── types.ts                   ← Tipos TypeScript globais
│   ├── index.css                  ← Estilos globais + tokens CSS
│   ├── vite-env.d.ts              ← Tipagens do Vite
│   │
│   ├── 📂 assets/                 ← Logos importados pelo Vite (6 arquivos)
│   │   └── 📂 images/             ← Fotos otimizadas e logo da denominação
│   │
│   ├── 📂 components/
│   │   ├── TopNavBar.tsx          ← Navegação superior (mobile + desktop)
│   │   ├── StagingBanner.tsx      ← Aviso de ambiente de homologação
│   │   ├── Footer.tsx             ← Rodapé institucional
│   │   ├── HomeView.tsx           ← Página Inicial (hero + eventos + sermões)
│   │   ├── SobreView.tsx          ← Sobre a Igreja (história + liderança)
│   │   ├── CultosView.tsx         ← Horários e liturgia dos cultos
│   │   ├── SermoesView.tsx        ← Biblioteca de sermões/pregações
│   │   ├── EventosView.tsx        ← Agenda de eventos
│   │   ├── ContatoView.tsx        ← Formulário + mapa de localização
│   │   ├── AdminView.tsx          ← Shell do painel administrativo (autenticado)
│   │   ├── ChurchLogo.tsx         ← Logo da ICE Nova Vida
│   │   ├── DenominationLogo.tsx   ← Logo da denominação ICE
│   │   └── 📂 admin/              ← Módulos do painel admin (7 componentes)
│   │       ├── AdminLoginView.tsx
│   │       ├── AdminSetupView.tsx
│   │       ├── SermonsTab.tsx
│   │       ├── EventsTab.tsx
│   │       ├── SchedulesTab.tsx
│   │       ├── CarouselTab.tsx
│   │       └── MessagesTab.tsx
│   │
│   └── 📂 lib/
│       ├── supabase.ts            ← Cliente Supabase + queries
│       ├── notifications.ts       ← Helpers de WhatsApp e e-mail
│       └── mealPublicEvents.ts    ← Integração pública de eventos/refeições
│
├── 📂 public/
│   ├── favicon.ico
│   ├── 📂 brand/                  ← Favicons e variantes do kit de marca (13 arquivos)
│   └── 📂 docs/                   ← PDFs públicos (ex: sermonario2026.pdf)
│
├── 📂 scripts/
│   ├── deploy-dev.ps1             ← Deploy FTPS para homologação
│   └── deploy-prod.ps1            ← Deploy FTPS para produção
│
├── 📂 supabase/
│   └── schema.sql                 ← Schema do banco Supabase (tabelas + RLS)
│
├── 📂 docs/
│   ├── v2-UPGRADE-GUIDE.md
│   └── 📂 designs/                ← Especificações e rascunhos de design
│
├── 📂 vault/                      ← Documentação do projeto (Obsidian)
├── 📂 dist/                       ← Build de produção (gerado pelo Vite)
│
├── Dockerfile                     ← Imagem Node 22-alpine (npm ci)
├── docker-compose.yml             ← Orquestração local (127.0.0.1:3070 → 3000)
├── .dockerignore                  ← Exclui .env*, docs, vault, scripts, supabase, *.zip
├── .gitignore
├── AGENTS.md                      ← Diretrizes e skills do agente
├── DESIGN.md                      ← Identidade Visual Oficial ICENV 2026
├── README.md
├── index.html                     ← lang="pt-BR"
├── tsconfig.json
├── vite.config.ts
├── package.json
└── package-lock.json
```

---

## 🖥️ Roteamento de Views

O arquivo `App.tsx` controla qual view é exibida via `useState`:

```typescript
// Aba ativa inicial
const [activeTab, setActiveTab] = useState<ActiveTab>(IS_LIMITED_MODE ? 'cultos' : 'home');

// Switch de roteamento
switch (activeTab) {
  case 'home'    → HomeView
  case 'sobre'   → SobreView
  case 'cultos'  → CultosView
  case 'sermoes' → SermoesView
  case 'eventos' → EventosView
  case 'contato' → ContatoView
  case 'admin'   → AdminView
}
```

---

## 🌐 Multi-idioma

O site suporta **Português (pt)** e **Inglês (en)** via dicionário centralizado em `src/data.ts`:

```typescript
export const DICTIONARY = {
  pt: { navHome: 'Início', ... },
  en: { navHome: 'Home', ... }
}
```

O idioma é controlado pelo `TopNavBar` e propagado via props para todos os componentes.

---

## 🗄️ Dados Dinâmicos vs. Estáticos

| Dado | Fonte | Fallback |
|---|---|---|
| Sermões | Supabase (`sermons`) | `SERMONS` em `data.ts` |
| Eventos | Supabase (`events`) | `EVENTS` em `data.ts` |
| Liderança | `data.ts` (estático) | — |
| Horários de Culto | Supabase (`weekly_schedules`) | `data.ts` |
| Conteúdo histórico | `data.ts` (estático) | — |
