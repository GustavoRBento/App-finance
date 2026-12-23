'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { X, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { createCategory } from '@/lib/api'
import type { TransactionType } from '@/types'
import { cn } from '@/lib/utils'

const categorySchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(50),
  description: z.string().max(200).optional(),
  type: z.enum(['income', 'expense']),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  icon: z.string().max(30).optional(),
})

type CategoryFormData = z.infer<typeof categorySchema>

interface CategoryFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultType?: TransactionType
  onSuccess?: () => void
}

const DEFAULT_COLORS = [
  '#22c55e', '#16a34a', '#f59e0b', '#3b82f6',
  '#8b5cf6', '#ef4444', '#ec4899', '#06b6d4',
  '#84cc16', '#f97316', '#6366f1', '#14b8a6',
]

const DEFAULT_ICONS = [
  'briefcase', 'laptop', 'zap', 'droplets',
  'wifi', 'shopping-cart', 'tag', 'home',
  'car', 'heart', 'graduation-cap', 'plane',
]

export function CategoryForm({ open, onOpenChange, defaultType = 'expense', onSuccess }: CategoryFormProps) {
  const queryClient = useQueryClient()

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      type: defaultType,
      color: defaultType === 'income' ? '#22c55e' : '#ef4444',
      icon: 'tag',
    },
  })

  const mutation = useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      form.reset({ type: defaultType, color: defaultType === 'income' ? '#22c55e' : '#ef4444', icon: 'tag' })
      onOpenChange(false)
      onSuccess?.()
    },
    onError: (error: Error) => {
      alert(error.message)
    },
  })

  const handleSubmit = (data: CategoryFormData) => {
    mutation.mutate(data)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nova Categoria</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              placeholder="Ex: Salário, Mercado, Internet..."
              {...form.register('name')}
            />
            {form.formState.errors.name && (
              <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição (opcional)</Label>
            <Input
              id="description"
              placeholder="Descrição da categoria"
              {...form.register('description')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Tipo</Label>
            <Select
              id="type"
              value={form.watch('type')}
              onChange={(e) => {
                const type = e.target.value as TransactionType
                form.setValue('type', type)
                form.setValue('color', type === 'income' ? '#22c55e' : '#ef4444')
              }}
            >
              <option value="income">Entrada (Receita)</option>
              <option value="expense">Saída (Despesa)</option>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="color">Cor</Label>
            <div className="flex flex-wrap gap-2">
              {DEFAULT_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => form.setValue('color', color)}
                  className={cn(
                    'w-8 h-8 rounded-full border-2 transition-all',
                    form.watch('color') === color
                      ? 'border-primary scale-110'
                      : 'border-transparent hover:border-muted'
                  )}
                  style={{ backgroundColor: color }}
                  aria-label={`Cor ${color}`}
                />
              ))}
            </div>
            <Input
              id="color"
              type="color"
              {...form.register('color')}
              className="w-10 h-10 p-0 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="icon">Ícone (Lucide)</Label>
            <Input
              id="icon"
              placeholder="briefcase, laptop, zap, droplets, wifi, shopping-cart, tag..."
              {...form.register('icon')}
            />
            <p className="text-xs text-muted-foreground">
              Veja ícones disponíveis em <a href="https://lucide.dev/icons/" target="_blank" rel="noopener" className="underline">lucide.dev</a>
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              <X className="mr-2 h-4 w-4" />
              Cancelar
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              <Save className="mr-2 h-4 w-4" />
              {mutation.isPending ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}