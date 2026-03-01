import { NextResponse } from 'next/server'

// Simple heuristics logic for category suggestions
export async function POST(request: Request) {
    try {
        const { description } = await request.json()
        const desc = (description || '').toLowerCase()

        let suggestedCategory = null

        if (desc.includes('uber') || desc.includes('deliveroo') || desc.includes('justeat') || desc.includes('resto') || desc.includes('restaurant')) {
            suggestedCategory = 'Restauration'
        } else if (desc.includes('leclerc') || desc.includes('carrefour') || desc.includes('auchan') || desc.includes('courses')) {
            suggestedCategory = 'Courses'
        } else if (desc.includes('free') || desc.includes('orange') || desc.includes('netflix') || desc.includes('spotify') || desc.includes('abonnement')) {
            suggestedCategory = 'Abonnements'
        } else if (desc.includes('sncf') || desc.includes('blablacar') || desc.includes('essence') || desc.includes('total')) {
            suggestedCategory = 'Transports'
        } else if (desc.includes('salaire') || desc.includes('virement employeur')) {
            suggestedCategory = 'Salaire'
        }

        return NextResponse.json({ suggestedCategory })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
