'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function login(formData: FormData) {
    const supabase = await createClient()

    // type-casting here for convenience
    // in practice, you should validate your inputs
    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    if (process.env.NEXT_PUBLIC_MOCK_MODE === 'true') {
        // Mock login - set a dummy cookie so layout knows we are "logged in" for UI purposes
        (await cookies()).set('mock_auth', 'true')
        redirect('/dashboard')
    }

    const { error } = await supabase.auth.signInWithPassword(data)

    if (error) {
        redirect('/login?message=Email ou mot de passe incorrect')
    }

    revalidatePath('/', 'layout')
    redirect('/dashboard')
}

export async function signup(formData: FormData) {
    const supabase = await createClient()

    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    if (process.env.NEXT_PUBLIC_MOCK_MODE === 'true') {
        (await cookies()).set('mock_auth', 'true')
        redirect('/dashboard')
    }

    const { error, data: authData } = await supabase.auth.signUp(data)

    if (error) {
        redirect('/login?message=' + encodeURIComponent('Erreur: ' + error.message))
    }

    revalidatePath('/', 'layout')

    if (!authData.session) {
        redirect('/login?message=' + encodeURIComponent('Inscription réussie ! Veuillez vérifier vos emails pour confirmer votre compte.'))
    }

    redirect('/dashboard')
}
