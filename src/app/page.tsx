import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Onboarding } from '@/components/onboarding'

export default async function Home() {
    const cookieStore = await cookies()
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll()
                }
            }
        }
    )

    const { data: { user } } = await supabase.auth.getUser()

    // Middleware ensures we only get here if onboarding_completed = false
    if (user) {
        return <Onboarding />
    }

    return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-gray-50 dark:bg-zinc-950 p-4 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                Kakebo App
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-[600px]">
                Gérez votre budget personnel, suivez vos dépenses, et atteignez vos objectifs financiers avec Kakebo.
            </p>
            <div className="flex space-x-4">
                <Link href="/login">
                    <Button size="lg" className="rounded-xl px-8 h-12 text-md font-bold bg-blue-600 hover:bg-blue-700">Se connecter</Button>
                </Link>
                <Link href="/kakebo">
                    <Button size="lg" variant="outline" className="rounded-xl px-8 h-12 text-md font-bold">Découvrir Kake-Tier</Button>
                </Link>
            </div>
        </div>
    )
}
