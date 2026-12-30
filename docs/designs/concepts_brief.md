# ICENV Portal: Transição para Informações Oficiais e Eliminação de Mocks

* **Author:** Equipe Técnica ICENV (Sandro Freitas & Antigravity Swarm)
* **Date:** 2026-11-07

## Overview

O portal oficial da Igreja Cristã Evangélica Nova Vida em São Paulo (ICENV) possui em sua base de código (`src/data.ts` e componentes) registros sintéticos gerados por modelos de linguagem (pastor com nome fictício "Rev. Marcos S. Oliveira", presbíteros inventados, sermões com links demonstrativos e eventos simulados). Essa divergência entre o código e a realidade impede que o portal avance com segurança para o domínio de produção.

Esta refatoração reconstrói a camada de dados e conteúdo do site institucional utilizando exclusivamente informações canônicas e fidedignas extraídas do **Memorial Institucional da ICENV** (`main_vault/05_Areas/02_Igreja/ICENV_Memoria_Institucional.md`), da nova **Identidade Visual Oficial 2026** (`ID_Visual`), do canal oficial do **Instagram** (`@icenovavidasp`) e do arquivo oficial **`sermonario2026.pdf`**.

A entrega segue o fluxo de isolamento em três estágios:
1. **Ambiente Local (Dev):** Validação técnica em container Docker (`http://localhost:3000`).
2. **Ambiente Provisório (Homologação):** Publicação via FTP em `https://limegreen-salamander-658473.hostingersite.com/` para auditoria e aprovação formal da diretoria/liderança.
3. **Ambiente de Produção:** Publicação final no domínio canônico `https://icenvsp.com.br/` somente após chancela executiva formal.

## Analysis (Multi-Lens Goldfish Review)

### 1. egm-design (UX, Ergonomia e Design System)
* **Consistência de Tokens 2026:** Aplicação estrita da paleta oficial aprovada no manual da Charis Design Gráfico: `#0C3945` (Deep Teal), `#2A8182` (Teal Renovação), `#515252` (Grafite Equilíbrio) e `#BBD2D0` (Ice Blue). Tipografia com **Quartens** para títulos/display e **Century Gothic / Inter** para corpo e UI.
* **Ergonomia e Empty States / Sparse Data:** Ao remover os 12 sermões fictícios do YouTube, a interface não deve exibir lacunas esqueléticas. A seção de sermões deve dar protagonismo solene à **Tabela de Exposição Bíblica do Sermonário 2026** (Mateus e Advento), com botão de download direto do PDF oficial e card institucional para o Instagram oficial (`@icenovavidasp`) para avisos de pregações e transmissões.
* **Apresentação da Liderança:** Substituição de fotos genéricas de bancos de imagem (Unsplash) por cards institucionais limpos e tipográficos destacando o Pastor Titular **Pr. Vinicius Araújo Ferreira**, a Mesa Administrativa, o Presbitério e a Diaconia.

### 2. egm-codebase-details (Exploração de Código e Purga de Mocks)
* **Inventário de Purga em `src/data.ts`:**
  * **Assinatura Pastoral:** Troca de `"Rev. Marcos S. Oliveira"` por `"Pr. Vinicius Araújo Ferreira"`.
  * **Horários Canônicos:** Alinhamento de Domingo (EBD 9h30 & Culto Solene 18h00) e Terça-feira (Oração e Estudo Bíblico 20h00), corrigindo incongruência no dicionário EN (que trazia horários divergentes).
  * **Endereço Sede:** `"Rua Luiz Antônio dos Santos, 54, Santana / Mandaqui, São Paulo – SP, CEP 02460-000"`.
  * **Sermões:** Purga completa dos 12 sermões fictícios com links demonstrativos (`dQw4w9WgXcQ`).
  * **Carrossel:** Substituição dos slides fictícios ("Retiro de Jovens", "Concerto de Inverno") por frentes canônicas reais:
    1. Cultos e EBD semanais;
    2. Sermonário 2026 (Série expositiva em Mateus);
    3. Ação Social "Corpo & Alma";
    4. Formação: Curso "Básico de Gestão Financeira".

### 3. egm-zoom-out (Arquitetura e Pragmatismo)
* **Eliminação de Riscos à Reputação:** Em uma congregação centenária estabelecida em Santana/Mandaqui desde 1912, a presença de nomes e cultos simulados prejudica a seriedade institucional perante a comunidade e a denominação (MEAR/ICEB).
* **Simplicidade de Camada:** Manter os dados canônicos em `src/data.ts` como projeção tipada estática garante First Contentful Paint imediato (< 0.5s), zero dependência de queries instáveis e build determinístico.

### 4. egm-comprehension (Rigor Doutrinário e Terminológico)
* **Padronização Conceitual:** Uso de terminologia litúrgica correta ("Culto Solene", "Pregação Expositiva", "Escola Bíblica Dominical", "Ação Social Corpo & Alma", "Salão Social Sylvia Brown Fernandes").
* **Módulos do Curso Financeiro:** 1. *Dinheiro x Bíblia* (mordomia); 2. *Dinheiro x Consumo* (consciência); 3. *Dinheiro x Planejamento* (orçamento).
* **Bilinguismo Coerente:** Alinhamento dos termos em inglês para ministérios e governança ("Senior Pastor", "Ruling Elder", "Deacon", "Deaconess").

### 5. egm-implementation-readiness (Execução Segura)
* **Plano de Transição:**
  1. Limpeza em `src/data.ts` e compatibilização em `src/types.ts`.
  2. Blindagem de renderização nos componentes (`HomeView`, `SobreView`, `CultosView`, `SermoesView`, `EventosView`, `ContatoView`).
  3. Validação do build de produção dentro do container Docker local (`npm run build`).
  4. Deploy de homologação via `deploy-dev.ps1` para `https://limegreen-salamander-658473.hostingersite.com/`.
  5. Checklist de aceitação formal com a diretoria para autorização de produção.

### 6. egm-structural (Coesão Arquitetural)
* **Fonte Única da Verdade (SSOT):** O Memorial Institucional (`ICENV_Memoria_Institucional.md`) é a âncora soberana. O código do site torna-se sua visualização web.
* **Isolamento de Ambientes e Serviços:** Respeito à ADR-003, mantendo o site institucional isolado da aplicação de tesouraria (`tesouraria.icenvsp.com.br`) na VPS da Oracle.

## Goals vs. Non-Goals

### In-Scope Goals
* Higienização completa de `src/data.ts` e de qualquer componente com referências simuladas.
* Oficialização da liderança pastoral (Pr. Vinicius Araújo Ferreira), Mesa Administrativa, Presbitério e Diaconia.
* Destaque para o Sermonário 2026 oficial (`sermonario2026.pdf`) e agenda litúrgica regular.
* Apresentação dos ministérios autênticos: Ação Social "Corpo & Alma", Capacitação Financeira Bíblica e Salão Sylvia Brown Fernandes.
* Garantia de links oficiais: Instagram `@icenovavidasp` e mapa para Santana/Mandaqui.
* Publicação exclusiva no ambiente de homologação (`https://limegreen-salamander-658473.hostingersite.com/`) via `deploy-dev.ps1`.

### Out-of-Scope Non-Goals
* Deploy imediato no domínio de produção `https://icenvsp.com.br/` (condicionado à aprovação formal).
* Criação de tabelas dinâmicas no Supabase para dados que já são estáveis no Memorial Institucional.
* Inclusão de fotos pessoais de membros ou obreiros sem material oficial tratado pela assessoria de comunicação.

## Alternatives Weighed

1. **Manter dados demonstrativos até o envio de fotos pela diretoria:**
   * *Rejeitado:* Manter nomes e sermões inventados no ar causou a estagnação do portal em produção e gera confusão institucional para visitantes reais da Zona Norte de SP.
2. **Substituir todo o conteúdo dinâmico por 'Em Breve' genérico:**
   * *Rejeitado:* Deixa o portal com aspecto inacabado ou abandonado. O Memorial Institucional já contém substância histórica, doutrinária e de governança suficiente para preencher o site com dignidade e precisão.
3. **Reescrever o frontend do zero em outro framework:**
   * *Rejeitado:* A arquitetura atual em React 19 + Vite 6 + Tailwind CSS v4 com os novos tokens visuais e componentes responsivos está pronta e saudável; o problema residia no conteúdo dos nós de dados.

## Key Decisions & Staging for Next Steps

* **Decisão 1:** A fonte única da verdade para dados institucionais é o Memorial Institucional (`G:\Meu Drive\main_vault\05_Areas\02_Igreja\ICENV_Memoria_Institucional.md`).
* **Decisão 2:** Eliminação de 100% dos dados sintéticos em `src/data.ts` (sermões fictícios, pastor fictício e eventos inventados).
* **Decisão 3:** A seção de sermões passa a ser estruturada em torno do Sermonário 2026 oficial (exposição em Mateus e Advento), com download do PDF e link para as transmissões do Instagram.
* **Decisão 4:** O fluxo de validação será restrito a Local (`localhost:3000`) ➔ Provisório (`https://limegreen-salamander-658473.hostingersite.com/`).
