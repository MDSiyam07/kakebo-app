'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { createBrowserClient } from '@supabase/ssr'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { MOCK_MODE, mockCategories } from '@/lib/mockData'

export default function NouvelleTransactionPage() {
    const router = useRouter()

    // Only init supabase if not in mock mode
    const supabase = MOCK_MODE ? null : createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const [categories, setCategories] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        montant: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        description: '',
        moyen_paiement: 'carte',
        category_id: '',
        type: 'depense'
    })

    useEffect(() => {
        if (MOCK_MODE) {
            setCategories(mockCategories)
            return
        }

        async function fetchCategories() {
            if (!supabase) return
            const { data, error } = await supabase.from('categories').select('id, nom')
            if (data) setCategories(data)
        }
        fetchCategories()
    }, [supabase])

    // Auto-suggest category via heuristics
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (formData.description.length > 2) {
                try {
                    const res = await fetch('/api/suggest-category', {
                        method: 'POST',
                        body: JSON.stringify({ description: formData.description }),
                        headers: { 'Content-Type': 'application/json' }
                    })
                    const { suggestedCategory } = await res.json()

                    if (suggestedCategory) {
                        // Find category in user's list, matching by name loosely
                        const match = categories.find(c => c.nom.toLowerCase().includes(suggestedCategory.toLowerCase()))
                        if (match && !formData.category_id) {
                            setFormData(f => ({ ...f, category_id: match.id }))
                            toast.info(`Catégorie suggérée : ${match.nom}`)
                        }
                    }
                } catch (e) {
                    console.error(e)
                }
            }
        }, 500)
        return () => clearTimeout(timer)
    }, [formData.description, categories])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            if (MOCK_MODE) {
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 500))
                toast.success('Transaction enregistrée (Mode Factice)')
                router.push('/dashboard')
                router.refresh()
                return
            }

            if (!supabase) throw new Error("Client non initialisé")

            // Create user month if not exists
            const year = new Date(formData.date).getFullYear()
            const month = new Date(formData.date).getMonth() + 1
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error("Non autorisé")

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

            // Add actual transaction
            const { error: txError } = await supabase.from('transactions').insert({
                user_id: user.id,
                month_id,
                category_id: formData.category_id || null,
                type: formData.type,
                montant: parseFloat(formData.montant),
                date: formData.date,
                description: formData.description,
                moyen_paiement: formData.moyen_paiement
            })

            if (txError) throw txError

            // Async trigger for n8n Webhook
            fetch('/api/n8n-report', { method: 'POST' }).catch(console.error)

            toast.success('Transaction enregistrée')
            router.push('/dashboard')
            router.refresh()

        } catch (error: any) {
            toast.error(error.message || 'Erreur lors de l\'enregistrement')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-xl mx-auto w-full py-4 px-2 sm:py-8 sm:px-0">
            <Card className="rounded-[32px] sm:shadow-xl sm:border-slate-200/50 dark:border-slate-800 border-0 shadow-none bg-transparent sm:bg-white dark:sm:bg-slate-900 flex flex-col">
                <CardHeader className="pb-8">
                    <CardTitle className="text-2xl font-extrabold flex items-center gap-2 text-slate-800 dark:text-slate-100">
                        ⚡️ Nouvelle transaction
                    </CardTitle>
                </CardHeader>
                <form onSubmit={handleSubmit} className="flex flex-col flex-1">
                    <CardContent className="space-y-6 flex-1">
                        <div className="mb-6">
                            <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-[20px]">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'depense' })}
                                    className={`flex-1 py-3 text-[15px] font-bold text-center rounded-[16px] transition-all duration-300 flex items-center justify-center gap-2 ${formData.type === 'depense'
                                        ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                                        }`}
                                >
                                    💸 Dépense
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'revenu' })}
                                    className={`flex-1 py-3 text-[15px] font-bold text-center rounded-[16px] transition-all duration-300 flex items-center justify-center gap-2 ${formData.type === 'revenu'
                                        ? 'bg-[#10B981] text-white shadow-md shadow-emerald-500/20'
                                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                                        }`}
                                >
                                    💰 Revenu
                                </button>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label htmlFor="montant" className="text-[11px] text-slate-400 font-bold tracking-widest uppercase">Montant</Label>
                            <div className="relative">
                                <Input
                                    required
                                    id="montant"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    placeholder="0.00"
                                    className="bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 rounded-2xl h-16 text-3xl font-bold text-slate-800 dark:text-slate-100 pr-12 focus-visible:ring-blue-500 shadow-sm transition-all"
                                    value={formData.montant}
                                    onChange={e => setFormData({ ...formData, montant: e.target.value })}
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">
                                    €
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-5">
                            <div className="space-y-3">
                                <Label htmlFor="date" className="text-[11px] text-slate-400 font-bold tracking-widest uppercase">Date</Label>
                                <Input
                                    required
                                    id="date"
                                    type="date"
                                    className="bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 rounded-xl h-[52px] font-semibold text-slate-700 dark:text-slate-200 shadow-sm focus-visible:ring-blue-500 transition-all"
                                    value={formData.date}
                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>

                            <div className="space-y-3">
                                <Label className="text-[11px] text-slate-400 font-bold tracking-widest uppercase">Moyen de paiement</Label>
                                <Select value={formData.moyen_paiement} onValueChange={v => setFormData({ ...formData, moyen_paiement: v })}>
                                    <SelectTrigger className="bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 rounded-xl h-[52px] font-semibold text-slate-700 dark:text-slate-200 shadow-sm focus-visible:ring-blue-500 transition-all">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="rounded-xl font-semibold">
                                        <SelectItem value="carte">💳 Carte</SelectItem>
                                        <SelectItem value="cash">💵 Cash</SelectItem>
                                        <SelectItem value="virement">🏦 Virement</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label htmlFor="description" className="text-[11px] text-slate-400 font-bold tracking-widest uppercase">Description</Label>
                            <Input
                                required
                                id="description"
                                placeholder="Ex: Auchan sushi 🍣"
                                className="bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 rounded-xl h-[52px] font-semibold text-slate-700 dark:text-slate-200 shadow-sm focus-visible:ring-blue-500 transition-all"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="space-y-3">
                            <Label className="text-[11px] text-slate-400 font-bold tracking-widest uppercase">Catégorie</Label>
                            <Select value={formData.category_id} onValueChange={v => setFormData({ ...formData, category_id: v })}>
                                <SelectTrigger className="bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 rounded-xl h-[52px] font-semibold text-slate-700 dark:text-slate-200 shadow-sm focus-visible:ring-blue-500 transition-all">
                                    <SelectValue placeholder="Sélectionner..." />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl font-semibold">
                                    {categories.map(c => (
                                        <SelectItem key={c.id} value={c.id}>
                                            <div className="flex items-center gap-2">
                                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.couleur }}></div>
                                                {c.nom}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                    <CardFooter className="pt-6 pb-6 px-6 sm:px-8">
                        <Button disabled={loading} type="submit" className="w-full h-[56px] rounded-[18px] bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold text-[17px] shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl hover:-translate-y-1 active:scale-[0.98]">
                            {loading ? 'Enregistrement...' : 'Ajouter la transaction ✨'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
