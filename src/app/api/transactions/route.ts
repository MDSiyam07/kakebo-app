import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { format } from 'date-fns'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { montant, description, category_id, type = 'depense', moyen_paiement = 'carte', date } = body

        if (!montant || !description) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        const transactionDate = date || format(new Date(), 'yyyy-MM-dd')
        const cookieStore = await cookies()
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                cookies: {
                    getAll() {
                        return cookieStore.getAll()
                    },
                    setAll(cookiesToSet) {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            cookieStore.set(name, value, options)
                        )
                    },
                },
            }
        )

        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Get or create month_id
        const year = new Date(transactionDate).getFullYear()
        const month = new Date(transactionDate).getMonth() + 1

        let month_id = ''
        const { data: existingMonth } = await supabase
            .from('months')
            .select('id')
            .eq('user_id', user.id)
            .eq('annee', year)
            .eq('mois', month)
            .single()

        if (!existingMonth) {
            const { data: newMonth, error: mErr } = await supabase
                .from('months')
                .insert({ user_id: user.id, annee: year, mois: month })
                .select('id')
                .single()
            if (mErr) throw mErr
            month_id = newMonth.id
        } else {
            month_id = existingMonth.id
        }

        const { data, error } = await supabase
            .from('transactions')
            .insert({
                user_id: user.id,
                month_id,
                category_id: category_id || null,
                type,
                montant: parseFloat(montant),
                date: transactionDate,
                description,
                moyen_paiement
            })
            .select()
            .single()

        if (error) throw error

        return NextResponse.json({ transaction: data })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
