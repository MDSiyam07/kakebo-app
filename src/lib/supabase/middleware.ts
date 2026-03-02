import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
                    supabaseResponse = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // IMPORTANT: Avoid writing any logic between createServerClient and
    // supabase.auth.getUser(). A simple mistake could make it very hard to debug
    // issues with users being randomly logged out.

    const {
        data: { user },
    } = await supabase.auth.getUser()

    const isAuthRoute = request.nextUrl.pathname.startsWith('/login')
    const pathname = request.nextUrl.pathname

    if (
        !user &&
        !isAuthRoute &&
        !pathname.startsWith('/api') && // Don't block API routes here
        pathname !== '/' && // allow landing page
        pathname !== '/kakebo' // allow explainer page
    ) {
        // no user, potentially respond by redirecting the user to the login page
        const url = request.nextUrl.clone()
        url.pathname = '/login'
        return NextResponse.redirect(url)
    }

    if (user) {
        // Check onboarding status
        const { data: profile } = await supabase
            .from('users')
            .select('onboarding_completed')
            .eq('id', user.id)
            .single()

        const hasCompletedOnboarding = profile?.onboarding_completed || false

        // Redirect to onboarding if not completed and outside allowed paths
        const isExemptRoute = pathname === '/' || pathname.startsWith('/api') || pathname === '/kakebo'

        if (!hasCompletedOnboarding && !isExemptRoute) {
            const url = request.nextUrl.clone()
            url.pathname = '/'
            return NextResponse.redirect(url)
        }

        // Redirect to dashboard if logged in, onboarded, and trying to access login or landing page
        if (hasCompletedOnboarding && (isAuthRoute || pathname === '/')) {
            const url = request.nextUrl.clone()
            url.pathname = '/dashboard'
            return NextResponse.redirect(url)
        }
    }

    return supabaseResponse
}
