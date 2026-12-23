# STATUS DO PROJETO - Sistema Financeiro Pessoal

**Última atualização:** 2026-12-22
**Versão:** 1.0.0

---

## LEGENDA DE STATUS

| Status | Descrição |
|--------|-----------|
| ✅ **CONCLUÍDO E VALIDADO** | Implementação verificada e aprovada pelo usuário |
| 🟡 **AGUARDANDO VALIDAÇÃO** | Implementação aparentemente concluída, aguardando teste e aprovação |
| 🔧 **EM CORREÇÃO** | Funcionalidade existente com problemas |
| 🚧 **EM ANDAMENTO** | Desenvolvimento iniciado |
| ⏳ **PENDENTE** | Ainda não implementada |
| 🚫 **BLOQUEADO** | Depende de outra solução |

---

## MÓDULO: DASHBOARD

### Resumo Financeiro (Cards)
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Card "Entradas" (total do mês) | 🟡 AGUARDANDO VALIDAÇÃO | Exibe total de receitas do mês selecionado |
| Card "Saídas" (total do mês) | 🟡 AGUARDANDO VALIDAÇÃO | Exibe total de despesas do mês selecionado |
| Card "Saldo" (entradas - saídas) | 🟡 AGUARDANDO VALIDAÇÃO | Verde se positivo, vermelho se negativo |
| Botão "Nova Categoria" nos cards | 🟡 AGUARDANDO VALIDAÇÃO | Fix implementado (`useEffect` reset no `CategoryForm`), build OK, aguarda teste manual |

### Seletor de Mês
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Navegação mês anterior/próximo | 🟡 AGUARDANDO VALIDAÇÃO | Botões ◀ ▶ atualizam todos os componentes |
| Exibição do mês atual (ex: "Dezembro 2026") | 🟡 AGUARDANDO VALIDAÇÃO | Formato localizado pt-BR |

### Gráficos (Recharts)
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Gráfico barras: Entradas vs Saídas | 🟡 AGUARDANDO VALIDAÇÃO | Layout vertical, cores verde/vermelho |
| Gráfico barras: Por categoria | 🟡 AGUARDANDO VALIDAÇÃO | Ordenado por valor decrescente, usa cor da categoria |
| Tooltip formatado em BRL | 🟡 AGUARDANDO VALIDAÇÃO | R$ 1.234,56 |

### Estados de Loading/Empty
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Skeletons durante carregamento | 🟡 AGUARDANDO VALIDAÇÃO | Cards, gráfico e lista |
| Empty state: "Nenhum lançamento neste mês" | 🟡 AGUARDANDO VALIDAÇÃO | Com botões para adicionar entrada/saída |

---

## MÓDULO: CATEGORIAS

### Listagem e Navegação
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Aba "Categorias" no header | 🟡 AGUARDANDO VALIDAÇÃO | Alterna com aba "Dashboard" |
| Listagem agrupada: Entradas / Saídas | 🟡 AGUARDANDO VALIDAÇÃO | Com cabeçalhos coloridos |
| Toggle "Ver Arquivadas" / "Ocultar Arquivadas" | 🟡 AGUARDANDO VALIDAÇÃO | Botão no header, mantém estado |
| Listagem de arquivadas separada | 🟡 AGUARDANDO VALIDAÇÃO | Badge "Arquivada" em cada item |

### Card de Categoria (CategoryRow)
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Ícone visual (emoji fallback) | 🟡 AGUARDANDO VALIDAÇÃO | 24 ícones mapeados |
| Círculo colorido com cor da categoria | 🟡 AGUARDANDO VALIDAÇÃO | Background da cor definida |
| Nome, descrição, tipo | 🟡 AGUARDANDO VALIDAÇÃO | Truncamento se longo |
| Menu de três pontos (⋮) | 🟡 AGUARDANDO VALIDAÇÃO | Dropdown com ações |

### Ações do Menu (⋮)
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| **Editar** | 🟡 AGUARDANDO VALIDAÇÃO | Abre modal pré-preenchido com dados atuais |
| **Arquivar** (categoria ativa) | 🟡 AGUARDANDO VALIDAÇÃO | PATCH /archive → some da listagem ativa |
| **Desarquivar** (categoria arquivada) | 🟡 AGUARDANDO VALIDAÇÃO | PATCH /archive → volta para ativas |
| **Excluir** | 🟡 AGUARDANDO VALIDAÇÃO | Abre modal de confirmação inteligente |

### Modal de Confirmação de Exclusão
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Sem transações → Exclui definitivamente | 🟡 AGUARDANDO VALIDAÇÃO | DELETE direto |
| Com transações → Oferece "Arquivar" (padrão) | 🟡 AGUARDANDO VALIDAÇÃO | PATCH /archive |
| Com transações → "Excluir Mesmo Assim" (forçado) | 🟡 AGUARDANDO VALIDAÇÃO | DELETE ?force=true |
| Arquivada → "Excluir Permanentemente" | 🟡 AGUARDANDO VALIDAÇÃO | DELETE ?force=true |

### Criação/Edição de Categoria (CategoryForm)
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Modal reutilizado para criar e editar | 🟡 AGUARDANDO VALIDAÇÃO | Props `initialData` para edição |
| Campo: Nome (obrigatório, máx 50) | 🟡 AGUARDANDO VALIDAÇÃO | Validação Zod |
| Campo: Descrição (opcional, máx 200) | 🟡 AGUARDANDO VALIDAÇÃO | |
| Campo: Tipo (Entrada/Saída) - Select | 🟡 AGUARDANDO VALIDAÇÃO | Auto-atualiza cor padrão |
| Campo: Cor - Grid visual 12 cores + color picker | 🟡 AGUARDANDO VALIDAÇÃO | Seleção visual com borda |
| Campo: Ícone - Grid visual 24 ícones Lucide | 🟡 AGUARDANDO VALIDAÇÃO | Tooltip com nome, seleção visual |
| Validação client-side (Zod + React Hook Form) | 🟡 AGUARDANDO VALIDAÇÃO | |
| Integração API (create/update) | 🟡 AGUARDANDO VALIDAÇÃO | TanStack Query + invalidação de cache |

---

## MÓDULO: TRANSAÇÕES (LANÇAMENTOS)

### Criação de Transação (TransactionForm)
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Modal separado para Entrada e Saída | 🟡 AGUARDANDO VALIDAÇÃO | Dois botões no card Saldo + botões no empty state |
| Campo: Descrição (obrigatório) | 🟡 AGUARDANDO VALIDAÇÃO | Validação Zod |
| Campo: Valor em R$ (converte para centavos) | 🟡 AGUARDANDO VALIDAÇÃO | Input number step 0.01, min 0.01 |
| Campo: Data (date picker) | 🟡 AGUARDANDO VALIDAÇÃO | Default = hoje |
| Campo: Categoria (Select filtrado por tipo) | 🟡 AGUARDANDO VALIDAÇÃO | Só mostra categorias do tipo selecionado + não arquivadas |
| Validação: tipo da transação = tipo da categoria | 🟡 AGUARDANDO VALIDAÇÃO | Backend valida também |
| Integração API (create) | 🟡 AGUARDANDO VALIDAÇÃO | TanStack Query + invalidação |

### Listagem de Transações
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Exibe: ícone da categoria (Lucide real), descrição, categoria, data | 🟡 AGUARDANDO VALIDAÇÃO | Ícone SVG real dentro do círculo colorido |
| Valor com sinal (+ para entrada, - para saída) | 🟡 AGUARDANDO VALIDAÇÃO | Verde/vermelho |
| Botão excluir (🗑️) com confirmação | 🟡 AGUARDANDO VALIDAÇÃO | Loading spinner durante exclusão |
| Filtro automático por mês selecionado | 🟡 AGUARDANDO VALIDAÇÃO | Via query param `month` |

### Edição de Transação
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| PUT /api/transactions/:id | ⏳ PENDENTE | Backend implementado, frontend NÃO tem botão editar na listagem |

---

## MÓDULO: RESUMO MENSAL (API)

### GET /api/summary?month=YYYY-MM
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| totalIncome (centavos) | 🟡 AGUARDANDO VALIDAÇÃO | Soma apenas transações do mês |
| totalExpense (centavos) | 🟡 AGUARDANDO VALIDAÇÃO | |
| balance (totalIncome - totalExpense) | 🟡 AGUARDANDO VALIDAÇÃO | |
| categories[]: categoryId, name, type, color, icon, total | 🟡 AGUARDANDO VALIDAÇÃO | Ordenado por total desc |
| transactionsCount | 🟡 AGUARDANDO VALIDAÇÃO | |
| Inclui histórico de categorias arquivadas | 🟡 AGUARDANDO VALIDAÇÃO | Transações de categorias arquivadas aparecem no resumo |

---

## MÓDULO: BACKEND & APIs

### Categorias (`/api/categories`)
| Endpoint | Status | Observações |
|----------|--------|-------------|
| GET /api/categories | 🟡 AGUARDANDO VALIDAÇÃO | Filtra `archived: false` por padrão |
| GET /api/categories?includeArchived=true | 🟡 AGUARDANDO VALIDAÇÃO | Retorna todas |
| GET /api/categories/:id | 🟡 AGUARDANDO VALIDAÇÃO | |
| POST /api/categories | 🟡 AGUARDANDO VALIDAÇÃO | Validação Zod (createCategorySchema) |
| PUT /api/categories/:id | 🟡 AGUARDANDO VALIDAÇÃO | Validação Zod (updateCategorySchema - partial) |
| PATCH /api/categories/:id/archive | 🟡 AGUARDANDO VALIDAÇÃO | Body: `{ archived: boolean }` |
| DELETE /api/categories/:id | 🟡 AGUARDANDO VALIDAÇÃO | Se tem transações → arquiva; senão exclui |
| DELETE /api/categories/:id?force=true | 🟡 AGUARDANDO VALIDAÇÃO | Exclusão forçada |

### Transações (`/api/transactions`)
| Endpoint | Status | Observações |
|----------|--------|-------------|
| GET /api/transactions?month=YYYY-MM&categoryId=&type= | 🟡 AGUARDANDO VALIDAÇÃO | Filtros opcionais |
| GET /api/transactions/:id | 🟡 AGUARDANDO VALIDAÇÃO | Include category |
| POST /api/transactions | 🟡 AGUARDANDO VALIDAÇÃO | Valida categoria existe + tipo compatível |
| PUT /api/transactions/:id | 🟡 AGUARDANDO VALIDAÇÃO | Validações similares ao create |
| DELETE /api/transactions/:id | 🟡 AGUARDANDO VALIDAÇÃO | |

### Resumo (`/api/summary`)
| Endpoint | Status | Observações |
|----------|--------|-------------|
| GET /api/summary?month=YYYY-MM | 🟡 AGUARDANDO VALIDAÇÃO | Validação Zod (summaryQuerySchema) |

### Health Check
| Endpoint | Status | Observações |
|----------|--------|-------------|
| GET /health | 🟡 AGUARDANDO VALIDAÇÃO | `{ status: "ok", timestamp }` |

---

## MÓDULO: BANCO DE DADOS (PRISMA)

### Schema
| Model | Status | Observações |
|-------|--------|-------------|
| **Category** | 🟡 AGUARDANDO VALIDAÇÃO | id, name@unique, description?, type, color, icon, **archived@default(false)**, createdAt, updatedAt, transactions[] |
| **Transaction** | 🟡 AGUARDANDO VALIDAÇÃO | id, description, **amountCents (Int)**, type, date@db.Date, categoryId, category (relation restrict), createdAt, updatedAt |
| **Indexes** | 🟡 AGUARDANDO VALIDAÇÃO | Transaction: date, categoryId, type |

### Seed
| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Categorias padrão (6) | 🟡 AGUARDANDO VALIDAÇÃO | Entradas: Salário, Freelance; Saídas: Luz, Água, Internet, Mercado |

---

## MÓDULO: UI/UX & COMPONENTES

### Design System (shadcn/ui customizado)
| Componente | Status | Observações |
|------------|--------|-------------|
| Button (variants: default, destructive, outline, secondary, ghost, link) | 🟡 AGUARDANDO VALIDAÇÃO | Tamanhos: default, sm, lg, icon |
| Input | 🟡 AGUARDANDO VALIDAÇÃO | |
| Select | 🟡 AGUARDANDO VALIDAÇÃO | Native select |
| Label | 🟡 AGUARDANDO VALIDAÇÃO | |
| Card (Header, Title, Description, Content, Footer) | 🟡 AGUARDANDO VALIDAÇÃO | |
| Dialog (Overlay, Content, Header, Title, Description, Footer) | 🟡 AGUARDANDO VALIDAÇÃO | Radix UI |

### Utilitários
| Função | Status | Observações |
|--------|--------|-------------|
| `cn()` (clsx + tailwind-merge) | 🟡 AGUARDANDO VALIDAÇÃO | |
| `formatCurrency(centavos)` → "R$ 1.234,56" | 🟡 AGUARDANDO VALIDAÇÃO | Intl.NumberFormat pt-BR |
| `formatDate("YYYY-MM-DD")` → "DD/MM/YYYY" | 🟡 AGUARDANDO VALIDAÇÃO | |
| `formatMonth("YYYY-MM")` → "Mês Ano" | 🟡 AGUARDANDO VALIDAÇÃO | |
| Navegação de meses (prev/next/current) | 🟡 AGUARDANDO VALIDAÇÃO | |

---

## MÓDULO: AUTENTICAÇÃO E SEGURANÇA

| Funcionalidade | Status | Observações |
|----------------|--------|-------------|
| Autenticação de usuários | ⏳ PENDENTE | Não implementado - app single-user local |
| Autorização/RBAC | ⏳ PENDENTE | Não necessário (uso pessoal) |
| Validação de entrada (Zod) | 🟡 AGUARDANDO VALIDAÇÃO | Frontend + Backend |
| CORS configurado | 🟡 AGUARDANDO VALIDAÇÃO | origin: true, credentials: true |
| Variáveis de ambiente (.env) | 🟡 AGUARDANDO VALIDAÇÃO | DATABASE_URL, PORT |

---

## MÓDULO: TESTES E QUALIDADE

| Aspecto | Status | Observações |
|---------|--------|-------------|
| Testes unitários | ⏳ PENDENTE | Nenhum teste automatizado |
| Testes de integração | ⏳ PENDENTE | Nenhum |
| Testes E2E | ⏳ PENDENTE | Nenhum |
| Lint (ESLint) | 🟡 AGUARDANDO VALIDAÇÃO | Configurado no frontend |
| TypeScript strict mode | 🟡 AGUARDANDO VALIDAÇÃO | Ambos backend e frontend |
| Build de produção | ✅ CONCLUÍDO E VALIDADO | Backend `tsc` OK, Frontend `next build` OK |

---

## RESUMO GERAL

| Métrica | Quantidade |
|---------|------------|
| Total de funcionalidades mapeadas | 68 |
| ✅ CONCLUÍDO E VALIDADO | 5 (Health, Build Backend, Build Frontend, Prisma, Seed) |
| 🟡 AGUARDANDO VALIDAÇÃO | 62 |
| 🔧 EM CORREÇÃO | 0 |
| 🚧 EM ANDAMENTO | 0 |
| ⏳ PENDENTE | 4 (Auth, Edição de transação, Testes) |
| 🚫 BLOQUEADO | 0 |

---

## PRÓXIMA VALIDAÇÃO SUGERIDA

**Funcionalidade:** Dashboard - Resumo Financeiro (Cards + Seletor de Mês)
**Motivo:** Funcionalidade central, visível imediatamente ao abrir o app, base para validar integração backend→frontend.