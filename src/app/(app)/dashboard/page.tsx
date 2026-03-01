import { getDashboardData } from './actions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowDownIcon, ArrowUpIcon, Wallet, Target, TrendingUp, TrendingDown, PiggyBank, Plus } from 'lucide-react'
import Link from 'next/link'
import { Charts } from './charts' // Client component for Recharts
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default async function DashboardPage() {
    const data = await getDashboardData()

    return (
        <div className="flex flex-col gap-8 w-full">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1 flex items-center gap-2">Hey ! 👋</h1>
                    <p className="text-muted-foreground font-medium capitalize">
                        {format(new Date(), 'MMMM yyyy', { locale: fr })} • 家計簿
                    </p>
                </div>
                <Link href="/nouvelle-transaction">
                    <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-1 hover:shadow-xl active:scale-95">
                        <Plus className="h-6 w-6" />
                    </button>
                </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {/* Revenus */}
                <Card className="group bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30 rounded-[24px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer active:scale-[0.98]">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">Revenus</CardTitle>
                        <div className="bg-blue-100 dark:bg-blue-900/40 p-2 rounded-full transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-active:scale-95">
                            <Wallet className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mb-2 sm:mb-3">{data.kpis.revenus} €</div>
                        <div className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 rounded-full">
                            <TrendingUp className="w-3 h-3" /> +12%
                        </div>
                    </CardContent>
                </Card>

                {/* Dépenses */}
                <Card className="group bg-orange-50/50 dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/30 rounded-[24px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer active:scale-[0.98]">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">Dépenses</CardTitle>
                        <div className="bg-orange-100 dark:bg-orange-900/40 p-2 rounded-full transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-active:scale-95">
                            <ArrowDownIcon className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mb-2 sm:mb-3">{data.kpis.depenses} €</div>
                        <div className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-rose-500 dark:text-rose-400 bg-rose-100 dark:bg-rose-500/20 px-2 py-0.5 rounded-full">
                            <TrendingDown className="w-3 h-3" /> -5%
                        </div>
                    </CardContent>
                </Card>

                {/* Épargne */}
                <Card className="group bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30 rounded-[24px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer active:scale-[0.98]">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">Épargne</CardTitle>
                        <div className="bg-emerald-100 dark:bg-emerald-900/40 p-2 rounded-full transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-active:scale-95">
                            <PiggyBank className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mb-2 sm:mb-3">{data.kpis.epargne} €</div>
                        <div className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 rounded-full">
                            <TrendingUp className="w-3 h-3" /> 93% 🔥
                        </div>
                    </CardContent>
                </Card>

                {/* Objectifs */}
                <Card className="group bg-indigo-50/40 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-900/30 rounded-[24px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer active:scale-[0.98]">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">Objectifs</CardTitle>
                        <div className="bg-indigo-100 dark:bg-indigo-900/40 p-2 rounded-full transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-active:scale-95">
                            <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mb-2 sm:mb-3">{data.kpis.objectifProgress}%</div>
                        <div className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 rounded-full">
                            <TrendingUp className="w-3 h-3" /> Japon 🇯🇵
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-7">
                <Card className="lg:col-span-4 rounded-[24px] shadow-sm border-slate-200/60 dark:border-slate-800">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                            📈 Épargne — 6 derniers mois
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[280px] pt-4">
                        <Charts type="line" data={data.lineChartData} />
                    </CardContent>
                </Card>

                <Card className="lg:col-span-3 rounded-[24px] shadow-sm border-slate-200/60 dark:border-slate-800">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                            🍩 Dépenses par catégorie
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[280px] pt-4">
                        {data.pieChartData.length > 0 ? (
                            <Charts type="pie" data={data.pieChartData} />
                        ) : (
                            <div className="flex h-full items-center justify-center text-muted-foreground">
                                Aucune dépense ce mois-ci
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Card className="rounded-[24px] shadow-sm border-slate-200/60 dark:border-slate-800 pt-6">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                        💸 Dernières transactions
                    </CardTitle>
                    <div className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full cursor-pointer hover:bg-blue-100 transition-colors">
                        Voir tout →
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {data.recentTransactions.map((tx: any) => (
                            <div key={tx.id} className="flex items-center justify-between text-sm py-3 px-3 border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 rounded-xl transition-colors">
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className="text-slate-500 font-medium whitespace-nowrap w-12 shrink-0 text-xs">
                                        {format(new Date(tx.date), 'dd MMM', { locale: fr })}
                                    </div>
                                    <div className="truncate font-bold text-slate-900 dark:text-slate-100">
                                        {tx.description}
                                    </div>
                                    <div className="hidden sm:block shrink-0">
                                        {tx.categories ? (
                                            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide" style={{ backgroundColor: tx.categories.couleur + '15', color: tx.categories.couleur }}>
                                                {tx.categories.nom}
                                            </span>
                                        ) : null}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0 pl-2">
                                    <div className="sm:hidden block">
                                        {tx.categories ? (
                                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tx.categories.couleur }}></div>
                                        ) : null}
                                    </div>
                                    <div className={`text-right font-bold whitespace-nowrap ${tx.type === 'revenu' ? 'text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>
                                        {tx.type === 'revenu' ? '+' : ''}{tx.montant} €
                                    </div>
                                </div>
                            </div>
                        ))}
                        {data.recentTransactions.length === 0 && (
                            <div className="text-center py-6 text-muted-foreground text-sm font-medium">
                                Aucune transaction récente
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
