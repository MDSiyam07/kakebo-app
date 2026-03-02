import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle2, TrendingUp, Bell, Search, Sparkles } from 'lucide-react'

export default function KakeboExplicationPage() {
    return (
        <div className="min-h-[100dvh] bg-slate-50 dark:bg-slate-950 px-4 py-8 sm:py-16 md:py-24 font-sans">
            <div className="max-w-3xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-2xl flex items-center justify-center mx-auto text-3xl mb-4">
                        🎌
                    </div>
                    <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">Kakebo expliqué simplement</h1>
                    <p className="text-lg md:text-xl text-slate-500 font-medium max-w-xl mx-auto">
                        Découvrez la méthode centenaire japonaise pour reprendre le contrôle de votre argent, sans frustration.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[32px] p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-6">
                        <Sparkles className="w-6 h-6 text-amber-500" /> Les origines : 1904
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                        Le <strong>Kakebo</strong> (家計簿), qui se traduit par "livre de comptes de ménage", a été inventé au Japon en 1904 par Motoko Hani. L'idée fondatrice est simple : en écrivant physiquement ses dépenses, on prend conscience de ses habitudes, ce qui permet de réduire les achats impulsifs et de maximiser l'épargne.
                    </p>

                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/20 mb-8">
                        <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-4">La méthode repose sur 4 questions clés chaque mois :</h3>
                        <ul className="space-y-3">
                            <li className="flex gap-3 text-slate-700 dark:text-slate-300">
                                <div className="mt-0.5 text-blue-500"><CheckCircle2 className="w-5 h-5" /></div>
                                <span><strong>Combien d'argent avez-vous ?</strong> (Revenus)</span>
                            </li>
                            <li className="flex gap-3 text-slate-700 dark:text-slate-300">
                                <div className="mt-0.5 text-blue-500"><CheckCircle2 className="w-5 h-5" /></div>
                                <span><strong>Combien souhaitez-vous épargner ?</strong> (Vos objectifs)</span>
                            </li>
                            <li className="flex gap-3 text-slate-700 dark:text-slate-300">
                                <div className="mt-0.5 text-blue-500"><CheckCircle2 className="w-5 h-5" /></div>
                                <span><strong>Combien dépensez-vous ?</strong> (Catégorisées en fix, variable, et plaisir)</span>
                            </li>
                            <li className="flex gap-3 text-slate-700 dark:text-slate-300">
                                <div className="mt-0.5 text-blue-500"><CheckCircle2 className="w-5 h-5" /></div>
                                <span><strong>Comment pouvez-vous vous améliorer ?</strong> (L'analyse de fin de mois)</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-slate-900 rounded-[24px] p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                        <TrendingUp className="w-8 h-8 text-emerald-500 mb-4" />
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">Pourquoi ça marche ?</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Le Kakebo transforme l'anxiété financière en clarté. Vous ne supprimez pas vos plaisirs, vous les planifiez. C'est la pleine conscience appliquée au portefeuille.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-[24px] p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                        <Bell className="w-8 h-8 text-indigo-500 mb-4" />
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">KakeTier en 2026</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Nous avons repris cette méthode papier pour en faire une application rapide : 2 minutes par jour, intégration web, graphiques automatiques et suggestions IA (bientôt).
                        </p>
                    </div>
                </div>

                <div className="flex justify-center pt-8">
                    <Link href="/">
                        <Button className="h-14 px-8 rounded-2xl bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-lg shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95">
                            Commencer le tracking
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
