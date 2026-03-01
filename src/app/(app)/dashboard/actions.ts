'use server'

import { createClient } from '@/lib/supabase/server'
import { startOfMonth, endOfMonth, subMonths, format } from 'date-fns'
import { MOCK_MODE, mockDashboardData } from '@/lib/mockData'

export async function getDashboardData() {
    if (MOCK_MODE) return mockDashboardData;

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error("Unauthorized")

    const now = new Date()
    const startMonth = format(startOfMonth(now), 'yyyy-MM-dd')
    const endMonth = format(endOfMonth(now), 'yyyy-MM-dd')

    // 1. Fetch current month transactions
    const { data: currentMonthTx, error: txError } = await supabase
        .from('transactions')
        .select(`
      id, montant, type, date, description,
      categories(nom, couleur)
    `)
        .gte('date', startMonth)
        .lte('date', endMonth)
        .order('date', { ascending: false })

    if (txError) throw txError

    // Calculate KPIs
    let revenus = 0
    let depenses = 0

    const categoryExpenses: Record<string, { name: string, value: number, fill: string }> = {}

        ; (currentMonthTx as any[])?.forEach(tx => {
            if (tx.type === 'revenu') revenus += tx.montant
            else {
                depenses += tx.montant
                // Group by category for pie chart
                const catName = tx.categories?.nom || 'Non catégorisé'
                const catColor = tx.categories?.couleur || '#8884d8'

                if (!categoryExpenses[catName]) {
                    categoryExpenses[catName] = { name: catName, value: 0, fill: catColor }
                }
                categoryExpenses[catName].value += tx.montant
            }
        })

    // 2. Fetch last 6 months savings history
    const sixMonthsAgo = format(subMonths(now, 5), 'yyyy-MM-dd') // getting 6 month start

    // Actually, we should fetch transactions from last 6 months and group by month
    const { data: historyTx, error: histError } = await supabase
        .from('transactions')
        .select('montant, type, date')
        .gte('date', sixMonthsAgo)
        .lte('date', endMonth)
        .order('date', { ascending: true })

    if (histError) throw histError

    // Group by "YYYY-MM"
    const historyDataMap: Record<string, { name: string, epargne: number, revenus: number, depenses: number }> = {}

    for (let i = 5; i >= 0; i--) {
        const d = subMonths(now, i)
        const key = format(d, 'yyyy-MM')
        historyDataMap[key] = { name: format(d, 'MMM'), epargne: 0, revenus: 0, depenses: 0 }
    }

    ; (historyTx as any[])?.forEach(tx => {
        const monthKey = tx.date.substring(0, 7) // '2026-03'
        if (historyDataMap[monthKey]) {
            if (tx.type === 'revenu') historyDataMap[monthKey].revenus += tx.montant
            else historyDataMap[monthKey].depenses += tx.montant

            historyDataMap[monthKey].epargne = historyDataMap[monthKey].revenus - historyDataMap[monthKey].depenses
        }
    })

    // 3. Goals Progress (Overall)
    const { data: goals, error: goalsError } = await supabase
        .from('goals')
        .select('progression')

    if (goalsError) throw goalsError

    const averageGoalProgress = goals && goals.length > 0
        ? (goals as any[]).reduce((acc, g) => acc + (g.progression || 0), 0) / goals.length
        : 0

    return {
        kpis: {
            revenus,
            depenses,
            epargne: revenus - depenses,
            objectifProgress: Math.round(averageGoalProgress)
        },
        pieChartData: Object.values(categoryExpenses),
        lineChartData: Object.values(historyDataMap),
        recentTransactions: currentMonthTx?.slice(0, 5) || []
    }
}
