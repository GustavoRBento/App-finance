# CHANGELOG - Sistema Financeiro Pessoal

**Formato:** Baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/)
**Versionamento:** [Semantic Versioning](https://semver.org/lang/pt-BR/)

> **NOTA:** O histórico de alterações anteriores a esta documentação não está disponível. Este changelog começa a partir da criação da estrutura de documentação em 2026-12-22.

---

## [1.0.0] - 2026-12-22

### Adicionado
- **Estrutura inicial do projeto** (monorepo npm workspaces)
  - `backend/`: Fastify + TypeScript + Prisma
  - `frontend/`: Next.js 14 + React 18 + Tailwind CSS
- **Banco de dados (PostgreSQL + Prisma)**
  - Model `Category`: id, name, description, type, color, icon, archived, timestamps
  - Model `Transaction`: id, description, amountCents, type, date, categoryId, timestamps
  - Índices em Transaction: date, categoryId, type
  - Seed com 6 categorias padrão (Salário, Freelance, Luz, Água, Internet, Mercado)
- **API Backend (Fastify)**
  - `GET /health` - Health check
  - `GET /api/categories` - Listar (filtro `archived: false` por padrão)
  - `GET /api/categories?includeArchived=true` - Listar todas
  - `GET /api/categories/:id` - Buscar por ID
  - `POST /api/categories` - Criar (validação Zod)
  - `PUT /api/categories/:id` - Atualizar (partial, validação Zod)
  - `PATCH /api/categories/:id/archive` - Arquivar/Desarquivar
  - `DELETE /api/categories/:id` - Excluir (auto-arquiva se tem transações)
  - `DELETE /api/categories/:id?force=true` - Exclusão forçada
  - `GET /api/transactions` - Listar com filtros (month, categoryId, type)
  - `GET /api/transactions/:id` - Buscar por ID
  - `POST /api/transactions` - Criar (valida categoria + tipo compatível)
  - `PUT /api/transactions/:id` - Atualizar
  - `DELETE /api/transactions/:id` - Excluir
  - `GET /api/summary?month=YYYY-MM` - Resumo mensal (totais + por categoria)
- **Frontend - Dashboard**
  - Abas: Dashboard / Categorias
  - Seletor de mês (navegação ◀ ▶ + label "Mês Ano")
  - 3 Cards: Entradas (verde), Saídas (vermelho), Saldo (verde/vermelho)
  - Gráfico barras: Entradas vs Saídas (Recharts, vertical)
  - Gráfico barras: Por categoria (ordenado desc, cores das categorias)
  - Lista de transações do mês com: ícone Lucide real, descrição, categoria, data, valor (+/-), botão excluir
  - Loading states (skeletons) e empty states
- **Frontend - Categorias (CategoriesManager)**
  - Listagem agrupada: Entradas / Saídas
  - Toggle "Ver Arquivadas" / "Ocultar Arquivadas"
  - Card por categoria com: círculo colorido + ícone emoji, nome, descrição, tipo, badge "Arquivada"
  - Menu de três pontos (⋮) com ações:
    - Editar → abre modal pré-preenchido
    - Arquivar/Desarquivar → PATCH /archive
    - Excluir → modal inteligente:
      - Sem transações: exclui direto
      - Com transações: oferece "Arquivar" (padrão) ou "Excluir Mesmo Assim" (force)
      - Arquivada: "Excluir Permanentemente"
  - Botão "Nova Categoria"
- **Frontend - Formulários**
  - `CategoryForm`: Modal reutilizado (criar/editar via `initialData`)
    - Nome, Descrição, Tipo (select), Cor (grid visual 12 cores + color picker), Ícone (grid visual 24 ícones Lucide)
    - Validação Zod + React Hook Form
  - `TransactionForm`: Modal separado para Entrada/Saída
    - Descrição, Valor (R$ → centavos), Data, Categoria (select filtrado por tipo + não arquivadas)
    - Validação tipo transação = tipo categoria
- **UI Components (shadcn/ui customizado)**
  - Button, Input, Select, Label, Card, Dialog (Radix UI)
  - Utilitários: `cn()` (clsx + tailwind-merge), formatação moeda/data/mês
- **Integração Frontend↔Backend**
  - TanStack Query v5 para cache/server state
  - Invalidação automática de queries após mutações
  - API client centralizado em `src/lib/api.ts`
  - Tipos TypeScript compartilhados em `src/types/index.ts`

### Corrigido
- **Prisma Schema**: Adicionado campo `archived` Boolean @default(false) em Category
- **TransactionForm**: Corrigido `queryFn` para usar arrow function `() => getCategories()`
- **Dashboard**: Corrigido `queryFn` para `getCategories()` no useQuery de categorias

### Build & Deploy
- ✅ Backend: `npm run build` (tsc) - Sucesso
- ✅ Frontend: `npm run build` (next build) - Sucesso
- ✅ Backend dev: `npm run dev` (tsx watch) - Funcionando na porta 3001
- ✅ Frontend dev: `npm run dev` (next dev) - Funcionando na porta 3000

---

## [Unreleased]

### Planejado
- Edição de transação no frontend (reutilizar TransactionForm)
- Filtros avançados na listagem de transações
- Testes automatizados (unit, integration, e2e)
- CI/CD GitHub Actions

---

## Convenções de Commit

Este projeto segue [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):

| Tipo | Descrição |
|------|-----------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Documentação |
| `style` | Formatação (sem mudança de lógica) |
| `refactor` | Refatoração (sem mudança de comportamento) |
| `test` | Testes |
| `chore` | Manutenção, dependências, build |
| `perf` | Performance |

Exemplos:
- `feat(categories): adicionar arquivamento de categorias`
- `fix(transactions): corrigir validação de valor negativo`
- `docs: atualizar STATUS.md com validação do dashboard`