import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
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
                    <Button size="lg">Se connecter</Button>
                </Link>
            </div>
        </div>
    )
}
