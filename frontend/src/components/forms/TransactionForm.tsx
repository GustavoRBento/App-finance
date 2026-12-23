'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { X, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { createTransaction, getCategories } from '@/lib/api'
import type { Category, TransactionType } from '@/types'
import { cn } from '@/lib/utils'

const transactionSchema = z.object({
  description: z.string().min(1, 'Descrição é obrigatória'),
  amountCents: z.number().int().positive('Valor deve ser positivo'),
  type: z.enum(['income', 'expense']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida'),
  categoryId: z.string().min(1, 'Categoria é obrigatória'),
})

type TransactionFormData = z.infer<typeof transactionSchema>

interface TransactionFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultType?: TransactionType
  onSuccess?: () => void
}

export function TransactionForm({ open, onOpenChange, defaultType = 'expense', onSuccess }: TransactionFormProps) {
  const queryClient = useQueryClient()
  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: () => getCategories() })

  const form = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: defaultType,
      date: new Date().toISOString().split('T')[0],
      amountCents: 0,
    },
  })

  const mutation = useMutation({
    mutationFn: createTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
      form.reset({ type: defaultType, date: new Date().toISOString().split('T')[0], amountCents: 0 })
      onOpenChange(false)
      onSuccess?.()
    },
    onError: (error: Error) => {
      alert(error.message)
    },
  })

  const filteredCategories = categories?.filter((c) => c.type === form.watch('type')) || []

  const handleSubmit = (data: TransactionFormData) => {
    mutation.mutate(data)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{defaultType === 'income' ? 'Nova Entrada' : 'Nova Saída'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Input
              id="description"
              placeholder="Ex: Salário de dezembro, Conta de luz..."
              {...form.register('description')}
            />
            {form.formState.errors.description && (
              <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amountCents">Valor (R$)</Label>
              <Input
                id="amountCents"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0,00"
                value={form.watch('amountCents') / 100}
                onChange={(e) => form.setValue('amountCents', Math.round(parseFloat(e.target.value) * 100))}
              />
              {form.formState.errors.amountCents && (
                <p className="text-sm text-destructive">{form.formState.errors.amountCents.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Data</Label>
              <Input
                id="date"
                type="date"
                {...form.register('date')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="categoryId">Categoria</Label>
            <Select
              id="categoryId"
              value={form.watch('categoryId')}
              onChange={(e) => form.setValue('categoryId', e.target.value)}
            >
              <option value="">Selecione uma categoria</option>
              {filteredCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>
            {form.formState.errors.categoryId && (
              <p className="text-sm text-destructive">{form.formState.errors.categoryId.message}</p>
            )}
          </div>

          <input type="hidden" {...form.register('type')} />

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