# ROADMAP - Sistema Financeiro Pessoal

**Última atualização:** 2026-12-22

---

## PRIORIZAÇÃO

| Prioridade | Critério |
|------------|----------|
| 🔴 **CRÍTICA** | Bloqueia uso básico ou segurança |
| 🟠 **ALTA** | Funcionalidade core esperada |
| 🟡 **MÉDIA** | Melhoria significativa de UX |
| 🟢 **BAIXA** | Nice-to-have, não essencial |

---

## SPRINT 1 - FUNDAÇÃO E VALIDAÇÃO (Atual)

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| Validar Dashboard completo | 🟠 ALTA | 🟡 AGUARDANDO VALIDAÇÃO | - | Cards, seletor mês, gráficos, lista transações |
| Validar Categorias (CRUD + Arquivar) | 🟠 ALTA | 🟡 AGUARDANDO VALIDAÇÃO | - | Modal criar/editar, menu ⋮, exclusão inteligente |
| Validar Transações (Criar + Listar + Excluir) | 🟠 ALTA | 🟡 AGUARDANDO VALIDAÇÃO | - | Modal entrada/saída, filtro por categoria |
| Validar Resumo Mensal (API) | 🟠 ALTA | 🟡 AGUARDANDO VALIDAÇÃO | - | Totais, por categoria, histórico preservado |
| Correção: Edição de transação no frontend | 🟡 MÉDIA | ⏳ PENDENTE | 2h | Botão editar na listagem + modal reutilizado |

---

## SPRINT 2 - USABILIDADE E ROBUSTEZ

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| Edição de transação (frontend) | 🟡 MÉDIA | ⏳ PENDENTE | 2h | Reutilizar TransactionForm com `initialData` |
| Duplicar transação | 🟢 BAIXA | ⏳ PENDENTE | 1h | Botão "Duplicar" na listagem |
| Filtros avançados na listagem | 🟡 MÉDIA | ⏳ PENDENTE | 3h | Por categoria, tipo, intervalo de datas, valor |
| Ordenação clicável nos headers | 🟢 BAIXA | ⏳ PENDENTE | 1h | Data, valor, categoria, descrição |
| Paginação ou scroll infinito | 🟡 MÉDIA | ⏳ PENDENTE | 2h | Se > 50 transações/mês |
| Busca textual (descrição) | 🟢 BAIXA | ⏳ PENDENTE | 1h | Input search com debounce |

---

## SPRINT 3 - RELATÓRIOS E ANÁLISES

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| Comparativo mês a mês (gráfico linha) | 🟡 MÉDIA | ⏳ PENDENTE | 4h | Últimos 12 meses: entradas, saídas, saldo |
| Relatório por categoria (tabela) | 🟡 MÉDIA | ⏳ PENDENTE | 3h | Total, média, % do total, variação vs mês anterior |
| Exportar CSV/Excel | 🟡 MÉDIA | ⏳ PENDENTE | 2h | Transações do mês + resumo |
| Meta de gastos por categoria | 🟠 ALTA | ⏳ PENDENTE | 4h | Definir limite mensal, alerta visual (barra progresso) |
| Dashboard de metas | 🟢 BAIXA | ⏳ PENDENTE | 3h | Visão geral: categorias dentro/fora da meta |

---

## SPRINT 4 - RECORRÊNCIA E AUTOMÁTICO

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| Transações recorrentes (fixas) | 🟠 ALTA | ⏳ PENDENTE | 6h | Frequência: mensal, quinzenal, semanal; dia fixo |
| Geração automática de recorrentes | 🟠 ALTA | ⏳ PENDENTE | 4h | Job diário (cron) ou ao abrir app |
| Edição em lote de recorrentes | 🟡 MÉDIA | ⏳ PENDENTE | 3h | "Aplicar a todas futuras" |
| Lembretes de contas a vencer | 🟡 MÉDIA | ⏳ PENDENTE | 3h | Notificação toast/browser 3 dias antes |

---

## SPRINT 5 - DADOS E INTEGRAÇÕES

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| Importar OFX/CSV (banco) | 🟠 ALTA | ⏳ PENDENTE | 6h | Parser OFX + mapeamento categorias |
| Backup/Restore (JSON) | 🟡 MÉDIA | ⏳ PENDENTE | 2h | Botão exportar/importar dados completos |
| Sincronização multi-device | 🟢 BAIXA | ⏳ PENDENTE | 8h | Supabase/Firebase ou self-hosted |
| API pública (read-only) | 🟢 BAIXA | ⏳ PENDENTE | 3h | Token para integrações externas |

---

## SPRINT 6 - AUTENTICAÇÃO E MULTI-USUÁRIO (OPCIONAL)

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| Auth: Email/Password + JWT | 🔴 CRÍTICA | ⏳ PENDENTE | 8h | NextAuth.js ou custom |
| Auth: OAuth (Google, GitHub) | 🟡 MÉDIA | ⏳ PENDENTE | 3h | NextAuth providers |
| Multi-tenant (famílias) | 🟢 BAIXA | ⏳ PENDENTE | 8h | Workspace compartilhado, permissões |
| Auditoria de ações | 🟢 BAIXA | ⏳ PENDENTE | 3h | Log de criações/edições/exclusões |

---

## SPRINT 7 - QUALIDADE TÉCNICA

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| Testes unitários (Vitest/Jest) | 🟡 MÉDIA | ⏳ PENDENTE | 8h | Utils, validators, hooks, api |
| Testes integração (Supertest) | 🟡 MÉDIA | ⏳ PENDENTE | 6h | Rotas API, Prisma |
| Testes E2E (Playwright/Cypress) | 🟡 MÉDIA | ⏳ PENDENTE | 8h | Fluxos críticos: criar categoria → transação → resumo |
| CI/CD (GitHub Actions) | 🟡 MÉDIA | ⏳ PENDENTE | 4h | Lint, typecheck, test, build, deploy |
| Storybook (componentes UI) | 🟢 BAIXA | ⏳ PENDENTE | 4h | Documentação visual dos componentes |

---

## SPRINT 8 - PERFORMANCE E OBSERVABILIDADE

| Item | Prioridade | Status | Esforço | Descrição |
|------|------------|--------|---------|-----------|
| React Query: cache otimizado | 🟡 MÉDIA | ⏳ PENDENTE | 2h | staleTime, prefetch, suspense |
| Virtualização listas grandes | 🟢 BAIXA | ⏳ PENDENTE | 3h | @tanstack/react-virtual |
| Logs estruturados (Pino) | 🟢 BAIXA | ⏳ PENDENTE | 2h | Backend: request/response, errors |
| Métricas (Prometheus/Grafana) | 🟢 BAIXA | ⏳ PENDENTE | 4h | Latência, throughput, errors |
| Health check profundo (DB, ext APIs) | 🟢 BAIXA | ⏳ PENDENTE | 1h | `/health/ready`, `/health/live` |

---

## BACKLOG (SEM PRIORIDADE DEFINIDA)

| Item | Categoria | Descrição |
|------|-----------|-----------|
| Modo escuro/claro (toggle) | UI | Tailwind dark mode + localStorage |
| Internacionalização (i18n) | UI | pt-BR / en-US |
| Atalhos de teclado | UX | `n` = nova transação, `/` = busca, `m` = mudar mês |
| PWA (offline-first) | Plataforma | Service Worker, manifest, install prompt |
| Gráficos: pizza/donut (distribuição) | Relatórios | Alternativa ao barras |
| Anotações em transações | Transações | Campo "observações" livre |
| Anexos (comprovantes) | Transações | Upload imagem/PDF, S3/local |
| Categorias pai/filho (hierarquia) | Categorias | Ex: "Transporte" → "Uber", "Ônibus" |
| Regras de categorização automática | Inteligente | Se descrição contém "Uber" → categoria "Transporte" |
| Dashboard customizável (widgets) | UX | Drag-drop, mostrar/esconder cards |
| Compartilhamento de relatório (link público) | Relatórios | Token temporário, view-only |

---

## DECISÕES TÉCNICAS PENDENTES

| Decisão | Opções | Recomendação |
|---------|--------|--------------|
| Banco de dados multi-tenant | Row-level security (PostgreSQL) vs schema por tenant | RLS nativo do PostgreSQL |
| Autenticação | NextAuth.js vs JWT custom | NextAuth.js (menos código, mais seguro) |
| Hospedagem | Vercel + Railway/Render vs VPS | Vercel (frontend) + Railway (backend+DB) |
| Processamento recorrentes | Cron job (node-cron) vs BullMQ + Redis | BullMQ se escalar, cron job por enquanto |
| Upload arquivos | Local (volume) vs S3 (AWS/Cloudflare R2) | R2 (gratuito até 10GB/mês) |

---

## MÉTRICAS DE SUCESSO POR SPRINT

| Sprint | Métrica | Target |
|--------|---------|--------|
| 1 | % funcionalidades validadas pelo usuário | 100% core |
| 2 | Tempo médio para criar transação | < 15s |
| 3 | Relatórios gerados/semana | > 5 |
| 4 | Transações manuais vs automáticas | > 50% automáticas |
| 5 | Importações bem-sucedidas | > 95% |
| 6 | Usuários ativos (se multi-user) | N/A |
| 7 | Cobertura de testes | > 80% |
| 8 | P95 latência API | < 200ms |