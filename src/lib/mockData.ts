export const MOCK_MODE = process.env.NEXT_PUBLIC_MOCK_MODE === 'true';

const now = new Date();
const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

export const mockCategories = [
    { id: 'cat-1', nom: 'Logement', type: 'fixe', couleur: '#ef4444', budget_mensuel: 1000 },
    { id: 'cat-2', nom: 'Alimentation', type: 'variable', couleur: '#f97316', budget_mensuel: 400 },
    { id: 'cat-3', nom: 'Transports', type: 'variable', couleur: '#eab308', budget_mensuel: 150 },
    { id: 'cat-4', nom: 'Loisirs', type: 'plaisir', couleur: '#3b82f6', budget_mensuel: 200 },
    { id: 'cat-5', nom: 'Salaire', type: 'revenu', couleur: '#10b981', budget_mensuel: 2500 }
];

export const mockTransactions = [
    { id: 'tx-1', type: 'revenu', montant: 2500, date: `${currentMonthStr}-01`, description: 'Salaire', moyen_paiement: 'virement', categories: mockCategories.find(c => c.id === 'cat-5') },
    { id: 'tx-2', type: 'depense', montant: 850, date: `${currentMonthStr}-02`, description: 'Loyer', moyen_paiement: 'virement', categories: mockCategories.find(c => c.id === 'cat-1') },
    { id: 'tx-3', type: 'depense', montant: 120.50, date: `${currentMonthStr}-05`, description: 'Courses Intermarché', moyen_paiement: 'carte', categories: mockCategories.find(c => c.id === 'cat-2') },
    { id: 'tx-4', type: 'depense', montant: 45, date: `${currentMonthStr}-10`, description: 'Pass Navigo', moyen_paiement: 'carte', categories: mockCategories.find(c => c.id === 'cat-3') },
    { id: 'tx-5', type: 'depense', montant: 85, date: `${currentMonthStr}-15`, description: 'Restaurant', moyen_paiement: 'carte', categories: mockCategories.find(c => c.id === 'cat-4') },
];

export const mockGoals = [
    { id: 'goal-1', nom: 'Voyage au Japon', montant_cible: 3000, date_cible: '2026-12-31', progression: 45 },
    { id: 'goal-2', nom: 'Fonds d\'urgence', montant_cible: 5000, date_cible: '2026-06-30', progression: 80 }
];

// For the dashboard charts
export const mockPieChartData = mockCategories
    .filter(c => c.type !== 'revenu')
    .map((c, i) => ({
        name: c.nom,
        value: [850, 120.5, 45, 85][i], // Map to transaction amounts
        fill: c.couleur
    }));

export const mockLineChartData = [
    { name: 'Jan', epargne: 300, revenus: 2500, depenses: 2200 },
    { name: 'Fév', epargne: 450, revenus: 2500, depenses: 2050 },
    { name: 'Mar', epargne: 200, revenus: 2500, depenses: 2300 },
    { name: 'Avr', epargne: 500, revenus: 2500, depenses: 2000 },
    { name: 'Mai', epargne: 600, revenus: 2500, depenses: 1900 },
    { name: 'Juin', epargne: 1400, revenus: 2500, depenses: 1100 },
];

export const mockDashboardData = {
    kpis: {
        revenus: 2500,
        depenses: 1100.5,
        epargne: 1399.5,
        objectifProgress: 62
    },
    pieChartData: mockPieChartData,
    lineChartData: mockLineChartData,
    recentTransactions: mockTransactions
};
