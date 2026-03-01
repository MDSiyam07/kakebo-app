import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { format, differenceInMonths } from 'date-fns'
import { Target } from 'lucide-react'

import { MOCK_MODE, mockGoals } from '@/lib/mockData'

export default async function GoalsPage() {
    let goals: any[] = []

    if (MOCK_MODE) {
        goals = mockGoals
    } else {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) return null

        const { data } = await supabase
            .from('goals')
            .select('*')
            .order('date_cible')

        goals = data || []
    }

    return (
        <div className="w-full space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Objectifs d&apos;Épargne</h1>
                    <p className="text-muted-foreground hidden sm:block">
                        Suivez vos objectifs financiers.
                    </p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {goals?.map((goal: any) => {
                    const actuel = (goal.progression / 100) * goal.montant_cible
                    const dateCible = goal.date_cible ? new Date(goal.date_cible) : null
                    const moisRestants = dateCible ? Math.max(1, differenceInMonths(dateCible, new Date())) : 1
                    const recoMensuelle = Math.max(0, (goal.montant_cible - actuel) / moisRestants)

                    return (
                        <Card key={goal.id}>
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <Target className="h-5 w-5 text-blue-500" />
                                        <CardTitle className="text-xl">{goal.nom}</CardTitle>
                                    </div>
                                    <span className="font-bold text-lg text-emerald-600 dark:text-emerald-400">{goal.montant_cible} €</span>
                                </div>
                                {dateCible && (
                                    <CardDescription>
                                        Échéance : {format(dateCible, 'dd/MM/yyyy')}
                                    </CardDescription>
                                )}
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2 mt-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Progression</span>
                                        <span className="font-medium text-blue-900 dark:text-blue-100">{goal.progression}%</span>
                                    </div>
                                    {/* Wrapping Progress to force emerald indicator and blue background if needed */}
                                    <Progress value={goal.progression} className="h-2 bg-blue-100 dark:bg-slate-800" indicatorColor="bg-emerald-500" />
                                    <div className="flex justify-between text-sm text-muted-foreground">
                                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">{Math.round(actuel)} € mis de côté</span>
                                        <span>Reste {Math.round(goal.montant_cible - actuel)} €</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-dashed">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">Recommandation mensuelle</span>
                                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                                            ~{Math.round(recoMensuelle)} € / mois
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}

                {(!goals || goals.length === 0) && (
                    <div className="col-span-full py-12 text-center text-muted-foreground border rounded-lg border-dashed">
                        Vous n&apos;avez pas encore défini d&apos;objectif.
                    </div>
                )}
            </div>
        </div>
    )
}
