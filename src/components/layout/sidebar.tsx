'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Plus, History, Layers, Target, Coins, TrendingUp } from 'lucide-react'

export const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/nouvelle-transaction', label: 'Nouvelle', icon: Plus },
    { href: '/historique', label: 'Historique', icon: History },
    { href: '/categories', label: 'Catégories', icon: Layers },
    { href: '/objectifs', label: 'Objectifs', icon: Target },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-full w-64 flex-col border-r bg-card/50">
            <div className="flex h-[80px] items-center px-6 pt-2">
                <Link href="/" className="flex items-center gap-3">
                    <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                        <Coins className="h-5 w-5" />
                    </div>
                    <div>
                        <div className="font-bold text-lg leading-tight text-slate-800 dark:text-slate-100">Kakebo</div>
                        <div className="text-[10px] text-slate-500 font-medium tracking-wide">家計簿 • Zen Finance ✨</div>
                    </div>
                </Link>
            </div>
            <div className="flex-1 overflow-auto py-4">
                <nav className="grid items-start px-2 text-sm font-medium lg:px-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors text-sm font-semibold',
                                    isActive
                                        ? 'bg-blue-600 text-white shadow-sm'
                                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                                )}
                            >
                                <Icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>
            </div>

            <div className="p-4 mt-auto">
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/30 rounded-2xl p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold mb-2 text-xs">
                        <TrendingUp className="h-3.5 w-3.5 text-amber-500" />
                        <span>Épargne ce mois</span>
                    </div>
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                        465 €
                    </div>
                    <div className="h-2 w-full bg-emerald-100 dark:bg-emerald-950 rounded-full overflow-hidden mb-1.5">
                        <div className="h-full bg-emerald-400 dark:bg-emerald-500 rounded-full w-[93%]" />
                    </div>
                    <div className="text-[10px] text-emerald-700/80 dark:text-emerald-400/80 font-medium">
                        93% de l&apos;objectif 🔥
                    </div>
                </div>
            </div>
        </div>
    )
}
