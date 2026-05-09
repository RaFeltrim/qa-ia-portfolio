# qa-ia-portfolio

> **Hub central do portfólio QA + IA de Rafael Feltrim.**  
> Projetos organizados pelos 4 pilares do framework de posicionamento SDET.

[![Portfolio](https://img.shields.io/badge/Portfolio-rafeltrim.github.io-6d28d9?style=flat-square)](https://rafeltrim.github.io/portfolio)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rafael--feltrim--me-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/rafael-feltrim-me)

---

## Os 4 Pilares

Este repositório documenta e conecta projetos reais estruturados em torno de quatro frentes de competência SDET:

```
qa-ia-portfolio/
├── p01-app-qa-ia/          # Ciclo completo: produto + automação + IA
├── p02-api-contratos/      # Testes de contrato, JSON Schema, CI/CD
├── p03-legado-robot/       # Robot Framework, auditorias técnicas, legado
├── p04-poc-ia/             # AI Agents, LLM-as-a-Judge, Gherkin generation
├── templates/              # Starters reutilizáveis para novos projetos
│   ├── playwright/
│   ├── robot-framework/
│   └── gherkin/
└── .github/
    └── workflows/
        ├── quality-gate.yml    # Gate padrão para todos os PRs
        └── playwright.yml      # Suite E2E com report automático
```

---

## P·01 — App + QA + IA

| Projeto | Descrição | Status |
|---------|-----------|--------|
| [Executive QA View](https://github.com/RaFeltrim/Executive-QA-View) | Ecossistema proprietário de QA com Gemini AI. 73/73 testes em produção. | ✅ Live |
| [SIBiSC — Hub Cultural](https://github.com/RaFeltrim/Web_e_Mobile) | App bibliotecas de São Carlos. QA documentado: 22 cenários funcionais + 17 OWASP. | ✅ QA Docs |

---

## P·02 — API & Contratos

| Projeto | Descrição | Status |
|---------|-----------|--------|
| [Lasy AI CRM](https://github.com/RaFeltrim/lasy-ai-crm) | CRM Next.js 14 com Playwright + Contract Testing + Supabase Realtime. | ✅ Live |
| [QA Guide](https://github.com/RaFeltrim/QA-Guide) | Open source. Trilhas de aprendizado do estágio ao sênior. Bilíngue PT/EN. | ✅ Open Source |

---

## P·03 — Legado + Robot Framework

| Projeto | Descrição | Status |
|---------|-----------|--------|
| [SIGECO](https://github.com/RaFeltrim/sigeco-condo-access) | Sistema condominial com 112 commits. Cypress + Page Objects + Socket.IO. | 🔄 Ativo |
| MKP Manager | Gestão de marketplace com automação Playwright (privado). 83% ganho de eficiência. | 🔒 Privado |

---

## P·04 — POC de IA

| Projeto | Descrição | Status |
|---------|-----------|--------|
| [us-avaliator](https://github.com/RaFeltrim/us-avaliator) | Framework multi-agente: lê User Stories e gera Gherkin + planos de teste (Claude API). | ✅ Open Source |
| [Secure AI Studio](https://github.com/RaFeltrim/secure-ai-studio) | Plataforma corporativa com Zero Data Retention, LGPD e Hinton Framework. | ✅ Open Source |

---

## CI/CD em todos os PRs

Todo projeto neste portfólio tem um quality gate automático. Veja o template em [`.github/workflows/quality-gate.yml`](.github/workflows/quality-gate.yml).

**O que roda em cada PR:**
1. Lint + type-check
2. Suite de testes (Playwright ou Robot Framework)
3. Upload do report HTML como artefato
4. Comentário automático no PR com resumo de cobertura

---

## Como usar os templates

```bash
# Clonar o hub
git clone https://github.com/RaFeltrim/qa-ia-portfolio.git

# Copiar template Playwright para um novo projeto
cp -r qa-ia-portfolio/templates/playwright/ meu-projeto/tests/
```

---

## Filosofia

> *"Automação sem observabilidade é falsa sensação de segurança."*

- **Shift Left** — qualidade desde os requisitos, não no final do sprint
- **Evidências mensuráveis** — cada suite tem SLA de cobertura documentado
- **IA como multiplicador** — não substitui o QA, amplifica o alcance dele

---

**Rafael Feltrim** · QA Pleno & SDET · Foursys · São Carlos, SP
