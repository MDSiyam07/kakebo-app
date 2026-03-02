export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string
                    email: string
                    pseudo: string | null
                    pays: string | null
                    devise: string | null
                    objectif_epargne_mensuel: number | null
                    onboarding_completed: boolean | null
                    created_at: string | null
                }
                Insert: {
                    id: string
                    email: string
                    pseudo?: string | null
                    pays?: string | null
                    devise?: string | null
                    objectif_epargne_mensuel?: number | null
                    onboarding_completed?: boolean | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    email?: string
                    pseudo?: string | null
                    pays?: string | null
                    devise?: string | null
                    objectif_epargne_mensuel?: number | null
                    onboarding_completed?: boolean | null
                    created_at?: string | null
                }
            }
            months: {
                Row: {
                    id: string
                    user_id: string
                    annee: number
                    mois: number
                    revenus_prevus: number | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    annee: number
                    mois: number
                    revenus_prevus?: number | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    annee?: number
                    mois?: number
                    revenus_prevus?: number | null
                    created_at?: string | null
                }
            }
            categories: {
                Row: {
                    id: string
                    user_id: string
                    nom: string
                    type: 'fixe' | 'variable' | 'plaisir'
                    couleur: string
                    budget_mensuel: number | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    nom: string
                    type: 'fixe' | 'variable' | 'plaisir'
                    couleur: string
                    budget_mensuel?: number | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    nom?: string
                    type?: 'fixe' | 'variable' | 'plaisir'
                    couleur?: string
                    budget_mensuel?: number | null
                    created_at?: string | null
                }
            }
            transactions: {
                Row: {
                    id: string
                    user_id: string
                    month_id: string
                    category_id: string | null
                    type: 'revenu' | 'depense'
                    montant: number
                    date: string
                    description: string | null
                    moyen_paiement: 'carte' | 'cash' | 'virement' | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    month_id: string
                    category_id?: string | null
                    type: 'revenu' | 'depense'
                    montant: number
                    date: string
                    description?: string | null
                    moyen_paiement?: 'carte' | 'cash' | 'virement' | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    month_id?: string
                    category_id?: string | null
                    type?: 'revenu' | 'depense'
                    montant?: number
                    date?: string
                    description?: string | null
                    moyen_paiement?: 'carte' | 'cash' | 'virement' | null
                    created_at?: string | null
                }
            }
            goals: {
                Row: {
                    id: string
                    user_id: string
                    nom: string
                    montant_cible: number
                    date_cible: string | null
                    progression: number | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    nom: string
                    montant_cible: number
                    date_cible?: string | null
                    progression?: number | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    nom?: string
                    montant_cible?: number
                    date_cible?: string | null
                    progression?: number | null
                    created_at?: string | null
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
    }
}
