'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  MoreHorizontal,
  Edit2,
  Archive,
  Trash2,
  RotateCcw,
  X,
  Check,
  AlertTriangle,
  Info,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { CategoryForm } from './CategoryForm'
import { getCategories, archiveCategory, deleteCategory } from '@/lib/api'
import type { Category } from '@/types'
import { cn } from '@/lib/utils'

interface CategoriesManagerProps {
  onCategoryChange?: () => void
}

export function CategoriesManager({ onCategoryChange }: CategoriesManagerProps) {
  const queryClient = useQueryClient()
  const [categoryFormOpen, setCategoryFormOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null)
  const [showArchived, setShowArchived] = useState(false)
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null)

  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories', 'all', showArchived],
    queryFn: () => getCategories(showArchived),
  })

  const archiveMutation = useMutation({
    mutationFn: ({ id, archived }: { id: string; archived: boolean }) => archiveCategory(id, archived),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      onCategoryChange?.()
    },
    onError: (error: Error) => {
      alert(error.message)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: ({ id, force }: { id: string; force: boolean }) => deleteCategory(id, force),
    onSuccess: (result, { force }) => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      onCategoryChange?.()
      setDeleteDialogOpen(false)
      setCategoryToDelete(null)
      if (result?.message) {
        alert(result.message)
      }
    },
    onError: (error: Error) => {
      alert(error.message)
    },
  })

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setCategoryFormOpen(true)
    setActiveMenuId(null)
  }

  const handleArchive = (category: Category) => {
    archiveMutation.mutate({ id: category.id, archived: !category.archived })
    setActiveMenuId(null)
  }

  const handleDeleteClick = (category: Category) => {
    setCategoryToDelete(category)
    setDeleteDialogOpen(true)
    setActiveMenuId(null)
  }

  const handleForceDelete = () => {
    if (categoryToDelete) {
      deleteMutation.mutate({ id: categoryToDelete.id, force: true })
    }
  }

  const handleSoftDelete = () => {
    if (categoryToDelete) {
      deleteMutation.mutate({ id: categoryToDelete.id, force: false })
    }
  }

  const incomeCategories = categories?.filter((c) => c.type === 'income') || []
  const expenseCategories = categories?.filter((c) => c.type === 'expense') || []

  const archivedCategories = categories?.filter((c) => c.archived) || []
  const activeCategories = categories?.filter((c) => !c.archived) || []

  if (isLoading) {
    return (
      <Card>
        <CardContent className="h-64 animate-pulse bg-muted" />
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with toggle */}
      <div className="flex items-center justify-between">
        <CardTitle className="text-xl">Gerenciar Categorias</CardTitle>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowArchived(!showArchived)}
            className={showArchived ? 'bg-primary text-primary-foreground' : ''}
          >
            {showArchived ? <RotateCcw className="mr-2 h-4 w-4" /> : <Archive className="mr-2 h-4 w-4" />}
            {showArchived ? 'Ocultar Arquivadas' : 'Ver Arquivadas'}
          </Button>
          <Button onClick={() => { setEditingCategory(null); setCategoryFormOpen(true); }}>
            <X className="mr-2 h-4 w-4" />
            Nova Categoria
          </Button>
        </div>
      </div>

      {/* Active Categories */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {showArchived ? 'Categorias Arquivadas' : 'Categorias Ativas'}
        </h3>

        {showArchived ? (
          archivedCategories.length > 0 ? (
            <div className="space-y-2">
              {archivedCategories.map((category) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  activeMenuId={activeMenuId}
                  setActiveMenuId={setActiveMenuId}
                  onEdit={handleEdit}
                  onArchive={handleArchive}
                  onDelete={handleDeleteClick}
                  showUnarchive={true}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              Nenhuma categoria arquivada
            </div>
          )
        ) : (
          <>
            {incomeCategories.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-medium text-green-600 uppercase tracking-wider mb-2">Entradas</h4>
                {incomeCategories.map((category) => (
                  <CategoryRow
                    key={category.id}
                    category={category}
                    activeMenuId={activeMenuId}
                    setActiveMenuId={setActiveMenuId}
                    onEdit={handleEdit}
                    onArchive={handleArchive}
                    onDelete={handleDeleteClick}
                    showUnarchive={false}
                  />
                ))}
              </div>
            )}

            {expenseCategories.length > 0 && (
              <div className="space-y-2 mt-4">
                <h4 className="text-xs font-medium text-red-600 uppercase tracking-wider mb-2">Saídas</h4>
                {expenseCategories.map((category) => (
                  <CategoryRow
                    key={category.id}
                    category={category}
                    activeMenuId={activeMenuId}
                    setActiveMenuId={setActiveMenuId}
                    onEdit={handleEdit}
                    onArchive={handleArchive}
                    onDelete={handleDeleteClick}
                    showUnarchive={false}
                  />
                ))}
              </div>
            )}

            {(incomeCategories.length === 0 && expenseCategories.length === 0) && (
              <div className="text-center py-8 text-muted-foreground">
                Nenhuma categoria cadastrada
              </div>
            )}
          </>
        )}
      </div>

      {/* Edit/Create Category Form */}
      <CategoryForm
        open={categoryFormOpen}
        onOpenChange={setCategoryFormOpen}
        initialData={editingCategory}
        onSuccess={() => {
          setEditingCategory(null)
        }}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Excluir Categoria</DialogTitle>
            <DialogDescription>
              {categoryToDelete?.archived
                ? 'Esta categoria está arquivada. A exclusão é permanente e não pode ser desfeita.'
                : 'Esta categoria possui movimentações vinculadas. O que deseja fazer?'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            {categoryToDelete && !categoryToDelete.archived && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-yellow-800">
                    <p className="font-medium">Categoria com movimentações</p>
                    <p>A categoria "{categoryToDelete.name}" possui lançamentos associados.</p>
                  </div>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2">
              {categoryToDelete?.archived ? (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setDeleteDialogOpen(false)}
                    className="col-span-2"
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleForceDelete}
                    disabled={deleteMutation.isPending}
                    className="col-span-2"
                  >
                    {deleteMutation.isPending ? 'Excluindo...' : 'Excluir Permanentemente'}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setDeleteDialogOpen(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="default"
                    onClick={handleSoftDelete}
                    disabled={deleteMutation.isPending}
                  >
                    {deleteMutation.isPending ? 'Arquivando...' : 'Arquivar'}
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleForceDelete}
                    disabled={deleteMutation.isPending}
                  >
                    {deleteMutation.isPending ? 'Excluindo...' : 'Excluir Mesmo Assim'}
                  </Button>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function CategoryRow({
  category,
  activeMenuId,
  setActiveMenuId,
  onEdit,
  onArchive,
  onDelete,
  showUnarchive,
}: {
  category: Category
  activeMenuId: string | null
  setActiveMenuId: (id: string | null) => void
  onEdit: (category: Category) => void
  onArchive: (category: Category) => void
  onDelete: (category: Category) => void
  showUnarchive: boolean
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isActive = activeMenuId === category.id

  const IconComponent = category.icon
    ? (window as any).__ICON_COMPONENTS?.[category.icon] || (() => <span>{category.icon}</span>)
    : () => <span>🏷️</span>

  return (
    <div className="relative">
      <div className="flex items-center gap-3 p-3 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0"
          style={{ backgroundColor: category.color }}
        >
          {/* We'll use a simple approach with the icon name as fallback */}
          <span className="text-lg">{getIconEmoji(category.icon)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{category.name}</p>
          <p className="text-sm text-muted-foreground truncate">
            {category.description || 'Sem descrição'} • {category.type === 'income' ? 'Entrada' : 'Saída'}
          </p>
        </div>
        {category.archived && (
          <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
            Arquivada
          </span>
        )}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              setActiveMenuId(isActive ? null : category.id)
              setMenuOpen(!isActive)
            }}
            className="h-8 w-8"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          {isActive && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setActiveMenuId(null)}
              />
              <div className="absolute right-0 top-full z-50 mt-1 w-44 origin-top-right rounded-md bg-popover p-1 shadow-lg border animate-in fade-in-0 zoom-in-95">
                <button
                  onClick={() => { onEdit(category); setMenuOpen(false); setActiveMenuId(null) }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-accent rounded-md"
                >
                  <Edit2 className="h-4 w-4" />
                  Editar
                </button>
                {showUnarchive ? (
                  <button
                    onClick={() => { onArchive(category); setMenuOpen(false); setActiveMenuId(null) }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-accent rounded-md"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Desarquivar
                  </button>
                ) : (
                  <button
                    onClick={() => { onArchive(category); setMenuOpen(false); setActiveMenuId(null) }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-accent rounded-md"
                  >
                    <Archive className="h-4 w-4" />
                    Arquivar
                  </button>
                )}
                <hr className="my-1 border-border" />
                <button
                  onClick={() => { onDelete(category); setMenuOpen(false); setActiveMenuId(null) }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-accent rounded-md text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  Excluir
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// Simple emoji mapping for icons since we can't easily import Lucide here
function getIconEmoji(iconName: string): string {
  const emojiMap: Record<string, string> = {
    briefcase: '💼',
    laptop: '💻',
    zap: '⚡',
    droplets: '💧',
    wifi: '📶',
    'shopping-cart': '🛒',
    tag: '🏷️',
    home: '🏠',
    car: '🚗',
    heart: '❤️',
    'graduation-cap': '🎓',
    plane: '✈️',
    utensils: '🍽️',
    shirt: '👕',
    gift: '🎁',
    'credit-card': '💳',
    smartphone: '📱',
    gamepad2: '🎮',
    music: '🎵',
    film: '🎬',
    bookopen: '📖',
    dumbbell: '💪',
    pill: '💊',
    stethoscope: '🩺',
    bus: '🚌',
    train: '🚂',
    bike: '🚲',
    truck: '🚚',
  }
  return emojiMap[iconName] || '🏷️'
}