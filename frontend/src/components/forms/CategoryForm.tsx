'use client'

import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { X, Save, Briefcase, Laptop, Zap, Droplets, Wifi, ShoppingCart, Tag, Home, Car, Heart, GraduationCap, Plane, Utensils, Shirt, Gift, CreditCard, Smartphone, Gamepad2, Music, Film, BookOpen, Dumbbell, Pill, Stethoscope, Bus, Train, Bike, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { createCategory, updateCategory } from '@/lib/api'
import type { Category, TransactionType } from '@/types'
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
  initialData?: Category | null
}

const DEFAULT_COLORS = [
  '#22c55e', '#16a34a', '#f59e0b', '#3b82f6',
  '#8b5cf6', '#ef4444', '#ec4899', '#06b6d4',
  '#84cc16', '#f97316', '#6366f1', '#14b8a6',
]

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

const DEFAULT_ICONS = [
  'briefcase', 'laptop', 'zap', 'droplets',
  'wifi', 'shopping-cart', 'tag', 'home',
  'car', 'heart', 'graduation-cap', 'plane',
  'utensils', 'shirt', 'gift', 'credit-card',
  'smartphone', 'gamepad2', 'music', 'film',
  'bookopen', 'dumbbell', 'pill', 'stethoscope',
  'bus', 'train', 'bike', 'truck',
]

export function CategoryForm({ open, onOpenChange, defaultType = 'expense', onSuccess, initialData = null }: CategoryFormProps) {
  const queryClient = useQueryClient()
  const isEditing = !!initialData

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      type: defaultType,
      color: defaultType === 'income' ? '#22c55e' : '#ef4444',
      icon: 'tag',
    },
  })

  // Reset form when initialData changes (open for edit vs create)
  const formValues = initialData
    ? {
        name: initialData.name,
        description: initialData.description || '',
        type: initialData.type,
        color: initialData.color,
        icon: initialData.icon,
      }
    : {
        type: defaultType,
        color: defaultType === 'income' ? '#22c55e' : '#ef4444',
        icon: 'tag',
      }

  // Reset form when dialog opens/closes or initialData changes
  const resetForm = () => {
    form.reset(formValues)
  }

  // Reset form when defaultType changes (for create mode) or initialData changes (for edit mode)
  useEffect(() => {
    if (!isEditing) {
      form.reset({
        type: defaultType,
        color: defaultType === 'income' ? '#22c55e' : '#ef4444',
        icon: 'tag',
      })
    } else {
      resetForm()
    }
  }, [defaultType, initialData?.id, isEditing])

  // Call resetForm when initialData changes (legacy ref-based check for immediate render)
  const prevInitialDataRef = { current: initialData }
  if (prevInitialDataRef.current?.id !== initialData?.id) {
    prevInitialDataRef.current = initialData
    resetForm()
  }

  const mutation = useMutation({
    mutationFn: isEditing && initialData
      ? (data: CategoryFormData) => updateCategory(initialData.id, data)
      : createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      form.reset(formValues)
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
          <DialogTitle>{isEditing ? 'Editar Categoria' : 'Nova Categoria'}</DialogTitle>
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
                // Only auto-update color if user hasn't manually changed it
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
            <Label htmlFor="icon">Ícone</Label>
            <div className="flex flex-wrap gap-2">
              {DEFAULT_ICONS.map((iconName) => {
                const Icon = ICON_COMPONENTS[iconName as keyof typeof ICON_COMPONENTS] || Tag
                const isSelected = form.watch('icon') === iconName
                return (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => form.setValue('icon', iconName)}
                    className={cn(
                      'w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all',
                      isSelected
                        ? 'border-primary bg-primary/10 scale-110'
                        : 'border-transparent hover:border-muted hover:bg-muted'
                    )}
                    aria-label={`Ícone ${iconName}`}
                    title={iconName}
                  >
                    <Icon className="h-5 w-5 text-foreground" />
                  </button>
                )
              })}
            </div>
            <p className="text-xs text-muted-foreground">
              {DEFAULT_ICONS.length} ícones disponíveis (Lucide)
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              <X className="mr-2 h-4 w-4" />
              Cancelar
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              <Save className="mr-2 h-4 w-4" />
              {mutation.isPending ? 'Salvando...' : isEditing ? 'Atualizar' : 'Salvar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}