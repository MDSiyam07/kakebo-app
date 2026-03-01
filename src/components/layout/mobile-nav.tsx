'use client'

import React, { useState } from 'react'
import { Menu, TrendingUp, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from '@/components/ui/sheet'
import { navItems } from './sidebar'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function MobileNav() {
    const [open, setOpen] = useState(false)
    const pathname = usePathname()

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 md:hidden rounded-xl border-slate-200 dark:border-slate-800">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col w-[300px] border-r-0 rounded-r-[32px] p-6 sm:w-[320px] bg-white dark:bg-slate-950 shadow-2xl">
                <SheetTitle className="sr-only">Navigation Mobile</SheetTitle>

                <div className="flex items-center gap-3 mb-8 mt-4 px-2">
                    <div className="bg-[#3B82F6] text-white p-2.5 rounded-[14px] shadow-sm flex items-center justify-center">
                        <Sparkles className="h-6 w-6" />
                    </div>
                    <div>
                        <div className="font-extrabold text-2xl leading-tight text-[#2563EB] dark:text-[#3B82F6] tracking-tight">Kakebo</div>
                        <div className="text-[11px] text-slate-400 font-medium tracking-wide mt-0.5">家計簿 ✨</div>
                    </div>
                </div>

                <nav className="grid gap-2 text-lg font-medium px-2">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    'flex items-center gap-4 rounded-[20px] px-4 py-3.5 text-[15px] transition-all duration-200',
                                    isActive
                                        ? 'bg-[#3B82F6] text-white shadow-md shadow-blue-500/20 font-bold'
                                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                )}
                            >
                                <Icon className={cn("h-[22px] w-[22px]", isActive ? "text-white" : "text-slate-400")} />
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="mt-auto">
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
            </SheetContent>
        </Sheet>
    )
}
