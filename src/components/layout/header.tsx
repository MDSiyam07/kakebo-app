import { UserCircle } from 'lucide-react'
import { MobileNav } from './mobile-nav'
import { Button } from '../ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function Header() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const isMock = process.env.NEXT_PUBLIC_MOCK_MODE === 'true'

    async function signOut() {
        'use server'
        if (process.env.NEXT_PUBLIC_MOCK_MODE === 'true') {
            const { cookies } = await import('next/headers')
                ; (await cookies()).delete('mock_auth')
            redirect('/login')
        }
        const supabase = await createClient()
        await supabase.auth.signOut()
        redirect('/login')
    }

    return (
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <MobileNav />
            <div className="w-full flex-1">
                {/* We can put search here if needed */}
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="icon" className="rounded-full">
                        <UserCircle className="h-5 w-5" />
                        <span className="sr-only">Toggle user menu</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                        {isMock ? 'Utilisateur Test' : (user?.email || 'Mon Compte')}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Paramètres</DropdownMenuItem>
                    <DropdownMenuItem>Support</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <form action={signOut}>
                        <button type="submit" className="w-full text-left">
                            <DropdownMenuItem>Déconnexion</DropdownMenuItem>
                        </button>
                    </form>
                </DropdownMenuContent>
            </DropdownMenu>
        </header>
    )
}
