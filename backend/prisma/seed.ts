import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Categorias de receita
  const incomeCategories = [
    { name: 'Salário', description: 'Renda fixa mensal', type: 'income', color: '#22c55e', icon: 'briefcase' },
    { name: 'Freelance', description: 'Trabalhos extras e projetos', type: 'income', color: '#16a34a', icon: 'laptop' },
  ]

  // Categorias de despesa
  const expenseCategories = [
    { name: 'Luz', description: 'Conta de energia elétrica', type: 'expense', color: '#f59e0b', icon: 'zap' },
    { name: 'Água', description: 'Conta de água e esgoto', type: 'expense', color: '#3b82f6', icon: 'droplets' },
    { name: 'Internet', description: 'Provedor de internet', type: 'expense', color: '#8b5cf6', icon: 'wifi' },
    { name: 'Mercado', description: 'Compras de supermercado e alimentação', type: 'expense', color: '#ef4444', icon: 'shopping-cart' },
  ]

  const allCategories = [...incomeCategories, ...expenseCategories]

  for (const cat of allCategories) {
    const existing = await prisma.category.findUnique({
      where: { name: cat.name }
    })

    if (existing) {
      console.log(`  ⏭️  Categoria "${cat.name}" já existe, pulando...`)
      continue
    }

    await prisma.category.create({ data: cat })
    console.log(`  ✅ Categoria criada: ${cat.name} (${cat.type})`)
  }

  console.log('✅ Seed concluído com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })