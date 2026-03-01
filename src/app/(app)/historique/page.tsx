import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { Search, Filter, ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import { MOCK_MODE, mockTransactions } from '@/lib/mockData'

export default async function HistoriquePage() {
    let transactions: any[] = []

    if (MOCK_MODE) {
        transactions = mockTransactions
    } else {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) return null

        // Fetch all transactions, order by date descending
        // Ideally, implemented with pagination, but for now we fetch top 100
        const { data } = await supabase
            .from('transactions')
            .select(`
          id, montant, date, description, type, moyen_paiement,
          categories(nom, couleur)
        `)
            .order('date', { ascending: false })
            .limit(100)

        transactions = data || []
    }

    return (
        <div className="w-full space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-1 flex items-center gap-2">Historique 📜</h1>
                <p className="text-muted-foreground font-medium">Consultez et filtrez vos transactions passées</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Rechercher une transaction..."
                        className="pl-9 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl h-11"
                    />
                </div>
                <div className="flex gap-2">
                    <Select defaultValue="all-cats">
                        <SelectTrigger className="w-[160px] bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl h-11">
                            <SelectValue placeholder="Catégories" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                            <SelectItem value="all-cats">Toutes catégories</SelectItem>
                            <SelectItem value="logement">Logement</SelectItem>
                            <SelectItem value="alimentation">Alimentation</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select defaultValue="all-types">
                        <SelectTrigger className="w-[140px] bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl h-11">
                            <SelectValue placeholder="Types" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                            <SelectItem value="all-types">Tous types</SelectItem>
                            <SelectItem value="depenses">Dépenses</SelectItem>
                            <SelectItem value="revenus">Revenus</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-3">
                {transactions && transactions.length > 0 ? (
                    transactions.map((tx: any) => (
                        <div
                            key={tx.id}
                            className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-[20px] shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center gap-4 overflow-hidden pr-2">
                                <div className={`shrink-0 p-3 rounded-2xl flex items-center justify-center ${tx.type === 'revenu' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'}`}>
                                    {tx.type === 'revenu' ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
                                </div>
                                <div className="overflow-hidden">
                                    <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-1">
                                        <span className="truncate">{tx.description}</span>
                                        {tx.categories ? (
                                            <span className="shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide" style={{ backgroundColor: tx.categories.couleur + '15', color: tx.categories.couleur }}>
                                                {tx.categories.nom}
                                            </span>
                                        ) : null}
                                    </div>
                                    <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
                                        <span className="shrink-0">{format(new Date(tx.date), 'dd MMM yyyy', { locale: fr })}</span>
                                        <span className="shrink-0 w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                                        <span className="capitalize truncate">{tx.moyen_paiement}</span>
                                    </div>
                                </div>
                            </div>
                            <div className={`shrink-0 whitespace-nowrap text-lg font-bold ${tx.type === 'revenu' ? 'text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>
                                {tx.type === 'revenu' ? '+' : '-'}{tx.montant} €
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-[20px] border border-slate-100 dark:border-slate-800 border-dashed">
                        <p className="text-muted-foreground font-medium">Aucune transaction trouvée.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
