'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { ChevronRight, ChevronLeft, Target, Wallet, Send, CheckCircle2, Sparkles, TrendingUp, HomeIcon, Coffee, PiggyBank } from 'lucide-react'

export function Onboarding() {
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    // Form states
    const [goal, setGoal] = useState({ nom: 'Voyage Japon', montant_cible: '5000', date_cible: '' })
    const [transaction, setTransaction] = useState({ montant: '12', description: 'Café' })
    const [suggestedCategory, setSuggestedCategory] = useState<string | null>(null)

    const nextStep = () => setStep(s => Math.min(s + 1, 5))
    const prevStep = () => setStep(s => Math.max(s - 1, 1))

    const handleGoalSubmit = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/goals', {
                method: 'POST',
                body: JSON.stringify(goal),
                headers: { 'Content-Type': 'application/json' }
            })
            if (!res.ok) throw new Error('Erreur lors de la création de l\'objectif')
            nextStep()
        } catch (e: any) {
            toast.error(e.message)
        } finally {
            setLoading(false)
        }
    }

    const handleCategoriesSubmit = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/categories/default', { method: 'POST' })
            if (!res.ok) throw new Error('Erreur création catégories')
            nextStep()
        } catch (e: any) {
            toast.error(e.message)
        } finally {
            setLoading(false)
        }
    }

    const handleTransactionSubmit = async () => {
        setLoading(true)
        try {
            // First optionally get category suggestion
            // But for simplicity in onboarding, we just send it
            const res = await fetch('/api/transactions', {
                method: 'POST',
                body: JSON.stringify({
                    montant: transaction.montant,
                    description: transaction.description,
                    type: 'depense',
                    moyen_paiement: 'carte'
                }),
                headers: { 'Content-Type': 'application/json' }
            })
            if (!res.ok) throw new Error('Erreur lors de la création')
            toast.success("✅ Tu vois où va ton argent !")
            nextStep()
        } catch (e: any) {
            toast.error(e.message)
        } finally {
            setLoading(false)
        }
    }

    const handleComplete = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/onboarding/complete', { method: 'POST' })
            if (!res.ok) throw new Error('Erreur finalisation')
            router.push('/dashboard')
            router.refresh()
        } catch (e: any) {
            toast.error(e.message)
            setLoading(false)
        }
    }

    return (
        <div className="min-h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 p-4">
            <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full relative">

                {/* Dots indicator */}
                <div className="flex justify-center gap-2 mb-8 absolute top-8 left-0 right-0">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={`h-2 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-blue-600' : 'w-2 bg-slate-200 dark:bg-slate-800'}`} />
                    ))}
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-all">

                    {step === 1 && (
                        <div className="space-y-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-full flex items-center justify-center mx-auto text-4xl">
                                🎌
                            </div>
                            <div>
                                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">BIENVENUE KAKE-TIER</h1>
                                <p className="text-slate-500 leading-relaxed font-medium">
                                    "Kakebo japonais = conscience de tes dépenses → maîtrise financière."
                                </p>
                            </div>
                            <Button onClick={nextStep} className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold">
                                Commencer
                            </Button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="text-center">
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                                    🎯 Ton Objectif ?
                                </h2>
                                <p className="text-slate-500 text-sm mt-2">Définit un but à atteindre !</p>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="uppercase text-[11px] font-bold text-slate-400 tracking-wider">Nom du projet</Label>
                                    <Input
                                        value={goal.nom}
                                        onChange={e => setGoal({ ...goal, nom: e.target.value })}
                                        className="h-14 rounded-2xl bg-slate-50 border-slate-200 dark:bg-slate-800/80 dark:border-slate-700 font-bold"
                                        placeholder="Ex: Maintien, Voyage..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="uppercase text-[11px] font-bold text-slate-400 tracking-wider">Montant cible (€)</Label>
                                    <Input
                                        type="number"
                                        value={goal.montant_cible}
                                        onChange={e => setGoal({ ...goal, montant_cible: e.target.value })}
                                        className="h-14 rounded-2xl bg-slate-50 border-slate-200 dark:bg-slate-800/80 dark:border-slate-700 font-bold text-lg"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="uppercase text-[11px] font-bold text-slate-400 tracking-wider">Date cible (Optionnel)</Label>
                                    <Input
                                        type="date"
                                        value={goal.date_cible}
                                        onChange={e => setGoal({ ...goal, date_cible: e.target.value })}
                                        className="h-14 rounded-2xl bg-slate-50 border-slate-200 dark:bg-slate-800/80 dark:border-slate-700 font-bold"
                                    />
                                </div>
                            </div>

                            <Button onClick={handleGoalSubmit} disabled={loading} className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold">
                                {loading ? 'Création...' : 'Suivant'}
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="text-center">
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                                    📦 Catégories Essentielles
                                </h2>
                                <p className="text-slate-500 text-sm mt-2">Nous préparons ta configuration Kake-Tier.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl text-center border border-blue-100 dark:border-blue-900/30">
                                    <HomeIcon className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                                    <div className="font-bold text-blue-700 dark:text-blue-400 text-sm">Logement</div>
                                </div>
                                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-2xl text-center border border-orange-100 dark:border-orange-900/30">
                                    <Coffee className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                                    <div className="font-bold text-orange-700 dark:text-orange-400 text-sm">Nourriture</div>
                                </div>
                                <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-2xl text-center border border-pink-100 dark:border-pink-900/30">
                                    <Smile className="w-6 h-6 text-pink-500 mx-auto mb-2" />
                                    <div className="font-bold text-pink-700 dark:text-pink-400 text-sm">Loisirs</div>
                                </div>
                                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl text-center border border-emerald-100 dark:border-emerald-900/30">
                                    <PiggyBank className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                                    <div className="font-bold text-emerald-700 dark:text-emerald-400 text-sm">Épargne</div>
                                </div>
                            </div>

                            <p className="text-center text-slate-500 text-sm italic font-medium">✨ Tu pourras les personnaliser plus tard.</p>

                            <Button onClick={handleCategoriesSubmit} disabled={loading} className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold">
                                {loading ? 'Configuration...' : 'Suivant'}
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="text-center">
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                                    💸 1ère Transaction
                                </h2>
                                <p className="text-slate-500 text-sm mt-2">Enregistre ta première dépense !</p>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="uppercase text-[11px] font-bold text-slate-400 tracking-wider">Montant (€)</Label>
                                    <Input
                                        type="number"
                                        value={transaction.montant}
                                        onChange={e => setTransaction({ ...transaction, montant: e.target.value })}
                                        className="h-16 rounded-2xl bg-rose-50 border-rose-100 dark:bg-slate-800/80 dark:border-slate-700 font-bold text-3xl text-rose-500 text-center"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="uppercase text-[11px] font-bold text-slate-400 tracking-wider">Description</Label>
                                    <Input
                                        value={transaction.description}
                                        onChange={e => {
                                            setTransaction({ ...transaction, description: e.target.value })
                                            if (e.target.value.toLowerCase().includes('caf')) setSuggestedCategory("Loisirs ?")
                                            else setSuggestedCategory(null)
                                        }}
                                        className="h-14 rounded-2xl bg-slate-50 border-slate-200 dark:bg-slate-800/80 dark:border-slate-700 font-bold"
                                    />
                                    {suggestedCategory && (
                                        <div className="text-xs font-bold text-indigo-500 flex items-center justify-end gap-1 mt-1">
                                            <Sparkles className="w-3 h-3" /> IA suggère : {suggestedCategory}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <Button onClick={handleTransactionSubmit} disabled={loading} className="w-full h-14 rounded-2xl bg-[#10B981] hover:bg-emerald-600 text-lg font-bold shadow-md shadow-emerald-500/20">
                                {loading ? 'Envoi...' : 'Ajouter'}
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    )}

                    {step === 5 && (
                        <div className="space-y-6 text-center animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="w-10 h-10" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">Insights Auto 🤖</h2>
                                <p className="text-slate-500 leading-relaxed font-medium">
                                    "Des rapports auto arrivent chaque mois dans ta boîte mail pour analyser tes dépenses."
                                </p>
                            </div>

                            <div className="pt-4">
                                <Button onClick={handleComplete} disabled={loading} className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold">
                                    {loading ? 'Finalisation...' : 'Découvrir Dashboard'}
                                    <CheckCircle2 className="ml-2 w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    )}

                </div>

                {/* Back button */}
                {step > 1 && (
                    <div className="absolute top-20 left-0">
                        <Button variant="ghost" size="icon" onClick={prevStep} className="rounded-full bg-white dark:bg-slate-900 shadow-sm md:absolute md:-left-16 md:top-1/2">
                            <ChevronLeft className="w-6 h-6 text-slate-400" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}

function Smile(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
    )
}
