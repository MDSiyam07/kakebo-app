import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { startOfMonth, endOfMonth, format } from 'date-fns'

export async function POST(request: Request) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        // Optional: we can receive a body, but for now we default to the current month's report
        const now = new Date()
        const startM = format(startOfMonth(now), 'yyyy-MM-dd')
        const endM = format(endOfMonth(now), 'yyyy-MM-dd')

        // Collect Data for n8n payload
        const { data: currentMonthTx } = await supabase
            .from('transactions')
            .select('type, montant, categories(nom, budget_mensuel)')
            .gte('date', startM)
            .lte('date', endM)

        const categoriesTotals: Record<string, { spent: number, budget: number }> = {}
        let epargneActuelle = 0

            ; (currentMonthTx as any[])?.forEach(tx => {
                if (tx.type === 'depense') {
                    const catName = tx.categories?.nom || 'Autre'
                    const catBudget = tx.categories?.budget_mensuel || 0

                    if (!categoriesTotals[catName]) {
                        categoriesTotals[catName] = { spent: 0, budget: catBudget }
                    }
                    categoriesTotals[catName].spent += tx.montant
                } else {
                    epargneActuelle += tx.montant
                }
            })

        // Determine overbudgets
        const alerts: string[] = []
        Object.entries(categoriesTotals).forEach(([cat, data]) => {
            if (data.budget > 0 && data.spent >= (data.budget * 0.8)) {
                const percent = Math.round((data.spent / data.budget) * 100)
                alerts.push(`Attention: ${cat} a atteint ${percent}% du budget (${data.spent}/${data.budget}€)`)
            }
        })

        const payload = {
            userId: user.id,
            email: user.email,
            reportMonth: format(now, 'MMMM yyyy'),
            totalEpargne: epargneActuelle,
            alerts
        }

        const n8nUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
        if (n8nUrl) {
            await fetch(n8nUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
        }

        return NextResponse.json({ success: true, payload })

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
