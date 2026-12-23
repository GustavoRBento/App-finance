# BUGS E PROBLEMAS CONHECIDOS

**Última atualização:** 2026-12-22

---

## CLASSIFICAÇÃO DE SEVERIDADE

| Severidade | Descrição | SLA Sugerido |
|------------|-----------|--------------|
| 🔴 **CRÍTICO** | Perda de dados, crash, segurança | Imediato |
| 🟠 **ALTO** | Funcionalidade principal quebrada | 24h |
| 🟡 **MÉDIO** | Funcionalidade parcial, workaround existe | 1 semana |
| 🟢 **BAIXO** | Cosmético, UX menor | Próxima sprint |

---

## BUGS ABERTOS

### BUG-001: Tipo da categoria não reseta ao alternar entre cards "Nova Categoria"
- **Severidade:** 🟡 MÉDIO
- **Módulo:** Dashboard / Categorias / Frontend
- **Descrição:** Ao clicar em "Nova Categoria" no card de Entradas, o modal deveria abrir com tipo "Entrada (Receita)" pré-selecionado. Ao clicar no card de Saídas, deveria abrir com "Saída (Despesa)". Atualmente, o modal mantém o último tipo selecionado pelo usuário, ignorando o `defaultType` passado via prop.
- **Impacto:** Usuário precisa mudar manualmente o tipo a cada vez, UX confusa.
- **Workaround:** Selecionar manualmente o tipo correto no select.
- **Causa:** `CategoryForm` usa `defaultType` apenas nos `defaultValues` iniciais do `useForm`. Quando `defaultType` prop muda, o formulário não reseta porque `useForm` não reage a mudanças de props nos defaultValues. Falta um `useEffect` que chame `form.reset()` quando `defaultType` muda (e não está em modo edição).
- **Solução implementada:** Adicionado `useEffect` no `CategoryForm` que observa `[defaultType, initialData?.id, isEditing]` e chama `form.reset()` com valores baseados no `defaultType` quando não está em modo edição.
- **Status:** ✅ CORRIGIDO
- **Relatado em:** 2026-12-22
- **Corrigido em:** 2026-12-22
- **Commit:** (build frontend bem-sucedido, aguardando commit)

### BUG-002: Edição de transação não disponível no frontend
- **Severidade:** 🟡 MÉDIO
- **Módulo:** Transações / Frontend
- **Descrição:** Backend implementa `PUT /api/transactions/:id` mas o frontend não possui botão "Editar" na listagem de transações nem modal de edição.
- **Impacto:** Usuário não pode corrigir lançamento errado; precisa excluir e recriar.
- **Workaround:** Excluir transação e criar nova.
- **Causa:** `TransactionForm` só suporta criação (`createTransaction`), não edição.
- **Solução proposta:** Adicionar prop `initialData` ao `TransactionForm` (similar ao `CategoryForm`) e botão editar na listagem.
- **Status:** 🟡 AGUARDANDO IMPLEMENTAÇÃO
- **Relatado em:** 2026-12-22

---

### BUG-002: Ícone da categoria na listagem usa emoji fallback em vez de Lucide
- **Severidade:** 🟢 BAIXO
- **Módulo:** Categorias / Frontend (CategoriesManager)
- **Descrição:** No `CategoriesManager`, o componente `CategoryRow` usa função `getIconEmoji()` que retorna emojis Unicode, enquanto no Dashboard e `CategoryForm` usa componentes Lucide reais via `ICON_COMPONENTS`.
- **Impacto:** Inconsistência visual; emojis podem renderizar diferente entre SO/navegadores.
- **Causa:** Dificuldade de importar componentes Lucide dinamicamente no `CategoryRow` (componente inline).
- **Solução proposta:** Mover `ICON_COMPONENTS` para arquivo compartilhado (`src/lib/icons.ts`) e importar em ambos locais.
- **Status:** 🟡 IDENTIFICADO
- **Relatado em:** 2026-12-22

---

### BUG-003: `CategoryRow` usa `useState` mas não importa React
- **Severidade:** 🟢 BAIXO
- **Módulo:** Categorias / Frontend
- **Descrição:** O componente `CategoryRow` (definido dentro de `CategoriesManager.tsx`) usa `const [menuOpen, setMenuOpen] = useState(false)` mas o arquivo não tem `import { useState } from 'react'` no escopo do componente (está no topo do arquivo mas `CategoryRow` é uma function declaration separada).
- **Impacto:** Funciona porque `useState` está no escopo do módulo pai, mas é code smell.
- **Solução proposta:** Extrair `CategoryRow` para arquivo próprio em `src/components/forms/CategoryRow.tsx` com imports corretos.
- **Status:** 🟡 IDENTIFICADO
- **Relatado em:** 2026-12-22

---

### BUG-004: Reset do CategoryForm não limpa corretamente ao alternar criar/editar
- **Severidade:** 🟡 MÉDIO
- **Módulo:** Categorias / Frontend
- **Descrição:** Ao fechar modal de edição e abrir "Nova Categoria", ou vice-versa, o formulário pode manter valores da operação anterior. O `useEffect`/`ref` para detectar mudança de `initialData` não é reativo suficiente.
- **Impacto:** Usuário vê dados da categoria editada ao criar nova.
- **Causa:** Lógica de `prevInitialDataRef` e `resetForm` não usa `useEffect` com dependência correta.
- **Solução proposta:** Usar `useEffect(() => { resetForm() }, [initialData?.id])` ou `form.reset()` no `onOpenChange`.
- **Status:** 🟡 IDENTIFICADO
- **Relatado em:** 2026-12-22

---

### BUG-005: Validação de tipo da transação ao editar categoria
- **Severidade:** 🟡 MÉDIO
- **Módulo:** Categorias / Backend
- **Descrição:** Ao editar uma categoria e mudar seu `type` (income ↔ expense), transações existentes vinculadas ficam com tipo incompatível. Backend não valida isso no `PUT /api/categories/:id`.
- **Impacto:** Inconsistência de dados; relatórios podem ficar errados.
- **Causa:** `updateCategorySchema` permite mudar `type` sem verificar transações existentes.
- **Solução proposta:** No `PUT /api/categories/:id`, se `type` mudou e `transactionsCount > 0`, retornar erro 400 ou exigir confirmação `force=true`.
- **Status:** 🟡 IDENTIFICADO
- **Relatado em:** 2026-12-22

---

### BUG-006: Categoria arquivada ainda aparece no resumo mensal
- **Severidade:** 🟢 BAIXO
- **Módulo:** Resumo / Backend
- **Descrição:** Transações de categorias arquivadas aparecem no `GET /api/summary` (com nome da categoria arquivada). É comportamento intencional para preservar histórico, mas pode confundir.
- **Impacto:** Usuário vê categoria "arquivada" no gráfico de categorias do mês.
- **Decisão:** Manter como está (preservar histórico), mas considerar adicionar badge "Arquivada" no frontend do gráfico.
- **Status:** 🟢 CONHECIDO - DECISÃO PENDENTE
- **Relatado em:** 2026-12-22

---

### BUG-007: Ausência de testes automatizados
- **Severidade:** 🟡 MÉDIO
- **Módulo:** Qualidade / Geral
- **Descrição:** Zero testes unitários, integração ou E2E. Qualquer refatoração ou nova feature pode quebrar funcionalidades existentes silenciosamente.
- **Impacto:** Risco de regressões; deploy manual arriscado.
- **Solução proposta:** Implementar Vitest (unit), Supertest (integration), Playwright (e2e) no Sprint 7.
- **Status:** ⏳ PLANEJADO (Sprint 7)
- **Relatado em:** 2026-12-22

---

### BUG-008: Não há validação de duplicidade de nome de categoria case-insensitive
- **Severidade:** 🟢 BAIXO
- **Módulo:** Categorias / Backend
- **Descrição:** Prisma tem `@unique` no `name`, mas é case-sensitive no PostgreSQL. "Salário" e "salário" podem coexistir.
- **Impacto:** Duplicatas visuais para o usuário.
- **Solução proposta:** Normalizar para lowercase no create/update, ou usar `citext` extension, ou validar no Zod com `.toLowerCase()`.
- **Status:** 🟡 IDENTIFICADO
- **Relatado em:** 2026-12-22

---

## BUGS CORRIGIDOS

### FIX-001: Build do frontend falhava com erro de tipo em `getCategories`
- **Severidade:** 🟠 ALTO
- **Data:** 2026-12-22
- **Problema:** `queryFn: getCategories` passava a função diretamente, mas `getCategories` agora aceita parâmetro `includeArchived`. TypeScript reclamava de incompatibilidade de assinatura.
- **Solução:** Alterado para `queryFn: () => getCategories()` em `page.tsx` e `TransactionForm.tsx`.
- **Commit:** d06b7e6 (indireto, via rebuild)

### FIX-002: Prisma schema missing `archived` field
- **Severidade:** 🟠 ALTO
- **Data:** 2026-12-22
- **Problema:** Campo `archived` não existia no schema, necessário para funcionalidade de arquivamento.
- **Solução:** Adicionado `archived Boolean @default(false)` no model `Category` + `prisma db push`.

### FIX-003: Delete category com transações falhava (RESTRICT FK)
- **Severidade:** 🟠 ALTO
- **Data:** 2026-12-22
- **Problema:** `DELETE /api/categories/:id?force=true` tentava excluir categoria com transações vinculadas, violando FK `RESTRICT`.
- **Solução:** Lógica alterada para: se tem transações e não `force=true` → arquiva; se `force=true` → permite excluir (mas ainda falha se FK RESTRICT). **Nota:** `force=true` ainda falha se houver transações; precisa decidir se cascata ou bloquear.

---

## PROBLEMAS TÉCNICOS (NÃO-BUGS)

### TECH-001: `CategoryRow` definido inline em `CategoriesManager.tsx`
- **Tipo:** Code organization
- **Descrição:** Componente `CategoryRow` (150+ linhas) definido dentro do arquivo do gerenciador. Dificulta teste, reuso e leitura.
- **Ação:** Extrair para `src/components/forms/CategoryRow.tsx`

### TECH-002: `ICON_COMPONENTS` duplicado em 3 arquivos
- **Tipo:** DRY violation
- **Arquivos:** `page.tsx`, `CategoryForm.tsx`, `CategoriesManager.tsx` (parcial via emoji)
- **Ação:** Criar `src/lib/icons.ts` com mapa compartilhado + helper `getIconComponent(name)`

### TECH-003: `formatCurrency` divide por 100 mas recebe centavos
- **Tipo:** Naming/Convention
- **Descrição:** Função espera centavos (Int) mas nome não deixa claro. Sugestão: `formatCentsToCurrency` ou documentar JSDoc.

### TECH-004: `amountCents` no frontend tratado como reais no input
- **Tipo:** UX/Conversion
- **Descrição:** `TransactionForm` mostra `value={form.watch('amountCents') / 100}` e multiplica por 100 no `onChange`. Funciona mas propenso a erros de precisão (floating point). Sugestão: usar `Math.round(valor * 100)` consistentemente.

### TECH-005: `date-fns` instalado mas não usado
- **Tipo:** Dead dependency
- **Descrição:** `date-fns` no `package.json` do frontend mas formatação de data usa `new Date().toLocaleDateString()`. Remover ou migrar.

---

## TEMPLATE PARA NOVOS BUGS

```markdown
### BUG-XXX: Título curto
- **Severidade:** 🔴/🟠/🟡/🟢
- **Módulo:** [Módulo afetado]
- **Descrição:** O que acontece vs esperado
- **Passos para reproduzir:** 1. 2. 3.
- **Impacto:** Usuário afetado como?
- **Workaround:** Existe?
- **Causa provável:** 
- **Solução proposta:** 
- **Status:** 🟡 IDENTIFICADO / 🔧 EM CORREÇÃO / ✅ CORRIGIDO
- **Relatado em:** YYYY-MM-DD
- **Corrigido em:** YYYY-MM-DD (se aplicável)
- **Commit:** hash (se corrigido)
```