'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight, Plus, Trash2, Edit2, Loader2, Briefcase, Laptop, Zap, Droplets, Wifi, ShoppingCart, Tag, Home, Car, Heart, GraduationCap, Plane, Utensils, Shirt, Gift, CreditCard, Smartphone, Gamepad2, Music, Film, BookOpen, Dumbbell, Pill, Stethoscope, Bus, Train, Bike, Truck, LayoutDashboard, Tags, Archive } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MonthlyChart } from '@/components/charts/MonthlyChart'
import { TransactionForm } from '@/components/forms/TransactionForm'
import { CategoryForm } from '@/components/forms/CategoryForm'
import { CategoriesManager } from '@/components/forms/CategoriesManager'
import { getTransactions, getSummary, getCategories, deleteTransaction } from '@/lib/api'
import type { Transaction, Category, SummaryResponse, TransactionType } from '@/types'
import { formatCurrency, formatDate, formatMonth, getCurrentMonth, getPreviousMonth, getNextMonth } from '@/lib/utils'
import { cn } from '@/lib/utils'

const ICON_COMPONENTS = {
  briefcase: Briefcase,
  laptop: Laptop,
  zap: Zap,
  droplets: Droplets,
  wifi: Wifi,
  'shopping-cart': ShoppingCart,
  tag: Tag,
  home: Home,
  car: Car,
  heart: Heart,
  'graduation-cap': GraduationCap,
  plane: Plane,
  utensils: Utensils,
  shirt: Shirt,
  gift: Gift,
  'credit-card': CreditCard,
  smartphone: Smartphone,
  gamepad2: Gamepad2,
  music: Music,
  film: Film,
  bookopen: BookOpen,
  dumbbell: Dumbbell,
  pill: Pill,
  stethoscope: Stethoscope,
  bus: Bus,
  train: Train,
  bike: Bike,
  truck: Truck,
}

type Tab = 'dashboard' | 'categories'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [month, setMonth] = useState(getCurrentMonth())
  const [incomeFormOpen, setIncomeFormOpen] = useState(false)
  const [expenseFormOpen, setExpenseFormOpen] = useState(false)
  const [categoryFormOpen, setCategoryFormOpen] = useState(false)
  const [categoryFormType, setCategoryFormType] = useState<'income' | 'expense'>('expense')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const queryClient = useQueryClient()

  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['summary', month],
    queryFn: () => getSummary(month),
  })

  const { data: transactions, isLoading: transactionsLoading } = useQuery({
    queryKey: ['transactions', month],
    queryFn: () => getTransactions({ month }),
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => getCategories(),
  })

  const deleteMutation = useMutation({
    mutationFn: deleteTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
      setDeletingId(null)
    },
  })

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta transação?')) {
      setDeletingId(id)
      deleteMutation.mutate(id)
    }
  }

  const handleCategoryChange = () => {
    queryClient.invalidateQueries({ queryKey: ['categories'] })
    queryClient.invalidateQueries({ queryKey: ['summary'] })
    queryClient.invalidateQueries({ queryKey: ['transactions'] })
  }

  const incomeCategories = categories?.filter((c) => c.type === 'income') || []
  const expenseCategories = categories?.filter((c) => c.type === 'expense') || []

  if (summaryLoading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}><CardContent className="h-20 animate-pulse bg-muted" /></Card>
          ))}
        </div>
        <Card className="mt-4"><CardContent className="h-64 animate-pulse bg-muted" /></Card>
        <Card className="mt-4"><CardContent className="h-96 animate-pulse bg-muted" /></Card>
      </div>
    )
  }

  const prevMonth = getPreviousMonth(month)
  const nextMonth = getNextMonth(month)

  return (
    <div className="container mx-auto py-8 px-4 space-y-6">
      {/* Header with Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant={activeTab === 'dashboard' ? 'default' : 'outline'}
            onClick={() => setActiveTab('dashboard')}
            className="gap-2"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
          <Button
            variant={activeTab === 'categories' ? 'default' : 'outline'}
            onClick={() => setActiveTab('categories')}
            className="gap-2"
          >
            <Tags className="h-4 w-4" />
            Categorias
          </Button>
        </div>
        {activeTab === 'dashboard' && (
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" onClick={() => setMonth(prevMonth)}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold capitalize">{formatMonth(month)}</h1>
            <Button variant="outline" size="icon" onClick={() => setMonth(nextMonth)}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {activeTab === 'dashboard' && (
        <>
          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Entradas</CardTitle>
                <span className="text-2xl font-bold text-green-600">{formatCurrency(summary?.totalIncome || 0)}</span>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => { setCategoryFormType('income'); setCategoryFormOpen(true); }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Nova Categoria
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Saídas</CardTitle>
                <span className="text-2xl font-bold text-red-600">{formatCurrency(summary?.totalExpense || 0)}</span>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => { setCategoryFormType('expense'); setCategoryFormOpen(true); }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Nova Categoria
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Saldo</CardTitle>
                <span className={`text-2xl font-bold ${(summary?.balance || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(summary?.balance || 0)}
                </span>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => setIncomeFormOpen(true)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Entrada
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1"
                    onClick={() => setExpenseFormOpen(true)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Saída
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chart */}
          <Card>
            <CardContent className="pt-6">
              {summary && <MonthlyChart data={summary} />}
            </CardContent>
          </Card>

          {/* Transactions List */}
          <Card>
            <CardHeader>
              <CardTitle>Lançamentos do Mês</CardTitle>
            </CardHeader>
            <CardContent>
              {transactionsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-16 animate-pulse bg-muted rounded" />
                  ))}
                </div>
              ) : transactions && transactions.length > 0 ? (
                <div className="space-y-3">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                          style={{ backgroundColor: tx.category.color }}
                        >
                          {(() => {
                            const Icon = ICON_COMPONENTS[tx.category.icon as keyof typeof ICON_COMPONENTS] || Tag
                            return <Icon className="h-5 w-5" />
                          })()}
                        </div>
                        <div>
                          <p className="font-medium">{tx.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {tx.category.name} • {formatDate(tx.date)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                          {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amountCents)}
                        </span>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(tx.id)} disabled={deletingId === tx.id}>
                          {deletingId === tx.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">Nenhum lançamento neste mês</p>
                  <div className="flex gap-2 justify-center">
                    <Button size="sm" onClick={() => setIncomeFormOpen(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Adicionar Entrada
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => setExpenseFormOpen(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Adicionar Saída
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {activeTab === 'categories' && (
        <CategoriesManager onCategoryChange={handleCategoryChange} />
      )}

      {/* Forms */}
      <TransactionForm
        open={incomeFormOpen}
        onOpenChange={setIncomeFormOpen}
        defaultType="income"
      />
      <TransactionForm
        open={expenseFormOpen}
        onOpenChange={setExpenseFormOpen}
        defaultType="expense"
      />
      <CategoryForm
        open={categoryFormOpen}
        onOpenChange={setCategoryFormOpen}
        defaultType={categoryFormType}
      />
    </div>
  )
}