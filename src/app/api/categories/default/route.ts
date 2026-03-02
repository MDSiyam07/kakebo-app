import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
    try {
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

        const defaultCategories = [
            { user_id: user.id, nom: 'Logement', type: 'fixe', couleur: '#3B82F6', budget_mensuel: 1000 },
            { user_id: user.id, nom: 'Nourriture', type: 'variable', couleur: '#F59E0B', budget_mensuel: 400 },
            { user_id: user.id, nom: 'Loisirs', type: 'plaisir', couleur: '#EC4899', budget_mensuel: 150 },
            { user_id: user.id, nom: 'Épargne', type: 'fixe', couleur: '#10B981', budget_mensuel: 300 }
        ]

        // Only insert if user has no categories yet
        const { count } = await supabase.from('categories').select('*', { count: 'exact', head: true }).eq('user_id', user.id)

        let inserted = []
        if (count === 0) {
            const { data, error } = await supabase
                .from('categories')
                .insert(defaultCategories)
                .select()

            if (error) throw error
            inserted = data || []
        }

        return NextResponse.json({ categories: inserted })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
