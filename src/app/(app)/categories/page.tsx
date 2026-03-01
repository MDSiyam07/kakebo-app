import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Layers } from 'lucide-react'

import { MOCK_MODE, mockCategories } from '@/lib/mockData'

export default async function CategoriesPage() {
    let categories: any[] = []

    if (MOCK_MODE) {
        categories = mockCategories
    } else {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) return null

        const { data } = await supabase
            .from('categories')
            .select('*')
            .order('nom')

        categories = data || []
    }

    return (
        <div className="w-full space-y-8 py-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">Catégories 💳</h1>
                    <p className="text-muted-foreground font-medium">
                        Pilotez vos budgets mensuels par catégorie.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categories?.map((cat: any) => {
                    // Pour le mode visuel, on simule une dépense pour obtenir un % de progression.
                    // Dans la réalité, on aurait une jointure avec les transactions du mois pour `spent`.
                    const pseudoSpent = cat.budget_mensuel ? cat.budget_mensuel * (0.3 + Math.random() * 0.6) : 0;
                    const percent = cat.budget_mensuel ? Math.min(100, Math.round((pseudoSpent / cat.budget_mensuel) * 100)) : 0;

                    return (
                        <Card key={cat.id} className="rounded-[24px] shadow-sm border-slate-200/60 dark:border-slate-800 transition-all hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-10 h-10 rounded-2xl flex items-center justify-center opacity-90"
                                            style={{ backgroundColor: `${cat.couleur}20`, color: cat.couleur }}
                                        >
                                            <Layers className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">{cat.nom}</CardTitle>
                                            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5" style={{ color: cat.type === 'fixe' ? '#3b82f6' : '#8b5cf6' }}>
                                                {cat.type}
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="w-2.5 h-2.5 rounded-full"
                                        style={{ backgroundColor: cat.couleur }}
                                    />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className="text-slate-500">Consommé</span>
                                        <div className="font-bold">
                                            <span className="text-slate-900 dark:text-slate-50">{pseudoSpent.toFixed(0)} €</span>
                                            <span className="text-slate-400 font-normal"> / {cat.budget_mensuel || 0} €</span>
                                        </div>
                                    </div>

                                    <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-500 ease-out"
                                            style={{
                                                width: `${percent}%`,
                                                backgroundColor: percent > 90 ? '#ef4444' : percent > 75 ? '#f59e0b' : cat.couleur
                                            }}
                                        />
                                    </div>

                                    <div className="text-right text-xs font-semibold text-slate-400">
                                        {percent}% utilisé
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}

                {(!categories || categories.length === 0) && (
                    <div className="col-span-full py-16 text-center text-muted-foreground border-2 rounded-[24px] border-dashed border-slate-200 dark:border-slate-800">
                        Aucune catégorie configurée
                    </div>
                )}
            </div>
        </div>
    )
}
