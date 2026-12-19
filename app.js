// ============================================================================
// VELOCUSTOM - Oficina Reaproveitada (4 Modelos + Editar Modelo), Garagem c/ Specs & Admin
// ============================================================================

const STORAGE_GARAGE_KEY = 'velocustom_saved_garage_v1';
const STORAGE_ORDERS_KEY = 'velocustom_orders_v1';
const STORAGE_CATALOG_KEY = 'velocustom_catalog_v5';
const STORAGE_ADS_KEY = 'velocustom_workshop_ads_v1';

const COLOR_PALETTE = [
  { id: 'crimson', name: 'Vermelho Metálico', hex: '#ef4444', dark: '#991b1b' },
  { id: 'amber', name: 'Amarelo Solar', hex: '#f59e0b', dark: '#b45309' },
  { id: 'lime', name: 'Verde Ácido', hex: '#84cc16', dark: '#3f6212' },
  { id: 'emerald', name: 'Esmeralda Racing', hex: '#10b981', dark: '#065f46' },
  { id: 'cyan', name: 'Azul Golfo', hex: '#06b6d4', dark: '#155e75' },
  { id: 'royal', name: 'Azul Cobalto', hex: '#3b82f6', dark: '#1d4ed8' },
  { id: 'purple', name: 'Roxo Midnight', hex: '#8b5cf6', dark: '#5b21b6' },
  { id: 'stealth', name: 'Preto Carbono Fosco', hex: '#1e293b', dark: '#0f172a' },
  { id: 'titanium', name: 'Cinza Titânio', hex: '#64748b', dark: '#334155' },
  { id: 'pearl', name: 'Branco Pérola', hex: '#f1f5f9', dark: '#94a3b8' },
  { id: 'sand', name: 'Areia Desert / Gravel', hex: '#d6bfa3', dark: '#8c7355' },
  { id: 'copper', name: 'Laranja Cobre', hex: '#f97316', dark: '#9a3412' }
];

const ACCENT_COLORS = [
  { id: 'white', name: 'Branco Puro', hex: '#f8fafc' },
  { id: 'black', name: 'Preto Stealth', hex: '#0f172a' },
  { id: 'gold', name: 'Dourado Anodizado', hex: '#fbbf24' },
  { id: 'red', name: 'Vermelho Competição', hex: '#ef4444' },
  { id: 'cyan', name: 'Azul Neon', hex: '#38bdf8' },
  { id: 'tan', name: 'Couro / Caramelo', hex: '#c28e5c' }
];

// Definição dos 4 Pilares de Prioridade (PESO, PREÇO, CONFORTO E MANUTENÇÃO)
const PRIORITY_PILLARS = [
  {
    id: 'weight',
    name: 'PESO',
    icon: '⚖️',
    levels: [
      { value: 1, label: 'Robusto / Carga', badge: 'Foco em Robustez' },
      { value: 2, label: 'Equilibrado', badge: 'Peso Médio' },
      { value: 3, label: 'Ultraleve Pro', badge: 'Máxima Leveza' }
    ]
  },
  {
    id: 'price',
    name: 'PREÇO',
    icon: '💰',
    levels: [
      { value: 1, label: 'Econômico', badge: 'Menor Preço' },
      { value: 2, label: 'Custo-Benefício', badge: 'Intermediário' },
      { value: 3, label: 'High-End / Pro', badge: 'Sem Limite' }
    ]
  },
  {
    id: 'comfort',
    name: 'CONFORTO',
    icon: '🛋️',
    levels: [
      { value: 1, label: 'Racing / Rígido', badge: 'Performance Pura' },
      { value: 2, label: 'Esporte / All-Road', badge: 'Conforto Médio' },
      { value: 3, label: 'Máximo Conforto', badge: 'Ergonomia Total' }
    ]
  },
  {
    id: 'maintenance',
    name: 'MANUTENÇÃO',
    icon: '🔧',
    levels: [
      { value: 1, label: 'Técnica / Pro', badge: 'Componentes Pro' },
      { value: 2, label: 'Padrão Oficina', badge: 'Manutenção Normal' },
      { value: 3, label: 'Baixa Manutenção', badge: 'Simples & Durável' }
    ]
  }
];

// Catálogo Completo de Peças e Inventário — 8 Etapas da Montagem Progressiva
// Ordem: 1. Quadro -> 2. Garfo -> 3. Guidão -> 4. Rodas & Pneus -> 5. Selim & Canote -> 6. Grupo (Marchas/STI) -> 7. Freios -> 8. Pedais
const PART_CATEGORIES = [
  {
    id: 'quadro',
    name: 'Quadro',
    shortName: 'Quadro',
    icon: '🚲',
    stepHint: 'Comece pela alma da bicicleta: o quadro define a geometria real (Speed, Urbana, Gravel ou MTB), o peso base e o acabamento original de fábrica.',
    focus: { zoom: 1.32, panX: 0, panY: 12 },
    colorLabel: 'Pintura Principal do Quadro',
    secondaryColorLabel: 'Cor dos Decalques / Detalhes',
    options: [
      {
        id: 'aero_carbon',
        sku: 'VC-FRM-001',
        brand: 'VELOCUSTOM LAB',
        name: 'Carbon Pro Aero SL (Estrada)',
        desc: 'Tubos aerodinâmicos esculpidos em fibra de carbono Toray T1100 de alto módulo.',
        price: 3600,
        weightGrams: 890,
        stock: 6,
        geometryType: 'estrada',
        material: 'Fibra de Carbono UD T1100',
        dimensions: 'Eixo Passante 12x142mm • Movimento Central T47 • Canote Aero',
        compatibility: 'Estrada / Speed Aero',
        maintenanceNotes: 'Requer torquímetro para aperto de componentes e inspeção anual.',
        scores: { weight: 96, price: 38, comfort: 58, maintenance: 62 },
        stats: { speed: 16, weight: 16, comfort: -4, terrain: 0 },
        weightKg: 0.89
      },
      {
        id: 'endurance_alu',
        sku: 'VC-FRM-002',
        brand: 'CANNONDALE / ALX',
        name: 'SmartForm Alloy C1 (Urbana)',
        desc: 'Alumínio 6069 hidroformado com geometria ergonômica para a cidade, soldas polidas e altíssima durabilidade.',
        price: 1950,
        weightGrams: 1380,
        stock: 14,
        geometryType: 'trabalho',
        material: 'Alumínio 6069 Triple-Butted',
        dimensions: 'Eixo 12x142mm • BSA Rosca Inglesa 68mm • Furação p/ Bagageiro',
        compatibility: 'Urbano / Trabalho / Endurance',
        maintenanceNotes: 'Altíssima resistência a impactos urbanos e manutenção extremamente simples.',
        scores: { weight: 70, price: 94, comfort: 86, maintenance: 96 },
        stats: { speed: 5, weight: 6, comfort: 12, terrain: 8 },
        weightKg: 1.38
      },
      {
        id: 'gravel_adv',
        sku: 'VC-FRM-003',
        brand: 'SPECIALIZED / ADV',
        name: 'Terra Carbon All-Road (Gravel)',
        desc: 'Quadro com absorção vertical de vibrações, protetor de tubo inferior e clearance para pneus largos até 50c.',
        price: 3200,
        weightGrams: 1050,
        stock: 9,
        geometryType: 'gravel',
        material: 'Carbono FACT 10r c/ Elastômero',
        dimensions: 'Clearance até 700x50c • 6 Pontos Bikepacking • Gancheira UDH',
        compatibility: 'Gravel / Expedição / All-Road',
        maintenanceNotes: 'Gancheira universal UDH fácil de encontrar e rolamentos vedados contra lama.',
        scores: { weight: 86, price: 56, comfort: 90, maintenance: 80 },
        stats: { speed: 9, weight: 10, comfort: 12, terrain: 16 },
        weightKg: 1.05
      }
    ]
  },
  {
    id: 'garfo',
    name: 'Garfo',
    shortName: 'Garfo',
    icon: '🔱',
    stepHint: 'Encaixe o garfo dianteiro no quadro: escolha entre rigidez aerodinâmica, leveza urbana, suporte gravel ou suspensão a ar.',
    focus: { zoom: 1.65, panX: -120, panY: -10 },
    colorLabel: 'Cor / Acabamento do Garfo',
    options: [
      {
        id: 'fork_aero_carbon',
        sku: 'VC-FRK-101',
        brand: 'ENVE',
        name: 'Aero Road Carbon Tapered',
        desc: 'Lâminas afiladas em carbono monocoque para cortar o vento com precisão cirúrgica em curvas.',
        price: 1250,
        weightGrams: 370,
        stock: 10,
        forkStyle: 'aero',
        material: 'Carbono Monocoque HM',
        dimensions: 'Espiga Cônica 1-1/8" a 1-1/2" • Rake 45mm • Flat Mount',
        compatibility: 'Estrada / Speed Aero',
        maintenanceNotes: 'Zero peças móveis; inspecionar caixa de direção a cada 6 meses.',
        scores: { weight: 97, price: 46, comfort: 60, maintenance: 90 },
        stats: { speed: 12, weight: 14, comfort: 0, terrain: -2 },
        weightKg: 0.37
      },
      {
        id: 'fork_urban_alu',
        sku: 'VC-FRK-102',
        brand: 'CANNONDALE',
        name: 'City Alloy Blade Rígido',
        desc: 'Garfo reto em alumínio reforçado com ilhós para para-lama e ótima resposta no asfalto urbano.',
        price: 580,
        weightGrams: 690,
        stock: 18,
        forkStyle: 'straight',
        material: 'Alumínio 6061 Hidroformado',
        dimensions: 'Eixo 12x100mm • Furação p/ Para-lamas • Clearance 42c',
        compatibility: 'Urbano / Trabalho / Estrada',
        maintenanceNotes: 'Extremamente resistente a buracos e guias; praticamente indestrutível.',
        scores: { weight: 72, price: 96, comfort: 76, maintenance: 98 },
        stats: { speed: 4, weight: 5, comfort: 8, terrain: 6 },
        weightKg: 0.69
      },
      {
        id: 'fork_gravel_cargo',
        sku: 'VC-FRK-103',
        brand: 'SPECIALIZED / ADV',
        name: 'Terra Carbon Gravel 3-Bolt',
        desc: 'Garfo de carbono com amortecimento natural de vibrações e 3 pontos de fixação laterais para carga.',
        price: 1120,
        weightGrams: 460,
        stock: 11,
        forkStyle: 'gravel',
        material: 'Carbono FACT c/ Tubos Reforçados',
        dimensions: 'Clearance 700x50c • 3-Bolt Cargo Mounts • Eixo 12x100mm',
        compatibility: 'Gravel / All-Road / Expedição',
        maintenanceNotes: 'Sem manutenção de óleo ou vedadores; absorve cascalho com leveza.',
        scores: { weight: 88, price: 62, comfort: 86, maintenance: 92 },
        stats: { speed: 7, weight: 10, comfort: 11, terrain: 14 },
        weightKg: 0.46
      },
      {
        id: 'fork_susp_air',
        sku: 'VC-FRK-104',
        brand: 'ROCKSHOX',
        name: 'Rudy Ultimate XPLR Air 40mm',
        desc: 'Suspensão dianteira pneumática ultracompacta com trava no crown para engolir buracos, paralelepípedos e terra.',
        price: 2150,
        weightGrams: 1240,
        stock: 5,
        forkStyle: 'suspension',
        material: 'Coroa Alumínio Forjado + Bengalas 30mm Anodizadas',
        dimensions: 'Curso 40mm • Mola SoloAir • Trava Charger Race Day',
        compatibility: 'Gravel / Urbano Conforto / Terra',
        maintenanceNotes: 'Revisão de retentores e lubrificação das canelas a cada 100 horas de uso.',
        scores: { weight: 54, price: 34, comfort: 99, maintenance: 64 },
        stats: { speed: -2, weight: -4, comfort: 20, terrain: 20 },
        weightKg: 1.24
      }
    ]
  },
  {
    id: 'guidao',
    name: 'Guidão & Cockpit',
    shortName: 'Guidão',
    icon: '🕹️',
    stepHint: 'Defina sua postura de pilotagem: posição aerodinâmica (Drop), controle na terra (Flare), coluna ereta (Flat) ou urbano ágil (Bullhorn).',
    focus: { zoom: 1.82, panX: -125, panY: 92 },
    colorLabel: 'Cor da Fita de Guidão / Manopla',
    options: [
      {
        id: 'drop_aero',
        sku: 'VC-BAR-301',
        brand: 'ENVE',
        name: 'SES Aero Road Drop Carbon',
        desc: 'Guidão curvo de estrada com topo achatado aerodinâmico para sprints e velocidades altas.',
        price: 950,
        weightGrams: 245,
        stock: 8,
        material: 'Fibra de Carbono Unidirecional',
        dimensions: 'Largura 400mm • Drop 127mm • Reach 76mm',
        compatibility: 'Bike de Estrada / Speed',
        maintenanceNotes: 'Cabeamento interno integrado; recomendada troca de fita a cada 6 meses.',
        style: 'drop',
        scores: { weight: 95, price: 42, comfort: 55, maintenance: 65 },
        stats: { speed: 12, weight: 8, comfort: -3, terrain: 0 },
        weightKg: 0.25
      },
      {
        id: 'drop_flare',
        sku: 'VC-BAR-302',
        brand: 'RITCHEY',
        name: 'VentureMax Gravel Flare 24°',
        desc: 'Drop com abertura lateral ergonômica para estabilidade e múltiplas pegadas em longas distâncias.',
        price: 620,
        weightGrams: 310,
        stock: 14,
        material: 'Alumínio 6061 Double-Butted',
        dimensions: 'Largura 440mm • Flare 24° • Drop 102mm (Raso)',
        compatibility: 'Gravel / Estrada Conforto',
        maintenanceNotes: 'Construção em alumínio robusto e cabeamento externo de fácil acesso.',
        style: 'flare',
        scores: { weight: 80, price: 78, comfort: 85, maintenance: 88 },
        stats: { speed: 7, weight: 6, comfort: 7, terrain: 12 },
        weightKg: 0.31
      },
      {
        id: 'flat_urban',
        sku: 'VC-BAR-303',
        brand: 'ERGON',
        name: 'Urban Comfort Riser + Manoplas GP1',
        desc: 'Guidão elevado que mantém a coluna ereta com manoplas anatômicas de apoio palmar.',
        price: 420,
        weightGrams: 360,
        stock: 20,
        material: 'Alumínio 6061 Anodizado + Borracha Alemã',
        dimensions: 'Largura 660mm • Rise 35mm • Backsweep 15°',
        compatibility: 'Bike p/ Trabalho / Urbana',
        maintenanceNotes: 'Manoplas com trava em parafuso Allen que nunca desenrolam nem desgastam.',
        style: 'flat',
        scores: { weight: 70, price: 96, comfort: 98, maintenance: 98 },
        stats: { speed: -2, weight: 4, comfort: 16, terrain: 6 },
        weightKg: 0.36
      },
      {
        id: 'bullhorn',
        sku: 'VC-BAR-304',
        brand: 'PRO / DEDA',
        name: 'Crono Bullhorn Urban Pursuit',
        desc: 'Visual agressivo de pista perfeito para passar em corredores estreitos na cidade.',
        price: 540,
        weightGrams: 275,
        stock: 10,
        material: 'Alumínio 7050 Hidroformado',
        dimensions: 'Largura 400mm • Avanço Frontal 110mm',
        compatibility: 'Urbano Rápido / Estrada',
        maintenanceNotes: 'Simples, leve e muito resistente para uso diário ágil.',
        style: 'bullhorn',
        scores: { weight: 88, price: 82, comfort: 68, maintenance: 90 },
        stats: { speed: 9, weight: 7, comfort: 2, terrain: 0 },
        weightKg: 0.28
      }
    ]
  },
  {
    id: 'rodas',
    name: 'Rodas & Pneus',
    shortName: 'Rodas',
    icon: '🛞',
    stepHint: 'Tire a bike do cavalete! Escolha o conjunto de rodas e pneus ideais para o seu terreno (Asfalto, Cidade ou Terra).',
    focus: { zoom: 1.42, panX: -85, panY: -45 },
    colorLabel: 'Cor dos Detalhes do Aro & Cubo',
    options: [
      {
        id: 'alloy_low',
        sku: 'VC-WHL-101',
        brand: 'DT SWISS + PIRELLI',
        name: 'P1800 Alloy 28mm + P Zero Slick 28c',
        desc: 'Aros em alumínio anodizado de fácil centragem combinados com pneus slick rápidos para asfalto.',
        price: 1680,
        weightGrams: 2110,
        stock: 18,
        material: 'Alumínio Sleeve-Joint + Borracha SmartEVO 120 TPI',
        dimensions: 'Perfil 28mm • Pneu 700x28c • Centerlock',
        compatibility: 'Estrada / Asfalto / Urbano',
        maintenanceNotes: 'Raios J-Bend fáceis de substituir em qualquer oficina.',
        rimDepth: 14,
        spokes: 'classic',
        tread: 'slick',
        thickness: 13,
        scores: { weight: 76, price: 92, comfort: 74, maintenance: 94 },
        stats: { speed: 12, weight: 10, comfort: 5, terrain: 0 },
        weightKg: 2.11
      },
      {
        id: 'carbon_aero55',
        sku: 'VC-WHL-102',
        brand: 'ZIPP + VITTORIA',
        name: '404 Firecrest 55mm + Corsa Tanwall 32c',
        desc: 'Perfil alto aerodinâmico em carbono com pneus de faixa bege clássica em algodão e grafeno.',
        price: 3180,
        weightGrams: 1950,
        stock: 7,
        material: 'Fibra de Carbono Hookless + Algodão 320 TPI',
        dimensions: 'Perfil 55mm • Pneu 700x32c Tubeless Ready',
        compatibility: 'Estrada Aero / All-Road',
        maintenanceNotes: 'Exige selante tubeless e verificação periódica de tensão dos raios.',
        rimDepth: 28,
        spokes: 'aero',
        tread: 'semi',
        thickness: 15,
        forceSidewall: '#d4a373',
        scores: { weight: 92, price: 46, comfort: 78, maintenance: 68 },
        stats: { speed: 16, weight: 14, comfort: 6, terrain: 4 },
        weightKg: 1.95
      },
      {
        id: 'trispoke_carbon',
        sku: 'VC-WHL-103',
        brand: 'HED / ENVE + PIRELLI',
        name: 'Tri-Spoke Carbon 60mm + Race Slick',
        desc: 'Roda monobloco de 3 pás em carbono para visual futurista agressivo e rigidez extrema em sprints.',
        price: 3750,
        weightGrams: 1950,
        stock: 4,
        material: 'Carbono Monocoque 3K + Rolamentos Cerâmicos',
        dimensions: 'Perfil 60mm • 3 Pás Estruturais • Pneu 700x28c',
        compatibility: 'Estrada / Urbano Performance',
        maintenanceNotes: 'Não possui raios para empenar; manter rolamentos cerâmicos limpos.',
        rimDepth: 24,
        spokes: 'trispoke',
        tread: 'slick',
        thickness: 13,
        scores: { weight: 90, price: 28, comfort: 48, maintenance: 76 },
        stats: { speed: 19, weight: 12, comfort: -5, terrain: -6 },
        weightKg: 1.95
      },
      {
        id: 'gravel_heavy',
        sku: 'VC-WHL-104',
        brand: 'MAVIC + CONTINENTAL',
        name: 'Allroad S 35mm + Terra Trail Cravudo 45c',
        desc: 'Aros largos reforçados com pneus cravudos de grande volume para encarar cascalho, lama e buracos.',
        price: 2290,
        weightGrams: 2680,
        stock: 11,
        material: 'Maxtal Alloy UST + Composto BlackChili ProTection',
        dimensions: 'Perfil 35mm • Pneu 700x45c • Pressão 35–55 PSI',
        compatibility: 'Gravel / Terra / Urbano Pesado',
        maintenanceNotes: 'Aro selado sem fita tubeless; pneus absorvem impactos e reduzem furos.',
        rimDepth: 19,
        spokes: 'dense',
        tread: 'knobby',
        thickness: 19,
        forceSidewall: '#d4a373',
        scores: { weight: 62, price: 72, comfort: 96, maintenance: 90 },
        stats: { speed: 4, weight: 2, comfort: 16, terrain: 20 },
        weightKg: 2.68
      },
      {
        id: 'urban_reflex_set',
        sku: 'VC-WHL-105',
        brand: 'DT SWISS + SCHWALBE',
        name: 'City Alloy + Marathon Plus Antifuro 38c',
        desc: 'Conjunto urbano com camada SmartGuard de 5mm impenetrável a vidros e faixa lateral refletiva 3M.',
        price: 1580,
        weightGrams: 2830,
        stock: 22,
        material: 'Alumínio Reforçado + SmartGuard 5mm Antifuro',
        dimensions: 'Perfil 28mm • Pneu 700x38c c/ Faixa Refletiva',
        compatibility: 'Urbano / Trabalho / Cicloturismo',
        maintenanceNotes: 'Campeão urbano: roda até 10.000 km praticamente à prova de furos.',
        rimDepth: 15,
        spokes: 'classic',
        tread: 'urban',
        thickness: 16,
        scores: { weight: 52, price: 96, comfort: 90, maintenance: 99 },
        stats: { speed: 4, weight: 0, comfort: 14, terrain: 10 },
        weightKg: 2.83
      }
    ]
  },
  {
    id: 'selim',
    name: 'Selim & Canote',
    shortName: 'Selim',
    icon: '💺',
    stepHint: 'Escolha o ponto de contato principal: performance ultraleve em carbono, conforto em gel ou couro clássico artesanal.',
    focus: { zoom: 1.85, panX: 95, panY: 100 },
    colorLabel: 'Cor do Revestimento do Selim',
    options: [
      {
        id: 'saddle_carbon',
        sku: 'VC-SDL-401',
        brand: 'FIZIK',
        name: 'Vento Argo R1 Carbon',
        desc: 'Selim curto ultraleve com canote e trilhos em carbono trançado para máxima transferência de potência.',
        price: 780,
        weightGrams: 340,
        stock: 9,
        material: 'Base Nylon-Carbono + Canote Carbono UD',
        dimensions: '265mm x 140mm • Trilhos Carbono 7x9mm',
        compatibility: 'Estrada / Gravel Competição',
        maintenanceNotes: 'Impermeável e fácil de limpar; exige castanha p/ trilhos ovais.',
        shape: 'racing',
        scores: { weight: 98, price: 52, comfort: 60, maintenance: 82 },
        stats: { speed: 8, weight: 12, comfort: 0, terrain: 0 },
        weightKg: 0.34
      },
      {
        id: 'saddle_gel',
        sku: 'VC-SDL-402',
        brand: 'SELLE ITALIA',
        name: 'Novus Boost Evo Gel Superflow',
        desc: 'Canal central amplo de alívio perineal e camada de Silicon Gel que absorve impactos.',
        price: 490,
        weightGrams: 465,
        stock: 19,
        material: 'Fibra-Tek Sintético Impermeável + Silicon Gel',
        dimensions: '248mm x 145mm • Trilhos Manganês 7mm',
        compatibility: 'Universal (Estrada, Trabalho e Gravel)',
        maintenanceNotes: 'Zero manutenção: material sintético resistente a sol e chuva.',
        shape: 'comfort',
        scores: { weight: 78, price: 90, comfort: 95, maintenance: 96 },
        stats: { speed: 2, weight: 4, comfort: 16, terrain: 6 },
        weightKg: 0.47
      },
      {
        id: 'saddle_brooks',
        sku: 'VC-SDL-403',
        brand: 'BROOKS ENGLAND',
        name: 'B17 Carved Couro Clássico',
        desc: 'Couro legítimo vegetal artesanal com rebites em cobre que se molda à sua anatomia com o uso.',
        price: 890,
        weightGrams: 710,
        stock: 6,
        material: 'Couro Vegetal 5mm + Estrutura em Aço',
        dimensions: '275mm x 175mm • Feito à mão na Inglaterra',
        compatibility: 'Urbano / Gravel / Cicloturismo',
        maintenanceNotes: 'Dura décadas; hidratar periodicamente com cera Proofide.',
        shape: 'classic',
        scores: { weight: 50, price: 46, comfort: 98, maintenance: 65 },
        stats: { speed: 0, weight: -2, comfort: 18, terrain: 8 },
        weightKg: 0.71
      }
    ]
  },
  {
    id: 'transmissao',
    name: 'Grupo (Marchas, Corrente & STI)',
    shortName: 'Grupo',
    icon: '⚙️',
    stepHint: 'Instale o conjunto completo de relação: pedivela, coroa, corrente, cassete, câmbio e alavancas/STI no guidão.',
    focus: { zoom: 1.75, panX: 35, panY: -65 },
    colorLabel: 'Cor dos Detalhes do Pedivela & Câmbio',
    options: [
      {
        id: 'shimano_road',
        sku: 'VC-DRV-501',
        brand: 'SHIMANO',
        name: 'Ultegra Di2 R8100 2x12v (Pedivela + Corrente + STI)',
        desc: 'Grupo completo eletrônico sem fio: trocadores STI ergonômicos, coroa dupla 52/36t, corrente Hyperglide+ e cassete 11-30t.',
        price: 2650,
        weightGrams: 1880,
        stock: 5,
        material: 'Alumínio Forjado Hollowtech II + Carbono',
        dimensions: '2x12 Velocidades • Coroa 52/36t • STI Di2 Wireless',
        compatibility: 'Bike de Estrada / Speed',
        maintenanceNotes: 'Trocas eletrônicas não desregulam cabos; recarga a cada 1.000 km.',
        gearing: '2x_road',
        scores: { weight: 90, price: 42, comfort: 75, maintenance: 74 },
        stats: { speed: 15, weight: 10, comfort: 4, terrain: 2 },
        weightKg: 1.88
      },
      {
        id: 'sram_gravel',
        sku: 'VC-DRV-502',
        brand: 'SRAM',
        name: 'Force XPLR AXS 1x12v (Pedivela + Corrente + STI)',
        desc: 'Grupo completo SRAM 1x12v sem fio: pedivela de carbono 40t, corrente Flattop, alavancas DoubleTap STI e cassete 10-44t.',
        price: 2850,
        weightGrams: 1760,
        stock: 7,
        material: 'Braços de Pedivela em Carbono + Corrente Flattop',
        dimensions: '1x12 Velocidades • Coroa 40t • Cassete 10-44t AXS',
        compatibility: 'Gravel / Estrada 1x',
        maintenanceNotes: 'Sem câmbio dianteiro (menos barro) e bateria removível intercambiável.',
        gearing: '1x_mullet',
        scores: { weight: 94, price: 38, comfort: 82, maintenance: 82 },
        stats: { speed: 10, weight: 12, comfort: 6, terrain: 16 },
        weightKg: 1.76
      },
      {
        id: 'shimano_urban',
        sku: 'VC-DRV-503',
        brand: 'SHIMANO',
        name: 'CUES LinkGlide 1x11v (Pedivela + Corrente + Passador)',
        desc: 'Kit de marcha de altíssima durabilidade com coroa 42t c/ protetor de corrente, passador Rapidfire e cassete 11-45t.',
        price: 1180,
        weightGrams: 2240,
        stock: 16,
        material: 'Aço Tratado LinkGlide + Alumínio',
        dimensions: '1x11 Velocidades • Coroa 42t c/ Chainguard • 11-45t',
        compatibility: 'Bike p/ Trabalho / Gravel / Urbano',
        maintenanceNotes: 'Dentes 3x mais espessos que duram muito mais e protegem a calça de graxa.',
        gearing: '1x_urban',
        scores: { weight: 65, price: 96, comfort: 90, maintenance: 99 },
        stats: { speed: 4, weight: 4, comfort: 12, terrain: 8 },
        weightKg: 2.24
      }
    ]
  },
  {
    id: 'freios',
    name: 'Freios',
    shortName: 'Freios',
    icon: '🛑',
    stepHint: 'Escolha seu sistema de frenagem: poder de parada absoluto com disco hidráulico, simplicidade mecânica ou leveza em ferradura aero.',
    focus: { zoom: 1.65, panX: 110, panY: -50 },
    colorLabel: 'Cor das Pinças / Calipers de Freio',
    options: [
      {
        id: 'disc_hydro_pro',
        sku: 'VC-BRK-601',
        brand: 'SHIMANO / SRAM',
        name: 'Disco Hidráulico Ice-Tech 160mm',
        desc: 'Pinças hidráulicas de pistão duplo com rotores ventilados de 160mm: frenagem com 1 dedo sob chuva ou descidas longas.',
        price: 980,
        weightGrams: 540,
        stock: 12,
        brakeStyle: 'disc_hydro',
        material: 'Alumínio Forjado + Rotores Aço/Alu Ice-Tech',
        dimensions: 'Rotores 160mm Centerlock • Óleo Mineral • Flat Mount',
        compatibility: 'Universal (Estrada, Gravel e Urbano)',
        maintenanceNotes: 'Sangria recomendada uma vez por ano; pastilhas autoajustáveis.',
        scores: { weight: 82, price: 54, comfort: 94, maintenance: 76 },
        stats: { speed: 6, weight: 4, comfort: 10, terrain: 14 },
        weightKg: 0.54
      },
      {
        id: 'disc_mech_tour',
        sku: 'VC-BRK-602',
        brand: 'TRP',
        name: 'Spyre-C Disco Mecânico Duplo Pistão',
        desc: 'Acionamento a cabo com atuação simétrica dos dois pistões — confiável em viagens e facílimo de regular em casa.',
        price: 540,
        weightGrams: 610,
        stock: 16,
        brakeStyle: 'disc_mech',
        material: 'Corpo em Alumínio CNC + Rotores Inox 160mm',
        dimensions: 'Rotores 160mm • Cabo de Aço Inox • Ajuste por Chave Allen',
        compatibility: 'Urbano / Gravel / Cicloturismo',
        maintenanceNotes: 'Sem fluido hidráulico; troca de cabo e pastilha feita em minutos.',
        scores: { weight: 72, price: 90, comfort: 82, maintenance: 96 },
        stats: { speed: 3, weight: 2, comfort: 6, terrain: 10 },
        weightKg: 0.61
      },
      {
        id: 'rim_caliper_aero',
        sku: 'VC-BRK-603',
        brand: 'SHIMANO',
        name: 'Direct-Mount Aero Ferradura (Rim Brake)',
        desc: 'Pinças de duplo pivô ultraleves fixadas direto no garfo e no quadro para máximo minimalismo e menor peso.',
        price: 460,
        weightGrams: 320,
        stock: 14,
        brakeStyle: 'caliper',
        material: 'Liga de Alumínio Leve + Sapatas Compostas',
        dimensions: 'Fixação Direct-Mount • Acionamento Mecânico',
        compatibility: 'Estrada Clássica / Urbano Leve',
        maintenanceNotes: 'Sistema mais leve e simples de manter do ciclismo.',
        scores: { weight: 98, price: 96, comfort: 66, maintenance: 95 },
        stats: { speed: 9, weight: 12, comfort: 0, terrain: -6 },
        weightKg: 0.32
      }
    ]
  },
  {
    id: 'pedais',
    name: 'Pedais',
    shortName: 'Pedais',
    icon: '👟',
    stepHint: 'Última peça! Encaixe os pedais no pedivela para finalizar sua bicicleta personalizada e ir para a rua.',
    focus: { zoom: 2.0, panX: -25, panY: -85 },
    colorLabel: 'Cor do Corpo do Pedal',
    options: [
      {
        id: 'pedal_road_clipless',
        sku: 'VC-PDL-701',
        brand: 'SHIMANO',
        name: 'Ultegra PD-R8000 Carbon SPD-SL (Clip Estrada)',
        desc: 'Plataforma larga em compósito de carbono para máxima transferência de potência com sapatilha de estrada.',
        price: 680,
        weightGrams: 248,
        stock: 11,
        pedalStyle: 'road_clip',
        material: 'Corpo em Carbono + Eixo Aço Cromo-Molibdênio',
        dimensions: 'Padrão SPD-SL 3 Furos • Tensão de Mola Ajustável',
        compatibility: 'Estrada / Speed Performance',
        maintenanceNotes: 'Rolamentos selados de baixíssimo atrito; trocar tacos conforme desgaste.',
        scores: { weight: 97, price: 58, comfort: 70, maintenance: 88 },
        stats: { speed: 10, weight: 12, comfort: 2, terrain: -2 },
        weightKg: 0.25
      },
      {
        id: 'pedal_gravel_spd',
        sku: 'VC-PDL-702',
        brand: 'CRANKBROTHERS',
        name: 'Candy 3 SPD (Clip Gravel / MTB)',
        desc: 'Encaixe de 4 lados que não acumula lama, permitindo caminhar normalmente com sapatilha MTB/Gravel.',
        price: 560,
        weightGrams: 340,
        stock: 15,
        pedalStyle: 'spd_clip',
        material: 'Alumínio 6061-T6 Usinado + Molas Aço Inox',
        dimensions: 'Padrão SPD 2 Furos • Encaixe Dupla Face • Rolamentos Enduro',
        compatibility: 'Gravel / Terra / Urbano Esportivo',
        maintenanceNotes: 'Kit de reconstrução de rolamentos simples e durável contra água e barro.',
        scores: { weight: 84, price: 74, comfort: 88, maintenance: 90 },
        stats: { speed: 7, weight: 8, comfort: 8, terrain: 14 },
        weightKg: 0.34
      },
      {
        id: 'pedal_flat_cnc',
        sku: 'VC-PDL-703',
        brand: 'RACEFACE',
        name: 'Atlas Plataforma CNC (Tênis Comum)',
        desc: 'Pedal plataforma ultrafino com pinos de aderência para pedalar de tênis comum com total segurança na cidade.',
        price: 320,
        weightGrams: 355,
        stock: 24,
        pedalStyle: 'flat_platform',
        material: 'Alumínio 6061 CNC + 10 Pinos Inox por Face',
        dimensions: '101mm x 114mm • Perfil Baixo 12mm • Eixo Selado',
        compatibility: 'Urbano / Trabalho / Gravel Casual',
        maintenanceNotes: 'Prático para qualquer calçado e manutenção praticamente zero.',
        scores: { weight: 76, price: 96, comfort: 96, maintenance: 98 },
        stats: { speed: 2, weight: 4, comfort: 14, terrain: 8 },
        weightKg: 0.36
      }
    ]
  }
];

// ============================================================================
// HIDRATAÇÃO DO CATÁLOGO GOLD DO PIPELINE ETL (QUADROS, GARFOS & SPRITES HD DE TODAS AS PEÇAS)
// ============================================================================
const SPRITE_ENTITY_TO_CAT = {
  frames: 'quadro',
  forks: 'garfo',
  handlebars: 'guidao',
  wheels: 'rodas',
  saddles: 'selim',
  drivetrains: 'transmissao',
  brakes: 'freios',
  pedals: 'pedais'
};

function applyComponentSpritesToCatalog(componentSprites) {
  if (!componentSprites || typeof componentSprites !== 'object') return;
  Object.entries(componentSprites).forEach(([entityType, spriteMap]) => {
    const catId = SPRITE_ENTITY_TO_CAT[entityType];
    if (!catId || !spriteMap) return;
    const cat = PART_CATEGORIES.find((c) => c.id === catId);
    if (!cat) return;
    cat.options.forEach((opt) => {
      if (spriteMap[opt.id]) {
        opt.sprite = JSON.parse(JSON.stringify(spriteMap[opt.id]));
      }
    });
  });
}

(function hydrateFromEtlGold() {
  const gold = window.VELOCUSTOM_ETL_GOLD;
  if (!gold) return;
  const frameCat = PART_CATEGORIES.find((c) => c.id === 'quadro');
  const forkCat = PART_CATEGORIES.find((c) => c.id === 'garfo');
  if (frameCat && Array.isArray(gold.frames) && gold.frames.length > 0) {
    frameCat.options = JSON.parse(JSON.stringify(gold.frames));
  }
  if (forkCat && Array.isArray(gold.forks) && gold.forks.length > 0) {
    forkCat.options = JSON.parse(JSON.stringify(gold.forks));
  }
  if (gold.componentSprites) {
    applyComponentSpritesToCatalog(gold.componentSprites);
  }
})();

// ============================================================================
// 4 MODELOS PRÉ-MONTADOS OPCIONAIS PARA CADA ESTILO (USANDO MODELOS REAIS DO ETL)
// ============================================================================
const BIKE_TYPE_PRESETS = {
  estrada: {
    id: 'estrada',
    title: 'BIKE DE ESTRADA',
    subtitle: 'Road Aero Performance',
    baseWeight: 0.4,
    baseStats: { speed: 60, weight: 58, comfort: 44, terrain: 30 },
    geometry: 'estrada',
    models: [
      {
        id: 'meio_termo',
        shortLabel: 'Meio Termo',
        name: 'SPECIALIZED TARMAC SL8 (MEIO TERMO)',
        desc: 'Geometria real do S-Works Tarmac SL8 com garfo ENVE Aero, rodas carbono 55mm e Shimano Ultegra Di2.',
        priorities: { weight: 2, price: 2, comfort: 2, maintenance: 2 },
        build: {
          quadro: { option: 'tarmac_sl8', color: '#ef4444', secondaryColor: '#f8fafc' },
          garfo: { option: 'enve_aero_road', color: '#ef4444' },
          guidao: { option: 'drop_aero', color: '#0f172a' },
          rodas: { option: 'carbon_aero55', color: '#f59e0b' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_road', color: '#ef4444' },
          freios: { option: 'disc_hydro_pro', color: '#ef4444' },
          pedais: { option: 'pedal_road_clipless', color: '#1e293b' }
        }
      },
      {
        id: 'mais_leve',
        shortLabel: 'Mais Leve',
        name: 'CERVÉLO S5 HYPER AERO (MAIS LEVE)',
        desc: 'Geometria aero radical do Cervélo S5 com garfo Bayonet integrado, rodas Tri-Spoke e grupo SRAM Force AXS.',
        priorities: { weight: 3, price: 3, comfort: 1, maintenance: 1 },
        build: {
          quadro: { option: 'cervelo_s5', color: '#1e293b', secondaryColor: '#fbbf24' },
          garfo: { option: 'cervelo_bayonet_aero', color: '#1e293b' },
          guidao: { option: 'drop_aero', color: '#0f172a' },
          rodas: { option: 'trispoke_carbon', color: '#fbbf24' },
          selim: { option: 'saddle_carbon', color: '#0f172a' },
          transmissao: { option: 'sram_gravel', color: '#fbbf24' },
          freios: { option: 'rim_caliper_aero', color: '#fbbf24' },
          pedais: { option: 'pedal_road_clipless', color: '#fbbf24' }
        }
      },
      {
        id: 'mais_barato',
        shortLabel: 'Mais Barato',
        name: 'CALOI STRADA RACING (MAIS BARATO)',
        desc: 'Clássico nacional em alumínio 6061 com excelente custo-benefício e manutenção super econômica.',
        priorities: { weight: 1, price: 1, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'caloi_strada_racing', color: '#f59e0b', secondaryColor: '#0f172a' },
          garfo: { option: 'cannondale_city_alloy', color: '#f59e0b' },
          guidao: { option: 'bullhorn', color: '#0f172a' },
          rodas: { option: 'alloy_low', color: '#38bdf8' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_urban', color: '#38bdf8' },
          freios: { option: 'rim_caliper_aero', color: '#38bdf8' },
          pedais: { option: 'pedal_flat_cnc', color: '#1e293b' }
        }
      },
      {
        id: 'mais_confortavel',
        shortLabel: 'Confortável',
        name: 'PINARELLO DOGMA F + ONDA (CONFORTO)',
        desc: 'Clássico italiano com garfo ondulado ONDA, pneus 32c macios, guidão flare e selim em gel.',
        priorities: { weight: 2, price: 2, comfort: 3, maintenance: 2 },
        build: {
          quadro: { option: 'pinarello_dogma_f', color: '#06b6d4', secondaryColor: '#f8fafc' },
          garfo: { option: 'pinarello_onda_fork', color: '#06b6d4' },
          guidao: { option: 'drop_flare', color: '#c28e5c' },
          rodas: { option: 'carbon_aero55', color: '#ef4444' },
          selim: { option: 'saddle_gel', color: '#c28e5c' },
          transmissao: { option: 'shimano_road', color: '#ef4444' },
          freios: { option: 'disc_hydro_pro', color: '#ef4444' },
          pedais: { option: 'pedal_gravel_spd', color: '#ef4444' }
        }
      }
    ]
  },
  trabalho: {
    id: 'trabalho',
    title: 'BIKE P/ IR PRO TRABALHO',
    subtitle: 'Urban Commuter & Mobilidade',
    baseWeight: 0.55,
    baseStats: { speed: 44, weight: 46, comfort: 68, terrain: 50 },
    geometry: 'trabalho',
    models: [
      {
        id: 'meio_termo',
        shortLabel: 'Meio Termo',
        name: 'CANNONDALE BAD BOY URBAN (MEIO TERMO)',
        desc: 'Geometria urbana ágil com pneus antifuro refletivos, guidão reto ergonômico e baixa manutenção.',
        priorities: { weight: 2, price: 2, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'cannondale_badboy_urban', color: '#1e293b', secondaryColor: '#38bdf8' },
          garfo: { option: 'cannondale_city_alloy', color: '#1e293b' },
          guidao: { option: 'flat_urban', color: '#c28e5c' },
          rodas: { option: 'urban_reflex_set', color: '#38bdf8' },
          selim: { option: 'saddle_gel', color: '#c28e5c' },
          transmissao: { option: 'shimano_urban', color: '#fbbf24' },
          freios: { option: 'disc_mech_tour', color: '#38bdf8' },
          pedais: { option: 'pedal_flat_cnc', color: '#1e293b' }
        }
      },
      {
        id: 'mais_leve',
        shortLabel: 'Mais Leve',
        name: 'SUPERSIX URBAN EXPRESS (MAIS LEVE)',
        desc: 'Fácil de subir escadas de apartamento: Cannondale SuperSix carbono + garfo Delta Aero.',
        priorities: { weight: 3, price: 3, comfort: 1, maintenance: 2 },
        build: {
          quadro: { option: 'cannondale_supersix', color: '#64748b', secondaryColor: '#38bdf8' },
          garfo: { option: 'cannondale_delta_carbon', color: '#64748b' },
          guidao: { option: 'bullhorn', color: '#0f172a' },
          rodas: { option: 'carbon_aero55', color: '#38bdf8' },
          selim: { option: 'saddle_carbon', color: '#0f172a' },
          transmissao: { option: 'sram_gravel', color: '#38bdf8' },
          freios: { option: 'disc_hydro_pro', color: '#38bdf8' },
          pedais: { option: 'pedal_flat_cnc', color: '#38bdf8' }
        }
      },
      {
        id: 'mais_barato',
        shortLabel: 'Mais Barato',
        name: 'OGGI VELLOCE CITY SMART (MAIS BARATO)',
        desc: 'O menor investimento nacional para ir trabalhar todos os dias sem gastar com combustível.',
        priorities: { weight: 1, price: 1, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'oggi_velloce_urban', color: '#06b6d4', secondaryColor: '#f8fafc' },
          garfo: { option: 'cannondale_city_alloy', color: '#06b6d4' },
          guidao: { option: 'flat_urban', color: '#0f172a' },
          rodas: { option: 'urban_reflex_set', color: '#10b981' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_urban', color: '#10b981' },
          freios: { option: 'disc_mech_tour', color: '#10b981' },
          pedais: { option: 'pedal_flat_cnc', color: '#0f172a' }
        }
      },
      {
        id: 'mais_confortavel',
        shortLabel: 'Confortável',
        name: 'DIVERGE + ROCKSHOX RUDY (CONFORTÁVEL)',
        desc: 'Suspensão pneumática RockShox Rudy 40mm, selim clássico Brooks em couro e pneus largos 45c.',
        priorities: { weight: 1, price: 2, comfort: 3, maintenance: 3 },
        build: {
          quadro: { option: 'specialized_diverge', color: '#d6bfa3', secondaryColor: '#0f172a' },
          garfo: { option: 'rockshox_rudy_xplr', color: '#1e293b' },
          guidao: { option: 'flat_urban', color: '#c28e5c' },
          rodas: { option: 'gravel_heavy', color: '#fbbf24' },
          selim: { option: 'saddle_brooks', color: '#c28e5c' },
          transmissao: { option: 'shimano_urban', color: '#fbbf24' },
          freios: { option: 'disc_hydro_pro', color: '#fbbf24' },
          pedais: { option: 'pedal_flat_cnc', color: '#d6bfa3' }
        }
      }
    ]
  },
  gravel: {
    id: 'gravel',
    title: 'GRAVEL & MTB',
    subtitle: 'All-Road, Terra & Aventura',
    baseWeight: 0.45,
    baseStats: { speed: 52, weight: 54, comfort: 58, terrain: 66 },
    geometry: 'gravel',
    models: [
      {
        id: 'meio_termo',
        shortLabel: 'Meio Termo',
        name: 'CANYON GRAIL CF SLX (MEIO TERMO)',
        desc: 'Geometria Gravel Race real com garfo ENVE 3-Bolt, grupo SRAM 1x12 e pneus 45c.',
        priorities: { weight: 2, price: 2, comfort: 2, maintenance: 2 },
        build: {
          quadro: { option: 'canyon_grail_cf', color: '#d6bfa3', secondaryColor: '#0f172a' },
          garfo: { option: 'enve_adventure_gravel', color: '#1e293b' },
          guidao: { option: 'drop_flare', color: '#c28e5c' },
          rodas: { option: 'gravel_heavy', color: '#fbbf24' },
          selim: { option: 'saddle_gel', color: '#c28e5c' },
          transmissao: { option: 'sram_gravel', color: '#fbbf24' },
          freios: { option: 'disc_hydro_pro', color: '#fbbf24' },
          pedais: { option: 'pedal_gravel_spd', color: '#fbbf24' }
        }
      },
      {
        id: 'mais_leve',
        shortLabel: 'Mais Leve',
        name: 'TREK MADONE GEN 8 ISOFLOW (ALL-ROAD)',
        desc: 'Recorte vazado IsoFlow, garfo ENVE Aero, rodas 55mm e grupo SRAM Force AXS 1x12.',
        priorities: { weight: 3, price: 3, comfort: 1, maintenance: 2 },
        build: {
          quadro: { option: 'trek_madone_gen8', color: '#f1f5f9', secondaryColor: '#ef4444' },
          garfo: { option: 'enve_aero_road', color: '#f1f5f9' },
          guidao: { option: 'drop_aero', color: '#0f172a' },
          rodas: { option: 'carbon_aero55', color: '#ef4444' },
          selim: { option: 'saddle_carbon', color: '#0f172a' },
          transmissao: { option: 'sram_gravel', color: '#ef4444' },
          freios: { option: 'disc_hydro_pro', color: '#ef4444' },
          pedais: { option: 'pedal_gravel_spd', color: '#ef4444' }
        }
      },
      {
        id: 'mais_barato',
        shortLabel: 'Mais Barato',
        name: 'SENSE VERSA EVO BRASIL (MAIS BARATO)',
        desc: 'A gravel nacional campeã de vendas com garfo Ritchey Carbono e mecânica super confiável.',
        priorities: { weight: 1, price: 1, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'sense_versa_evo', color: '#8b5cf6', secondaryColor: '#fbbf24' },
          garfo: { option: 'ritchey_wcs_gravel', color: '#1e293b' },
          guidao: { option: 'drop_flare', color: '#0f172a' },
          rodas: { option: 'gravel_heavy', color: '#f59e0b' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_urban', color: '#f59e0b' },
          freios: { option: 'disc_mech_tour', color: '#f59e0b' },
          pedais: { option: 'pedal_flat_cnc', color: '#1e293b' }
        }
      },
      {
        id: 'mais_confortavel',
        shortLabel: 'MTB / Fox 100mm',
        name: 'CHISEL HARDTAIL + FOX 32 KASHIMA',
        desc: 'Geometria MTB real 68° com a icônica suspensão Fox 32 Step-Cast Kashima 100mm dourada!',
        priorities: { weight: 1, price: 2, comfort: 3, maintenance: 2 },
        build: {
          quadro: { option: 'specialized_chisel_mtb', color: '#ef4444', secondaryColor: '#fbbf24' },
          garfo: { option: 'fox_32_kashima', color: '#f97316' },
          guidao: { option: 'flat_urban', color: '#0f172a' },
          rodas: { option: 'gravel_heavy', color: '#fbbf24' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'sram_gravel', color: '#fbbf24' },
          freios: { option: 'disc_hydro_pro', color: '#fbbf24' },
          pedais: { option: 'pedal_gravel_spd', color: '#fbbf24' }
        }
      }
    ]
  }
};

// Snapshot imutável do catálogo base para seed por Oficina (Multi-Tenant)
const BASE_CATALOG_SNAPSHOT = JSON.parse(JSON.stringify(PART_CATEGORIES));

function createInstalledPartsMap(allInstalled = false) {
  const map = {};
  PART_CATEGORIES.forEach((cat, idx) => {
    map[cat.id] = allInstalled ? true : idx === 0;
  });
  return map;
}

function normalizeBuildConfig(rawBuild = {}, bikeType = 'estrada') {
  const fallbackPreset = (BIKE_TYPE_PRESETS[bikeType] || BIKE_TYPE_PRESETS.estrada).models[0].build;
  const normalized = {};
  PART_CATEGORIES.forEach((cat) => {
    const incoming = rawBuild && rawBuild[cat.id];
    const fb = fallbackPreset[cat.id];
    const validOpt = incoming && incoming.option && cat.options.some((o) => o.id === incoming.option);
    if (validOpt) {
      normalized[cat.id] = {
        option: incoming.option,
        color: incoming.color || fb.color,
        ...(cat.secondaryColorLabel
          ? { secondaryColor: incoming.secondaryColor || fb.secondaryColor || '#f8fafc' }
          : {})
      };
    } else {
      normalized[cat.id] = JSON.parse(JSON.stringify(fb));
    }
  });
  return normalized;
}

// ============================================================================
// ESTADO GLOBAL DA APLICAÇÃO
// ============================================================================
const state = {
  // Multi-Tenant SaaS & Cloud Status (LocalStack + AWS Lambda + DynamoDB + S3 + SQS)
  currentTenantId: 'oficina-matriz-sp',
  tenants: [
    { tenantId: 'oficina-matriz-sp', name: 'VeloCustom Flagship SP', city: 'São Paulo, SP', plan: 'ENTERPRISE' },
    { tenantId: 'gravel-lab-cwb', name: 'Gravel Lab & Adventure', city: 'Curitiba, PR', plan: 'PRO' },
    { tenantId: 'urban-hub-rj', name: 'Carioca Commuter Bike Shop', city: 'Rio de Janeiro, RJ', plan: 'STARTER' }
  ],
  cloudOnline: false,
  s3Receipts: [],
  userRole: 'admin', // 'cliente' | 'operador' | 'admin'
  bikeType: 'estrada',
  presetModelIndex: 0,
  workshopMode: 'wizard',
  wizardStep: 0,
  installedParts: createInstalledPartsMap(false),
  lastInstalledPart: 'quadro',
  showGeometryOverlay: true,
  workshopFrameFilter: 'all',
  workshopForkFilter: 'all',
  priorities: {
    weight: 2,
    price: 2,
    comfort: 2,
    maintenance: 2
  },
  selectedCategory: 'quadro',
  hoveredPart: null,
  rotationDeg: 0,
  zoom: 1,
  panX: 0,
  panY: 0,
  autoFocusPart: true,
  soundEnabled: true,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  build: JSON.parse(JSON.stringify(BIKE_TYPE_PRESETS.estrada.models[0].build)),
  // Garagem de Bikes Salvas
  garage: [],
  selectedGarageBikeId: null,
  garageSpecFlipped: false,
  // Estado do Admin / Inventário & Pedidos (Chamados)
  adminActiveTab: 'inventory',
  adminCategoryFilter: 'all',
  adminSearchQuery: '',
  adminSelectedSku: 'VC-FRM-SL8',
  orders: [],
  adminOrderStatusFilter: 'all',
  adminOrderSearchQuery: '',
  selectedOrderId: null,
  // Estado da Página Data Lake & ETL Medallion no Admin
  etlView: 'bronze', // 'bronze' | 'silver' | 'gold' | 'sprites' | 'dropzone' | 'logs'
  etlRunningStage: null, // null | 'bronze' | 'silver' | 'gold' | 'ddb'
  etlSnapshot: null,
  etlSpriteFilterKind: 'all', // 'all' | 'frames' | 'forks' | 'handlebars' | 'wheels' | 'saddles' | 'drivetrains' | 'brakes' | 'pedals'
  etlSelectedSpriteKind: 'frames',
  etlSelectedSpriteId: 'tarmac_sl8',
  etlSelectedAnchorKey: 'headBottom',
  etlAnchorDraft: null,
  etlLogs: [
    '[Pronto] Clique em "⚡ RODAR PIPELINE ETL AGORA" para executar Bronze → Silver → Sprites HD → Gold → DynamoDB.'
  ],
  etlHistory: [],
  // Pôster Virtual de Anúncios na Parede da Oficina
  adPosterIndex: 0,
  adPosterTimerId: null,
  // Assistente Osvaldo — Mecânico Ciborgue
  osvaldoCollapsed: false,
  osvaldoTipIndexByCat: {},
  osvaldoLastContextKey: '',
  osvaldoMode: 'tip' // 'tip' | 'analysis'
};

// ============================================================================
// EFEITOS SONOROS SINTETIZADOS (ESTILO OFICINA GTA V)
// ============================================================================
let audioCtx = null;

function playSfx(type = 'nav') {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'nav') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.045);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'install') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'rotate') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.18);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch (_) {
    // Ignorar caso bloqueado pelo navegador
  }
}

// ============================================================================
// GERADOR DO SVG INTERATIVO DA BIKE
// ============================================================================
function getOptionData(catId, optionId) {
  const cat = PART_CATEGORIES.find((c) => c.id === catId);
  if (!cat) return null;
  return cat.options.find((o) => o.id === optionId) || cat.options[0];
}

function createSculptedTubePolygon(x1, y1, x2, y2, w1, w2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const p1x = (x1 + nx * (w1 / 2)).toFixed(1);
  const p1y = (y1 + ny * (w1 / 2)).toFixed(1);
  const p2x = (x2 + nx * (w2 / 2)).toFixed(1);
  const p2y = (y2 + ny * (w2 / 2)).toFixed(1);
  const p3x = (x2 - nx * (w2 / 2)).toFixed(1);
  const p3y = (y2 - ny * (w2 / 2)).toFixed(1);
  const p4x = (x1 - nx * (w1 / 2)).toFixed(1);
  const p4y = (y1 - ny * (w1 / 2)).toFixed(1);

  return `${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y} ${p4x},${p4y}`;
}

// ============================================================================
// MOTOR DE GEOMETRIA REAL (mm & ° -> COORDENADAS SVG) + ARTE CARTOON CEL-SHADED
// ============================================================================
function computeRealBikeGeometry(frameData, forkData, fallbackType = 'estrada') {
  const defaultGeos = {
    estrada: {
      stackMm: 538,
      reachMm: 387,
      headTubeAngle: 73.0,
      seatTubeAngle: 73.5,
      headTubeLengthMm: 135,
      seatTubeLengthMm: 485,
      chainstayMm: 410,
      bbDropMm: 72,
      wheelbaseMm: 980,
      droppedSeatstayRatio: 0.74
    },
    trabalho: {
      stackMm: 585,
      reachMm: 385,
      headTubeAngle: 71.2,
      seatTubeAngle: 73.5,
      headTubeLengthMm: 160,
      seatTubeLengthMm: 488,
      chainstayMm: 430,
      bbDropMm: 68,
      wheelbaseMm: 1038,
      droppedSeatstayRatio: 0.9
    },
    gravel: {
      stackMm: 575,
      reachMm: 400,
      headTubeAngle: 71.5,
      seatTubeAngle: 73.5,
      headTubeLengthMm: 145,
      seatTubeLengthMm: 485,
      chainstayMm: 425,
      bbDropMm: 75,
      wheelbaseMm: 1030,
      droppedSeatstayRatio: 0.82
    }
  };

  const fg = (frameData && frameData.geometry) || defaultGeos[fallbackType] || defaultGeos.estrada;
  const fkg = (forkData && forkData.geometry) || { axleToCrownMm: 375, rakeMm: 45, travelMm: 0 };

  const PX_PER_MM = 0.425;
  const axleY = 340; // Ambas as rodas tocam sempre exatamente o piso da oficina!
  const bbDropPx = fg.bbDropMm * PX_PER_MM;

  // Ajuste de elevação frontal quando um garfo mais longo (ex: suspensão 100mm) é montado
  const expectedAtc = frameData && frameData.categoryStyle === 'mtb' ? 490 : frameData && frameData.categoryStyle === 'estrada' ? 370 : 398;
  const atcDeltaPx = Math.max(-12, Math.min(28, (fkg.axleToCrownMm - expectedAtc) * PX_PER_MM * 0.45));

  const bb = { x: 405, y: axleY + bbDropPx };

  // Roda traseira exata pelo chainstay real
  const csPx = fg.chainstayMm * PX_PER_MM;
  const rearDx = Math.sqrt(Math.max(400, csPx * csPx - bbDropPx * bbDropPx));
  const rearWheel = { x: bb.x - rearDx, y: axleY };

  // Topo do head tube exato por Stack & Reach reais
  const headTop = {
    x: bb.x + fg.reachMm * PX_PER_MM,
    y: bb.y - fg.stackMm * PX_PER_MM - atcDeltaPx
  };

  // Base do head tube pelo comprimento e ângulo real de direção (HTA)
  const htaRad = (fg.headTubeAngle * Math.PI) / 180;
  const htPx = fg.headTubeLengthMm * PX_PER_MM;
  const headBottom = {
    x: headTop.x + Math.cos(htaRad) * htPx,
    y: headTop.y + Math.sin(htaRad) * htPx
  };

  // Eixo dianteiro pelo ângulo real da caixa de direção + Rake (offset) do garfo pousando em axleY
  const rakePx = fkg.rakeMm * PX_PER_MM;
  const verticalSpan = Math.max(85, axleY - headBottom.y);
  const frontWheel = {
    x: headBottom.x + verticalSpan / Math.tan(htaRad) + rakePx / Math.sin(htaRad),
    y: axleY
  };

  // Tubo do selim pelo comprimento e ângulo real (STA)
  const staRad = (fg.seatTubeAngle * Math.PI) / 180;
  const stPx = Math.min(220, Math.max(165, fg.seatTubeLengthMm * PX_PER_MM));
  const seatCluster = {
    x: bb.x - Math.cos(staRad) * stPx,
    y: bb.y - Math.sin(staRad) * stPx
  };

  // Ponto real de encontro dos seatstays (dropped seatstays em quadros aero modernos!)
  const ratio = Math.max(0.58, Math.min(0.95, fg.droppedSeatstayRatio || 0.78));
  const seatStayJoin = {
    x: bb.x + (seatCluster.x - bb.x) * ratio,
    y: bb.y + (seatCluster.y - bb.y) * ratio
  };

  // Centralização horizontal elegante no viewBox 880x500
  const midX = (rearWheel.x + frontWheel.x) / 2;
  const shiftX = 440 - midX;
  [bb, rearWheel, frontWheel, headTop, headBottom, seatCluster, seatStayJoin].forEach((pt) => {
    pt.x = Number((pt.x + shiftX).toFixed(1));
    pt.y = Number(pt.y.toFixed(1));
  });

  return {
    bb,
    rearWheel,
    frontWheel,
    headTop,
    headBottom,
    seatCluster,
    seatStayJoin,
    fg,
    fkg,
    htaRad,
    staRad,
    pxPerMm: PX_PER_MM
  };
}

function renderCelTube(x1, y1, x2, y2, w1, w2, fillColor, options = {}) {
  const { strokeWidth = 2.4, highlightOpacity = 0.34, shadowOpacity = 0.28 } = options;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  // Normal apontando "para cima/fora" do tubo
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }

  const basePoly = createSculptedTubePolygon(x1, y1, x2, y2, w1, w2);

  // Faixa de sombra cel-shaded na borda inferior
  const s1x = (x1 - nx * (w1 * 0.12)).toFixed(1);
  const s1y = (y1 - ny * (w1 * 0.12)).toFixed(1);
  const s2x = (x2 - nx * (w2 * 0.12)).toFixed(1);
  const s2y = (y2 - ny * (w2 * 0.12)).toFixed(1);
  const s3x = (x2 - nx * (w2 * 0.5)).toFixed(1);
  const s3y = (y2 - ny * (w2 * 0.5)).toFixed(1);
  const s4x = (x1 - nx * (w1 * 0.5)).toFixed(1);
  const s4y = (y1 - ny * (w1 * 0.5)).toFixed(1);

  // Linha de brilho especular cel-shaded na borda superior
  const h1x = (x1 + nx * (w1 * 0.24)).toFixed(1);
  const h1y = (y1 + ny * (w1 * 0.24)).toFixed(1);
  const h2x = (x2 + nx * (w2 * 0.24)).toFixed(1);
  const h2y = (y2 + ny * (w2 * 0.24)).toFixed(1);

  return `
    <g>
      <polygon points="${basePoly}" fill="${fillColor}" stroke="#090d16" stroke-width="${strokeWidth}" stroke-linejoin="round" />
      <polygon points="${s1x},${s1y} ${s2x},${s2y} ${s3x},${s3y} ${s4x},${s4y}" fill="rgba(9,13,22,${shadowOpacity})" />
      <line x1="${h1x}" y1="${h1y}" x2="${h2x}" y2="${h2y}" stroke="rgba(255,255,255,${highlightOpacity})" stroke-width="${Math.max(1.8, Math.min(w1, w2) * 0.16).toFixed(1)}" stroke-linecap="round" />
    </g>
  `;
}

function buildBikeSVG(bikeType, rawBuildConfig, options = {}) {
  const {
    interactive = true,
    isFlippedLeftSide = false,
    selectedCategory = null,
    installedParts = null,
    highlightNewPart = null,
    showGeometryOverlay = false
  } = options;

  const buildConfig = normalizeBuildConfig(rawBuildConfig, bikeType);
  const hasPart = (catId) => (!installedParts ? true : Boolean(installedParts[catId]));

  const frameData = getOptionData('quadro', buildConfig.quadro.option);
  const forkData = getOptionData('garfo', buildConfig.garfo.option);
  const barData = getOptionData('guidao', buildConfig.guidao.option);
  const wheelData = getOptionData('rodas', buildConfig.rodas.option);
  const saddleData = getOptionData('selim', buildConfig.selim.option);
  const driveData = getOptionData('transmissao', buildConfig.transmissao.option);
  const brakeData = getOptionData('freios', buildConfig.freios.option);
  const pedalData = getOptionData('pedais', buildConfig.pedais.option);

  const resolvedType = (frameData && frameData.geometryType) || bikeType || 'estrada';
  const geo = computeRealBikeGeometry(frameData, forkData, resolvedType);
  let { bb, rearWheel, frontWheel, headTop, headBottom, seatCluster, seatStayJoin } = geo;
  const { fg, fkg } = geo;

  // ========================================================================
  // MOTOR DE COMPOSIÇÃO POR ÂNCORAS (SPRITES PNG HD EM COR ORIGINAL DE FÁBRICA)
  // ========================================================================
  const PX_PER_MM = 0.425;
  const AXLE_Y = 340;
  const frameSprite = frameData && frameData.sprite && frameData.sprite.url && frameData.sprite.anchors ? frameData.sprite : null;
  const forkSprite = forkData && forkData.sprite && forkData.sprite.url && forkData.sprite.anchors ? forkData.sprite : null;
  let frameSpriteLayout = null;
  let forkSpriteLayout = null;

  if (frameSprite) {
    const fW = Number(frameSprite.width || 920);
    const fH = Number(frameSprite.height || 580);
    const A = frameSprite.anchors;
    const rAxPx = { x: A.rearAxle.x * fW, y: A.rearAxle.y * fH };
    const bbPx = { x: A.bottomBracket.x * fW, y: A.bottomBracket.y * fH };
    const seatPx = { x: A.seatClamp.x * fW, y: A.seatClamp.y * fH };
    const htPx = { x: A.headTop.x * fW, y: A.headTop.y * fH };
    const hbPx = { x: A.headBottom.x * fW, y: A.headBottom.y * fH };

    const refDistMm = Number((frameSprite.scaleRef && frameSprite.scaleRef.realDistanceMm) || fg.chainstayMm || 410);
    const distPx = Math.hypot(bbPx.x - rAxPx.x, bbPx.y - rAxPx.y);
    const scale = (refDistMm * PX_PER_MM) / Math.max(20, distPx);

    // Elevação física suave (pitch) quando um garfo muito mais alto (ex: suspensão 100mm) é montado
    const expectedAtc = frameData.categoryStyle === 'mtb' ? 490 : frameData.categoryStyle === 'estrada' ? 370 : 398;
    const pitchDeg = hasPart('garfo')
      ? Math.max(-4.2, Math.min(2.2, -((fkg.axleToCrownMm - expectedAtc) / 38)))
      : 0;
    const pitchRad = (pitchDeg * Math.PI) / 180;
    const cosP = Math.cos(pitchRad);
    const sinP = Math.sin(pitchRad);

    // Fixa rearAxle em y = 340 e mantém o BB centralizado em x = 408
    const baseImgX = 408 - bbPx.x * scale;
    const baseImgY = AXLE_Y - rAxPx.y * scale;
    const pivot = { x: baseImgX + rAxPx.x * scale, y: AXLE_Y };

    const mapFrameAnchor = (ptPx) => {
      const sx = baseImgX + ptPx.x * scale;
      const sy = baseImgY + ptPx.y * scale;
      const dx = sx - pivot.x;
      const dy = sy - pivot.y;
      return {
        x: pivot.x + dx * cosP - dy * sinP,
        y: pivot.y + dx * sinP + dy * cosP
      };
    };

    rearWheel = mapFrameAnchor(rAxPx);
    bb = mapFrameAnchor(bbPx);
    seatCluster = mapFrameAnchor(seatPx);
    headTop = mapFrameAnchor(htPx);
    headBottom = mapFrameAnchor(hbPx);

    const dropRatio = Math.max(0.58, Math.min(0.95, fg.droppedSeatstayRatio || 0.78));
    seatStayJoin = {
      x: bb.x + (seatCluster.x - bb.x) * dropRatio,
      y: bb.y + (seatCluster.y - bb.y) * dropRatio
    };

    // Atualiza frontWheel padrão para alinhar ao headBottom real do sprite (caso garfo seja vetorial)
    const htaRad = ((fg.headTubeAngle || 73) * Math.PI) / 180;
    const rakePx = (fkg.rakeMm || 45) * PX_PER_MM;
    const vSpan = Math.max(85, AXLE_Y - headBottom.y);
    frontWheel = {
      x: headBottom.x + vSpan / Math.tan(htaRad) + rakePx / Math.sin(htaRad),
      y: AXLE_Y
    };

    frameSpriteLayout = {
      url: frameSprite.url,
      x: baseImgX,
      y: baseImgY,
      width: fW * scale,
      height: fH * scale,
      pivot,
      pitchDeg
    };
  }

  if (forkSprite && hasPart('garfo')) {
    const fkW = Number(forkSprite.width || 300);
    const fkH = Number(forkSprite.height || 800);
    const fA = forkSprite.anchors;
    const crownPx = { x: fA.crownMount.x * fkW, y: fA.crownMount.y * fkH };
    const axlePx = { x: fA.frontAxle.x * fkW, y: fA.frontAxle.y * fkH };
    const vecX = axlePx.x - crownPx.x;
    const vecY = axlePx.y - crownPx.y;
    const forkDistPx = Math.max(20, Math.hypot(vecX, vecY));
    const spriteNaturalAngleDeg = Math.atan2(vecY, vecX) * (180 / Math.PI);

    // Alinha o eixo do garfo ao ângulo real do head tube do quadro + rake do garfo
    const rawHeadAngleDeg = Math.atan2(headBottom.y - headTop.y, headBottom.x - headTop.x) * (180 / Math.PI);
    const clampedHeadAngleDeg = Math.max(64, Math.min(76, Number.isFinite(rawHeadAngleDeg) ? rawHeadAngleDeg : fg.headTubeAngle || 73));
    const rakeOffsetDeg = Math.asin(Math.min(0.24, (fkg.rakeMm || 45) / Math.max(300, fkg.axleToCrownMm || 375))) * (180 / Math.PI);
    const targetVecAngleDeg = clampedHeadAngleDeg - rakeOffsetDeg * 0.55;
    const targetRad = (targetVecAngleDeg * Math.PI) / 180;

    // Escala exata para pousar a âncora frontAxle exatamente na linha do piso (y = 340)
    const verticalSpan = Math.max(88, AXLE_Y - headBottom.y);
    const targetLenPx = verticalSpan / Math.sin(targetRad);
    const forkScale = targetLenPx / forkDistPx;
    const rotateDeg = targetVecAngleDeg - spriteNaturalAngleDeg;

    frontWheel = {
      x: headBottom.x + targetLenPx * Math.cos(targetRad),
      y: AXLE_Y
    };

    forkSpriteLayout = {
      url: forkSprite.url,
      width: fkW,
      height: fkH,
      crownPx,
      forkScale,
      rotateDeg
    };
  }

  const frameColor = frameData.defaultColor || buildConfig.quadro.color || '#ef4444';
  const decalColor = frameData.defaultDecal || buildConfig.quadro.secondaryColor || '#f8fafc';
  const forkColor = (forkData && forkData.defaultColor) || buildConfig.garfo.color || frameColor;
  const barColor = buildConfig.guidao.color || '#0f172a';
  const wheelAccent = buildConfig.rodas.color || '#f59e0b';
  const tireSidewall = wheelData.forceSidewall || '#1e293b';
  const saddleColor = buildConfig.selim.color || '#0f172a';
  const driveAccent = buildConfig.transmissao.color || '#fbbf24';
  const brakeAccent = buildConfig.freios.color || '#ef4444';
  const pedalColor = buildConfig.pedais.color || '#1e293b';

  const wheelRadius = 114;
  const tubeProfile = (frameData && frameData.tubeProfile) || 'aero_sl8';
  const isAero = ['aero_sl8', 'aero_radical', 'aero_isoflow', 'aero_clean', 'pinarello_wave'].includes(tubeProfile);
  const isGravel = ['gravel_race', 'gravel_adventure', 'gravel_alu'].includes(tubeProfile);
  const isMtb = tubeProfile === 'mtb_hardtail';

  const partClass = (catId) => {
    const snap = highlightNewPart === catId ? 'part-snap-in' : '';
    if (!interactive) return snap;
    return `bike-part-group ${selectedCategory === catId ? 'part-selected' : ''} ${snap}`;
  };

  const partAttr = (catId) => (interactive ? `data-part="${catId}"` : '');

  // Cavalete minimalista de oficina enquanto as rodas ainda não foram montadas
  function renderWorkshopStand() {
    if (hasPart('rodas')) {
      return `
        <ellipse cx="${rearWheel.x}" cy="${rearWheel.y + wheelRadius + 14}" rx="86" ry="10" fill="rgba(0,0,0,0.48)" />
        <ellipse cx="${frontWheel.x}" cy="${frontWheel.y + wheelRadius + 14}" rx="86" ry="10" fill="rgba(0,0,0,0.48)" />
      `;
    }
    return `
      <g opacity="0.92">
        <ellipse cx="${bb.x}" cy="462" rx="120" ry="11" fill="rgba(0,0,0,0.45)" />
        <line x1="${bb.x}" y1="${bb.y + 14}" x2="${bb.x}" y2="458" stroke="#334155" stroke-width="11" stroke-linecap="round" />
        <line x1="${bb.x}" y1="454" x2="${bb.x - 74}" y2="462" stroke="#475569" stroke-width="8" stroke-linecap="round" />
        <line x1="${bb.x}" y1="454" x2="${bb.x + 74}" y2="462" stroke="#475569" stroke-width="8" stroke-linecap="round" />
        <rect x="${bb.x - 18}" y="${bb.y + 8}" width="36" height="14" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2" />
      </g>
    `;
  }

  // CAMADA: RODAS & PNEUS
  const tireThickness = wheelData.thickness || 15;
  const rimDepth = wheelData.rimDepth || 18;
  const rimRadius = wheelRadius - tireThickness / 2 - rimDepth / 2 + 2;
  const spokeInnerRadius = wheelRadius - tireThickness / 2 - rimDepth;

  function renderWheelSpokes(cx, cy, rInner) {
    const spokeStyle = wheelData.spokes || 'classic';
    if (spokeStyle === 'trispoke') {
      return `
        <g stroke="#1e293b" stroke-width="18" stroke-linecap="round">
          <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - rInner}" />
          <line x1="${cx}" y1="${cy}" x2="${cx + rInner * 0.866}" y2="${cy + rInner * 0.5}" />
          <line x1="${cx}" y1="${cy}" x2="${cx - rInner * 0.866}" y2="${cy + rInner * 0.5}" />
        </g>
        <g stroke="${wheelAccent}" stroke-width="3" opacity="0.85">
          <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - rInner * 0.75}" />
          <line x1="${cx}" y1="${cy}" x2="${cx + rInner * 0.65}" y2="${cy + rInner * 0.38}" />
          <line x1="${cx}" y1="${cy}" x2="${cx - rInner * 0.65}" y2="${cy + rInner * 0.38}" />
        </g>
      `;
    }
    const spokeCount = spokeStyle === 'dense' ? 24 : 16;
    let lines = '';
    for (let i = 0; i < spokeCount; i++) {
      const angle = (i * 360) / spokeCount;
      const rad = (angle * Math.PI) / 180;
      const x2 = cx + Math.cos(rad) * rInner;
      const y2 = cy + Math.sin(rad) * rInner;
      lines += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(226,232,240,0.45)" stroke-width="1.6" />`;
    }
    return lines;
  }

  function renderTireDetails(cx, cy) {
    let extra = '';
    const tread = wheelData.tread || 'slick';
    if (tread === 'knobby') {
      const knobs = 36;
      const rOuter = wheelRadius + tireThickness / 2 + 2;
      for (let i = 0; i < knobs; i++) {
        const angle = (i * 360) / knobs;
        const rad = (angle * Math.PI) / 180;
        const x1 = cx + Math.cos(rad) * (rOuter - 3);
        const y1 = cy + Math.sin(rad) * (rOuter - 3);
        const x2 = cx + Math.cos(rad) * (rOuter + 3);
        const y2 = cy + Math.sin(rad) * (rOuter + 3);
        extra += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111827" stroke-width="4" stroke-linecap="round" />`;
      }
    } else if (tread === 'urban') {
      extra += `<circle cx="${cx}" cy="${cy}" r="${wheelRadius - 2}" fill="none" stroke="#e2e8f0" stroke-width="2.5" stroke-dasharray="10 6" opacity="0.85" />`;
    }
    return extra;
  }

  function renderWheelsAndTires() {
    if (!hasPart('rodas')) return '';
    const wheelSprite = wheelData && wheelData.sprite && wheelData.sprite.url && wheelData.sprite.anchors ? wheelData.sprite : null;
    if (wheelSprite) {
      const hub = wheelSprite.anchors.centerHub || { x: 0.5, y: 0.5 };
      const diamMm = Number((wheelSprite.scaleRef && wheelSprite.scaleRef.outerDiameterMm) || 690);
      const targetDiam = Math.max(222, Math.min(242, (diamMm / 690) * (wheelRadius * 2 + 8)));
      const aspect = Number(wheelSprite.height || 1) / Math.max(1, Number(wheelSprite.width || 1));
      const drawW = targetDiam;
      const drawH = targetDiam * aspect;
      const rx = rearWheel.x - hub.x * drawW;
      const ry = rearWheel.y - hub.y * drawH;
      const fx = frontWheel.x - hub.x * drawW;
      const fy = frontWheel.y - hub.y * drawH;
      return `
        <g class="${partClass('rodas')} sprite-hd-layer" ${partAttr('rodas')} filter="url(#spriteStudioShadow)">
          <image href="${wheelSprite.url}" x="${rx.toFixed(2)}" y="${ry.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(2)}" preserveAspectRatio="none" />
          <image href="${wheelSprite.url}" x="${fx.toFixed(2)}" y="${fy.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(2)}" preserveAspectRatio="none" />
        </g>
      `;
    }
    return `
      <g class="${partClass('rodas')}" ${partAttr('rodas')}>
        ${renderTireDetails(rearWheel.x, rearWheel.y)}
        ${renderTireDetails(frontWheel.x, frontWheel.y)}
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${wheelRadius}" fill="none" stroke="#111827" stroke-width="${tireThickness}" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${wheelRadius - tireThickness * 0.28}" fill="none" stroke="${tireSidewall}" stroke-width="${tireThickness * 0.38}" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${wheelRadius}" fill="none" stroke="#111827" stroke-width="${tireThickness}" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${wheelRadius - tireThickness * 0.28}" fill="none" stroke="${tireSidewall}" stroke-width="${tireThickness * 0.38}" />
        ${renderWheelSpokes(rearWheel.x, rearWheel.y, spokeInnerRadius)}
        ${renderWheelSpokes(frontWheel.x, frontWheel.y, spokeInnerRadius)}
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${rimRadius}" fill="none" stroke="#0f172a" stroke-width="${rimDepth}" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${rimRadius}" fill="none" stroke="${wheelAccent}" stroke-width="3" stroke-dasharray="32 160" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${rimRadius}" fill="none" stroke="#0f172a" stroke-width="${rimDepth}" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${rimRadius}" fill="none" stroke="${wheelAccent}" stroke-width="3" stroke-dasharray="32 160" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="12" fill="${wheelAccent}" stroke="#0f172a" stroke-width="3" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="12" fill="${wheelAccent}" stroke="#0f172a" stroke-width="3" />
      </g>
    `;
  }

  // CAMADA 1: QUADRO (SPRITE PNG HD COM ÂNCORAS OU FALLBACK CARTOON PRO)
  function renderRealCartoonFrame() {
    if (frameSpriteLayout) {
      const { url, x, y, width, height, pivot, pitchDeg } = frameSpriteLayout;
      const pitchTransform = Math.abs(pitchDeg) > 0.05
        ? `transform="rotate(${pitchDeg.toFixed(2)} ${pivot.x.toFixed(1)} ${pivot.y.toFixed(1)})"`
        : '';
      return `
        <g class="${partClass('quadro')} sprite-hd-layer" ${partAttr('quadro')} filter="url(#spriteStudioShadow)">
          <g ${pitchTransform}>
            <image href="${url}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${width.toFixed(2)}" height="${height.toFixed(2)}" preserveAspectRatio="none" />
          </g>
        </g>
      `;
    }

    const dtW1 = isAero ? 27 : isMtb ? 24 : 21;
    const dtW2 = isAero ? 31 : isMtb ? 28 : 23;
    const ttW1 = isAero ? 19 : isMtb ? 16 : 17;
    const ttW2 = isAero ? 24 : isMtb ? 22 : 20;
    const stW1 = tubeProfile === 'aero_radical' ? 28 : isAero ? 24 : 20;
    const stW2 = isAero ? 20 : 18;
    const htW1 = isAero ? 25 : isMtb ? 26 : 22;
    const htW2 = isAero ? 29 : isMtb ? 30 : 24;

    // 1) Seatstays (com assinatura ondulada Pinarello ou reto cel-shaded)
    let seatStaySvg = '';
    if (tubeProfile === 'pinarello_wave') {
      const mx = (rearWheel.x + seatStayJoin.x) / 2;
      const my = (rearWheel.y + seatStayJoin.y) / 2;
      const wavePath = `M ${rearWheel.x} ${rearWheel.y} Q ${mx - 12} ${my - 14}, ${mx} ${my} T ${seatStayJoin.x} ${seatStayJoin.y}`;
      seatStaySvg = `
        <path d="${wavePath}" fill="none" stroke="#090d16" stroke-width="15" stroke-linecap="round" />
        <path d="${wavePath}" fill="none" stroke="${frameColor}" stroke-width="10.5" stroke-linecap="round" />
        <path d="${wavePath}" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2.5" stroke-linecap="round" />
      `;
    } else {
      seatStaySvg = renderCelTube(rearWheel.x, rearWheel.y, seatStayJoin.x, seatStayJoin.y, 9, isAero ? 12 : 13, frameColor, { strokeWidth: 2.2 });
    }

    // 2) Top Tube (com leve curvatura estilosa no Pinarello ou reto cel-shaded)
    let topTubeSvg = '';
    if (tubeProfile === 'pinarello_wave') {
      const mx = (seatCluster.x + headTop.x) / 2;
      const my = (seatCluster.y + headTop.y) / 2 - 7;
      const topPath = `M ${seatCluster.x} ${seatCluster.y} Q ${mx} ${my}, ${headTop.x} ${headTop.y}`;
      topTubeSvg = `
        <path d="${topPath}" fill="none" stroke="#090d16" stroke-width="24" stroke-linecap="round" />
        <path d="${topPath}" fill="none" stroke="${frameColor}" stroke-width="18.5" stroke-linecap="round" />
        <path d="${topPath}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3.2" stroke-linecap="round" />
      `;
    } else {
      topTubeSvg = renderCelTube(seatCluster.x, seatCluster.y, headTop.x, headTop.y, ttW1, ttW2, frameColor);
    }

    // 3) Detalhes de assinatura únicos de cada quadro real
    let signatureDetails = '';

    // Cervélo S5 / Bianchi Oltre: Wheel Cutout aero no tubo do selim abraçando o pneu traseiro
    if (tubeProfile === 'aero_radical') {
      const cutX1 = bb.x - 10;
      const cutY1 = bb.y - 16;
      const cutX2 = seatStayJoin.x - 4;
      const cutY2 = seatStayJoin.y + 8;
      signatureDetails += `
        <path d="M ${cutX1} ${cutY1} Q ${cutX1 - 24} ${(cutY1 + cutY2) / 2 + 8}, ${cutX2} ${cutY2} L ${seatStayJoin.x + 12} ${seatStayJoin.y + 4} L ${bb.x + 12} ${bb.y - 10} Z"
              fill="${frameColor}" stroke="#090d16" stroke-width="2.4" stroke-linejoin="round" />
      `;
    }

    // Specialized Tarmac SL8 / Canyon Aeroad: Frente Speed Sniffer esculpida
    if (tubeProfile === 'aero_sl8') {
      signatureDetails += `
        <polygon points="${headTop.x + 6},${headTop.y - 2} ${headTop.x + 21},${headTop.y + 4} ${headBottom.x + 18},${headBottom.y - 4} ${headBottom.x + 5},${headBottom.y + 2}"
                 fill="${frameColor}" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />
      `;
    }

    // Trek Madone Gen 8: Abertura vazada IsoFlow no encontro do tubo superior com o tubo do selim
    if (tubeProfile === 'aero_isoflow') {
      signatureDetails += `
        <g transform="translate(${seatCluster.x + 3}, ${seatCluster.y + 10}) rotate(-18)">
          <ellipse cx="0" cy="0" rx="14" ry="20" fill="${frameColor}" stroke="#090d16" stroke-width="2.4" />
          <ellipse cx="0" cy="0" rx="7" ry="12" fill="#0b0f18" stroke="${decalColor}" stroke-width="2" />
        </g>
      `;
    }

    // Gravel: Parafusos de caramanhola/bolsas (frame bosses) + protetor de corrente preto
    if (isGravel) {
      const dtBoss1X = bb.x + (headBottom.x - bb.x) * 0.42;
      const dtBoss1Y = bb.y + (headBottom.y - bb.y) * 0.42 - 12;
      const dtBoss2X = bb.x + (headBottom.x - bb.x) * 0.56;
      const dtBoss2Y = bb.y + (headBottom.y - bb.y) * 0.56 - 12;
      const ttBoss1X = headTop.x - 42;
      const ttBoss1Y = headTop.y - 11;
      const ttBoss2X = headTop.x - 62;
      const ttBoss2Y = headTop.y - 9;
      signatureDetails += `
        <line x1="${rearWheel.x + 28}" y1="${rearWheel.y - 4}" x2="${bb.x - 36}" y2="${bb.y - 7}" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
        <circle cx="${dtBoss1X.toFixed(1)}" cy="${dtBoss1Y.toFixed(1)}" r="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
        <circle cx="${dtBoss2X.toFixed(1)}" cy="${dtBoss2Y.toFixed(1)}" r="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
        <circle cx="${ttBoss1X.toFixed(1)}" cy="${ttBoss1Y.toFixed(1)}" r="2.8" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
        <circle cx="${ttBoss2X.toFixed(1)}" cy="${ttBoss2Y.toFixed(1)}" r="2.8" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
      `;
    }

    // MTB Hardtail: Reforço estrutural (gusset) no seat tube + protetor de chainstay
    if (isMtb) {
      signatureDetails += `
        <polygon points="${seatCluster.x + 4},${seatCluster.y + 4} ${seatCluster.x + 36},${seatCluster.y - 4} ${seatCluster.x + 12},${seatCluster.y + 34}"
                 fill="${frameColor}" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="${rearWheel.x + 26}" y1="${rearWheel.y - 4}" x2="${bb.x - 32}" y2="${bb.y - 7}" stroke="#0f172a" stroke-width="7" stroke-linecap="round" />
      `;
    }

    // Urbano: Ilhós de bagageiro na gancheira traseira + faixa protetora superior
    if (tubeProfile === 'urban_commuter') {
      signatureDetails += `
        <circle cx="${rearWheel.x + 14}" cy="${rearWheel.y - 14}" r="3.4" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4" />
        <line x1="${seatCluster.x + 36}" y1="${seatCluster.y - 7}" x2="${headTop.x - 42}" y2="${headTop.y - 7}" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" opacity="0.7" />
      `;
    }

    const downTubeCenterX = (bb.x + headBottom.x) / 2 + 2;
    const downTubeCenterY = (bb.y + headBottom.y) / 2 + 1;
    const downTubeAngle = Math.atan2(headBottom.y - bb.y, headBottom.x - bb.x) * (180 / Math.PI);
    const textFlipTransform = isFlippedLeftSide ? 'scale(-1, 1)' : '';
    const brandText = (frameData && frameData.brand ? frameData.brand : 'VELOCUSTOM').slice(0, 14);

    return `
      <g class="${partClass('quadro')}" ${partAttr('quadro')}>
        ${renderCelTube(rearWheel.x, rearWheel.y, bb.x, bb.y, 11, 20, frameColor, { strokeWidth: 2.2 })}
        ${seatStaySvg}
        ${renderCelTube(bb.x, bb.y, seatCluster.x, seatCluster.y, stW1, stW2, frameColor)}
        ${renderCelTube(bb.x, bb.y, headBottom.x, headBottom.y, dtW1, dtW2, frameColor)}
        ${topTubeSvg}
        ${renderCelTube(headTop.x, headTop.y - 6, headBottom.x, headBottom.y + 6, htW1, htW2, frameColor)}
        ${signatureDetails}

        <!-- Junções esculpidas e gancheira traseira -->
        <circle cx="${bb.x}" cy="${bb.y}" r="${isAero ? 18 : 15}" fill="${frameColor}" stroke="#090d16" stroke-width="2.4" />
        <circle cx="${bb.x}" cy="${bb.y}" r="8" fill="#0f172a" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" />
        <circle cx="${seatCluster.x}" cy="${seatCluster.y}" r="10.5" fill="${frameColor}" stroke="#090d16" stroke-width="2" />
        <circle cx="${headTop.x}" cy="${headTop.y}" r="11" fill="${frameColor}" />
        <circle cx="${headBottom.x}" cy="${headBottom.y}" r="12" fill="${frameColor}" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="9.5" fill="${frameColor}" stroke="#090d16" stroke-width="2.2" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="4" fill="#cbd5e1" />

        <!-- Faixa gráfica de pintura no tubo superior -->
        <line x1="${seatCluster.x + 24}" y1="${seatCluster.y - 2}" x2="${headTop.x - 30}" y2="${headTop.y - 2}"
              stroke="${decalColor}" stroke-width="3.6" stroke-linecap="round" opacity="0.92" />

        <!-- Logotipo Real da Marca do Quadro no Down Tube -->
        <g transform="translate(${downTubeCenterX}, ${downTubeCenterY}) rotate(${downTubeAngle}) ${textFlipTransform}">
          <text x="0" y="4" text-anchor="middle" fill="${decalColor}" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="12.5" letter-spacing="2.4">
            ${brandText}
          </text>
        </g>
      </g>
    `;
  }

  // CAMADA 2: GARFO (SPRITE PNG HD ANCORADO OU FALLBACK CARTOON PRO)
  function renderFork() {
    if (!hasPart('garfo')) return '';
    if (forkSpriteLayout) {
      const { url, width, height, crownPx, forkScale, rotateDeg } = forkSpriteLayout;
      const tf = `translate(${headBottom.x.toFixed(2)} ${headBottom.y.toFixed(2)}) rotate(${rotateDeg.toFixed(2)}) scale(${forkScale.toFixed(4)}) translate(${(-crownPx.x).toFixed(2)} ${(-crownPx.y).toFixed(2)})`;
      return `
        <g class="${partClass('garfo')} sprite-hd-layer" ${partAttr('garfo')} filter="url(#spriteStudioShadow)">
          <g transform="${tf}">
            <image href="${url}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="none" />
          </g>
        </g>
      `;
    }
    const style = (forkData && forkData.forkStyle) || 'aero_blade';

    // 1) Suspensões Pneumáticas (RockShox Rudy 40mm & Fox 32 Step-Cast Kashima 100mm)
    if (style === 'suspension_gravel' || style === 'suspension_kashima' || style === 'suspension') {
      const isKashima = style === 'suspension_kashima';
      const travelRatio = isKashima ? 0.48 : 0.36;
      const midX = headBottom.x + (frontWheel.x - headBottom.x) * travelRatio;
      const midY = headBottom.y + (frontWheel.y - headBottom.y) * travelRatio;
      const stanchionFill = isKashima ? 'url(#kashimaGoldGrad)' : '#1e293b';
      const lowerColor = forkColor;
      const forkBrand = isKashima ? 'FOX' : 'RUDY';
      const legAngle = Math.atan2(frontWheel.y - midY, frontWheel.x - midX) * (180 / Math.PI);
      const labelX = (midX + frontWheel.x) / 2;
      const labelY = (midY + frontWheel.y) / 2;
      const textFlip = isFlippedLeftSide ? 'scale(-1, 1)' : '';

      return `
        <g class="${partClass('garfo')}" ${partAttr('garfo')}>
          <!-- Coroa usinada CNC + Dial azul de trava (Lockout) -->
          <rect x="${headBottom.x - 14}" y="${headBottom.y - 6}" width="30" height="13" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.8" />
          <rect x="${headBottom.x + 8}" y="${headBottom.y - 12}" width="10" height="7" rx="2" fill="#0284c7" stroke="#0f172a" stroke-width="1.4" />

          <!-- Bengalas superiores (Kashima Dourada ou Fast Black com anel de sag) -->
          ${renderCelTube(headBottom.x + 2, headBottom.y + 4, midX, midY, 16, 15, stanchionFill, { strokeWidth: 2.2, highlightOpacity: 0.5 })}
          <line x1="${(headBottom.x + midX) / 2 - 7}" y1="${(headBottom.y + midY) / 2}" x2="${(headBottom.x + midX) / 2 + 7}" y2="${(headBottom.y + midY) / 2}" stroke="#ef4444" stroke-width="3" />

          <!-- Arco estabilizador (Fork Bridge / Arch) -->
          <path d="M ${midX - 10} ${midY - 6} Q ${midX + 18} ${midY - 22}, ${midX + 14} ${midY + 4}" fill="none" stroke="${lowerColor}" stroke-width="8" stroke-linecap="round" />
          <path d="M ${midX - 10} ${midY - 6} Q ${midX + 18} ${midY - 22}, ${midX + 14} ${midY + 4}" fill="none" stroke="#090d16" stroke-width="2" stroke-linecap="round" />

          <!-- Canelas inferiores (Lowers com perfil Step-Cast) -->
          ${renderCelTube(midX - 1, midY - 2, frontWheel.x, frontWheel.y, 24, isKashima ? 13 : 16, lowerColor, { strokeWidth: 2.4 })}

          <!-- Retentor preto (Dust Wiper Seal) -->
          <rect x="${midX - 13}" y="${midY - 5}" width="26" height="9" rx="3" fill="#090d16" stroke="#475569" stroke-width="1.4" />

          <!-- Grafismo lateral da suspensão -->
          <g transform="translate(${labelX.toFixed(1)}, ${labelY.toFixed(1)}) rotate(${legAngle.toFixed(1)}) ${textFlip}">
            <text x="0" y="3.5" text-anchor="middle" fill="${isKashima ? '#fbbf24' : '#f8fafc'}" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="9.5" letter-spacing="1.6">
              ${forkBrand}
            </text>
          </g>

          <!-- Eixo passante dianteiro -->
          <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="9" fill="#0f172a" stroke="#cbd5e1" stroke-width="2" />
          <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="3.5" fill="${isKashima ? '#fbbf24' : '#38bdf8'}" />
        </g>
      `;
    }

    // 2) Pinarello ONDA Wave Fork (curva em S dupla inconfundível)
    if (style === 'onda_wave') {
      const c1x = headBottom.x + (frontWheel.x - headBottom.x) * 0.35 + 14;
      const c1y = headBottom.y + (frontWheel.y - headBottom.y) * 0.35 - 6;
      const c2x = headBottom.x + (frontWheel.x - headBottom.x) * 0.72 - 14;
      const c2y = headBottom.y + (frontWheel.y - headBottom.y) * 0.72 + 8;
      const wavePath = `M ${headBottom.x + 2} ${headBottom.y + 2} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${frontWheel.x} ${frontWheel.y}`;
      return `
        <g class="${partClass('garfo')}" ${partAttr('garfo')}>
          <path d="${wavePath}" fill="none" stroke="#090d16" stroke-width="21" stroke-linecap="round" />
          <path d="${wavePath}" fill="none" stroke="${forkColor}" stroke-width="15.5" stroke-linecap="round" />
          <path d="${wavePath}" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="3.5" stroke-linecap="round" />
          <!-- Aleta aero ForkFlap na ponta inferior -->
          <polygon points="${frontWheel.x - 8},${frontWheel.y - 4} ${frontWheel.x - 16},${frontWheel.y + 8} ${frontWheel.x + 4},${frontWheel.y + 8}" fill="${forkColor}" stroke="#090d16" stroke-width="1.8" />
          <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="8" fill="#0f172a" stroke="#cbd5e1" stroke-width="2" />
        </g>
      `;
    }

    // 3) Cervélo Bayonet V-Aero Integrated (lâmina profunda + extensão frontal no head tube)
    if (style === 'aero_bayonet') {
      return `
        <g class="${partClass('garfo')}" ${partAttr('garfo')}>
          ${renderCelTube(headTop.x + 9, headTop.y, headBottom.x + 9, headBottom.y + 6, 11, 16, forkColor, { strokeWidth: 2.2 })}
          ${renderCelTube(headBottom.x + 2, headBottom.y, frontWheel.x, frontWheel.y, 28, 13, forkColor, { strokeWidth: 2.5 })}
          <line x1="${headBottom.x + 12}" y1="${headBottom.y + 24}" x2="${frontWheel.x - 6}" y2="${frontWheel.y - 20}" stroke="${decalColor}" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="8.5" fill="#0f172a" stroke="#fbbf24" stroke-width="2" />
        </g>
      `;
    }

    // 4) Columbus Futura Curved Classic (curva J suave)
    if (style === 'curved_classic') {
      const qx = headBottom.x + (frontWheel.x - headBottom.x) * 0.42 - 10;
      const qy = headBottom.y + (frontWheel.y - headBottom.y) * 0.65;
      const jPath = `M ${headBottom.x + 2} ${headBottom.y + 2} Q ${qx} ${qy}, ${frontWheel.x} ${frontWheel.y}`;
      return `
        <g class="${partClass('garfo')}" ${partAttr('garfo')}>
          <path d="${jPath}" fill="none" stroke="#090d16" stroke-width="20" stroke-linecap="round" />
          <path d="${jPath}" fill="none" stroke="${forkColor}" stroke-width="14.5" stroke-linecap="round" />
          <path d="${jPath}" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="3" stroke-linecap="round" />
          <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="8.5" fill="#cbd5e1" stroke="#090d16" stroke-width="2" />
        </g>
      `;
    }

    // 5) ENVE Aero / Adventure 3-Bolt / Ritchey Gravel / City Alloy Straight Blade
    const topWidth = style === 'aero_blade' ? 25 : style === 'gravel_3bolt' ? 22 : 19;
    const is3Bolt = style === 'gravel_3bolt' || style === 'gravel';
    let boltsSvg = '';
    if (is3Bolt) {
      [0.34, 0.5, 0.66].forEach((t) => {
        const bx = headBottom.x + (frontWheel.x - headBottom.x) * t + 3;
        const by = headBottom.y + (frontWheel.y - headBottom.y) * t;
        boltsSvg += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.2" fill="#e2e8f0" stroke="#090d16" stroke-width="1.3" />`;
      });
    }

    return `
      <g class="${partClass('garfo')}" ${partAttr('garfo')}>
        ${renderCelTube(headBottom.x, headBottom.y, frontWheel.x, frontWheel.y, topWidth, 12, forkColor, { strokeWidth: 2.4 })}
        <line x1="${headBottom.x + 9}" y1="${headBottom.y + 24}" x2="${frontWheel.x - 9}" y2="${frontWheel.y - 24}"
              stroke="${decalColor}" stroke-width="3" stroke-linecap="round" opacity="0.85" />
        ${boltsSvg}
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="8.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2" />
      </g>
    `;
  }

  // CAMADA: OVERLAY DE COTAS REAIS (BLUEPRINT DE ENGENHARIA VINDO DO ETL)
  function renderGeometryBlueprintOverlay() {
    if (!showGeometryOverlay) return '';
    const textFlip = isFlippedLeftSide ? 'scale(-1, 1)' : '';
    const stackMidY = (bb.y + headTop.y) / 2;
    const reachMidX = (bb.x + headTop.x) / 2;
    const wbY = Math.max(bb.y, rearWheel.y) + (hasPart('rodas') ? 136 : 92);
    const wbMidX = (rearWheel.x + frontWheel.x) / 2;

    const forkDimSvg = hasPart('garfo')
      ? `
        <line x1="${headBottom.x + 28}" y1="${headBottom.y}" x2="${frontWheel.x + 28}" y2="${frontWheel.y}" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 3" />
        <g transform="translate(${((headBottom.x + frontWheel.x) / 2 + 54).toFixed(1)}, ${((headBottom.y + frontWheel.y) / 2).toFixed(1)}) ${textFlip}">
          <rect x="-46" y="-12" width="92" height="24" rx="5" fill="rgba(11,15,24,0.88)" stroke="#f59e0b" stroke-width="1.2" />
          <text x="0" y="-1" text-anchor="middle" fill="#fde68a" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="8.5">ATC ${Math.round(fkg.axleToCrownMm)}mm</text>
          <text x="0" y="9" text-anchor="middle" fill="#f59e0b" font-family="'Chakra Petch', sans-serif" font-weight="600" font-size="8">RAKE ${Math.round(fkg.rakeMm)}mm${fkg.travelMm > 0 ? ' • ' + Math.round(fkg.travelMm) + 'mm' : ''}</text>
        </g>
      `
      : '';

    return `
      <g class="geo-blueprint-layer" pointer-events="none" opacity="0.94">
        <!-- Linha Vertical STACK -->
        <line x1="${bb.x}" y1="${bb.y}" x2="${bb.x}" y2="${headTop.y}" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="5 4" />
        <g transform="translate(${bb.x - 42}, ${stackMidY.toFixed(1)}) ${textFlip}">
          <rect x="-34" y="-10" width="68" height="19" rx="4" fill="rgba(11,15,24,0.88)" stroke="#38bdf8" stroke-width="1.1" />
          <text x="0" y="3" text-anchor="middle" fill="#bae6fd" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="9">STACK ${Math.round(fg.stackMm)}</text>
        </g>

        <!-- Linha Horizontal REACH -->
        <line x1="${bb.x}" y1="${headTop.y}" x2="${headTop.x}" y2="${headTop.y}" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="5 4" />
        <g transform="translate(${reachMidX.toFixed(1)}, ${(headTop.y - 16).toFixed(1)}) ${textFlip}">
          <rect x="-36" y="-10" width="72" height="19" rx="4" fill="rgba(11,15,24,0.88)" stroke="#38bdf8" stroke-width="1.1" />
          <text x="0" y="3" text-anchor="middle" fill="#bae6fd" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="9">REACH ${Math.round(fg.reachMm)}</text>
        </g>

        <!-- Ângulo HTA (Head Tube Angle) -->
        <g transform="translate(${(headBottom.x + 34).toFixed(1)}, ${(headTop.y + 8).toFixed(1)}) ${textFlip}">
          <rect x="-28" y="-9" width="56" height="18" rx="4" fill="rgba(11,15,24,0.88)" stroke="#10b981" stroke-width="1.1" />
          <text x="0" y="3" text-anchor="middle" fill="#a7f3d0" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="8.8">HTA ${fg.headTubeAngle}°</text>
        </g>

        <!-- Chainstay -->
        <g transform="translate(${((rearWheel.x + bb.x) / 2).toFixed(1)}, ${(bb.y + 24).toFixed(1)}) ${textFlip}">
          <rect x="-30" y="-9" width="60" height="17" rx="4" fill="rgba(11,15,24,0.85)" stroke="rgba(56,189,248,0.6)" stroke-width="1" />
          <text x="0" y="3" text-anchor="middle" fill="#94a3b8" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="8.2">CS ${Math.round(fg.chainstayMm)}mm</text>
        </g>

        <!-- Cotas do Garfo (ATC / Rake / Travel) -->
        ${forkDimSvg}

        <!-- Linha Inferior WHEELBASE (Entre-eixos real) -->
        <line x1="${rearWheel.x}" y1="${wbY}" x2="${frontWheel.x}" y2="${wbY}" stroke="rgba(56,189,248,0.65)" stroke-width="1.3" stroke-dasharray="6 4" />
        <g transform="translate(${wbMidX.toFixed(1)}, ${wbY}) ${textFlip}">
          <rect x="-56" y="-9" width="112" height="18" rx="4" fill="rgba(11,15,24,0.9)" stroke="#38bdf8" stroke-width="1" />
          <text x="0" y="3" text-anchor="middle" fill="#38bdf8" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="8.8">WHEELBASE ${Math.round(fg.wheelbaseMm)}mm</text>
        </g>

        <!-- MARCADORES VISUAIS DE ÂNCORAS (ANCHOR POINTS ENGINE) -->
        ${[
          { key: 'rearAxle', pt: rearWheel, color: '#38bdf8' },
          { key: 'BB', pt: bb, color: '#f59e0b' },
          { key: 'seatClamp', pt: seatCluster, color: '#10b981' },
          { key: 'headTop', pt: headTop, color: '#a855f7' },
          { key: 'headBottom', pt: headBottom, color: '#f43f5e' },
          ...(hasPart('garfo') ? [{ key: 'frontAxle', pt: frontWheel, color: '#fbbf24' }] : [])
        ]
          .map(
            (a) => `
          <g transform="translate(${a.pt.x.toFixed(1)}, ${a.pt.y.toFixed(1)})">
            <circle cx="0" cy="0" r="5.5" fill="rgba(9,13,22,0.8)" stroke="${a.color}" stroke-width="1.6" />
            <circle cx="0" cy="0" r="2" fill="${a.color}" />
            <line x1="-8" y1="0" x2="8" y2="0" stroke="${a.color}" stroke-width="1" opacity="0.7" />
            <line x1="0" y1="-8" x2="0" y2="8" stroke="${a.color}" stroke-width="1" opacity="0.7" />
          </g>
        `
          )
          .join('')}

        <!-- Badge do Motor de Renderização (Sprite HD + Anchors vs Vetor Pro) -->
        ${(() => {
          const activeHdCount = [
            frameSpriteLayout,
            hasPart('garfo') && forkSpriteLayout,
            hasPart('guidao') && barData && barData.sprite,
            hasPart('rodas') && wheelData && wheelData.sprite,
            hasPart('selim') && saddleData && saddleData.sprite,
            hasPart('transmissao') && driveData && driveData.sprite,
            hasPart('freios') && brakeData && brakeData.sprite,
            hasPart('pedais') && pedalData && pedalData.sprite
          ].filter(Boolean).length;
          const installedCount = PART_CATEGORIES.filter((c) => hasPart(c.id)).length;
          const isHd = activeHdCount > 0;
          return `
            <g transform="translate(128, 28) ${textFlip}">
              <rect x="-112" y="-12" width="224" height="22" rx="6" fill="rgba(9,13,22,0.88)" stroke="${isHd ? '#10b981' : '#38bdf8'}" stroke-width="1.2" />
              <text x="0" y="3" text-anchor="middle" fill="${isHd ? '#6ee7b7' : '#bae6fd'}" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="8.4">
                ${isHd ? `🖼️ SPRITES HD (${activeHdCount}/${installedCount} PEÇAS) • ÂNCORAS` : '🎨 VETOR CARTOON PRO • GEO REAL'}
              </text>
            </g>
          `;
        })()}
      </g>
    `;
  }

  // CAMADA: FREIOS INDEPENDENTE (SPRITE HD DISCO ICE-TECH OU VETOR CALIPER)
  function renderBrakes(opacity = 1) {
    if (!hasPart('freios')) return '';
    const style = brakeData.brakeStyle || 'disc_hydro';

    if (style === 'caliper') {
      const frontBrakeX = headBottom.x + 14;
      const frontBrakeY = headBottom.y + 20;
      const rearBrakeX = rearWheel.x + (seatStayJoin.x - rearWheel.x) * 0.72;
      const rearBrakeY = rearWheel.y + (seatStayJoin.y - rearWheel.y) * 0.72;
      return `
        <g class="${partClass('freios')}" ${partAttr('freios')} opacity="${opacity}">
          <rect x="${frontBrakeX - 9}" y="${frontBrakeY - 7}" width="20" height="16" rx="4" fill="${brakeAccent}" stroke="#0f172a" stroke-width="2" />
          <rect x="${frontBrakeX - 4}" y="${frontBrakeY + 6}" width="10" height="6" rx="2" fill="#0f172a" />
          <rect x="${rearBrakeX - 10}" y="${rearBrakeY - 8}" width="20" height="16" rx="4" fill="${brakeAccent}" stroke="#0f172a" stroke-width="2" />
          <rect x="${rearBrakeX - 5}" y="${rearBrakeY + 5}" width="10" height="6" rx="2" fill="#0f172a" />
        </g>
      `;
    }

    const brakeSprite = brakeData && brakeData.sprite && brakeData.sprite.url && brakeData.sprite.anchors ? brakeData.sprite : null;
    if (brakeSprite) {
      const ac = brakeSprite.anchors.axleCenter || { x: 0.5, y: 0.5 };
      const diamMm = Number((brakeSprite.scaleRef && brakeSprite.scaleRef.outerDiameterMm) || 160);
      const drawSize = Math.max(58, Math.min(76, diamMm * PX_PER_MM));
      const rx = rearWheel.x - ac.x * drawSize;
      const ry = rearWheel.y - ac.y * drawSize;
      const fx = frontWheel.x - ac.x * drawSize;
      const fy = frontWheel.y - ac.y * drawSize;
      return `
        <g class="${partClass('freios')} sprite-hd-layer" ${partAttr('freios')} opacity="${opacity}">
          <image href="${brakeSprite.url}" x="${rx.toFixed(2)}" y="${ry.toFixed(2)}" width="${drawSize.toFixed(2)}" height="${drawSize.toFixed(2)}" preserveAspectRatio="none" />
          <rect x="${(rearWheel.x - 10).toFixed(1)}" y="${(rearWheel.y - drawSize * 0.52).toFixed(1)}" width="19" height="13" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6" />
          <image href="${brakeSprite.url}" x="${fx.toFixed(2)}" y="${fy.toFixed(2)}" width="${drawSize.toFixed(2)}" height="${drawSize.toFixed(2)}" preserveAspectRatio="none" />
          <rect x="${(frontWheel.x - drawSize * 0.55).toFixed(1)}" y="${(frontWheel.y - 18).toFixed(1)}" width="18" height="14" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6" />
        </g>
      `;
    }

    const rotorDash = style === 'disc_hydro' ? '6 3' : '4 4';
    return `
      <g class="${partClass('freios')}" ${partAttr('freios')} opacity="${opacity}">
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="29" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-dasharray="${rotorDash}" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="18" fill="none" stroke="#64748b" stroke-width="2.2" />
        <rect x="${rearWheel.x - 10}" y="${rearWheel.y - 36}" width="18" height="13" rx="3" fill="${brakeAccent}" stroke="#0f172a" stroke-width="1.8" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="29" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-dasharray="${rotorDash}" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="18" fill="none" stroke="#64748b" stroke-width="2.2" />
        <rect x="${frontWheel.x - 34}" y="${frontWheel.y - 20}" width="17" height="14" rx="3" fill="${brakeAccent}" stroke="#0f172a" stroke-width="1.8" />
      </g>
    `;
  }

  // CAMADA: GRUPO (SPRITE HD PEDIVELA ANCORADO NO BB + CORRENTE DINÂMICA + CASSETE)
  const gearing = driveData.gearing || '2x_road';
  const cassetteRadius = gearing === '1x_mullet' ? 34 : 25;
  const chainringRadius = gearing === '2x_road' ? 35 : 30;
  const driveSprite = driveData && driveData.sprite && driveData.sprite.url && driveData.sprite.anchors ? driveData.sprite : null;
  let crankSpriteLayout = null;
  let crankEnd = { x: bb.x + 34, y: bb.y + 44 };

  if (driveSprite && driveSprite.anchors.bbCenter && driveSprite.anchors.pedalSpindle) {
    const dW = Number(driveSprite.width || 600);
    const dH = Number(driveSprite.height || 600);
    const bbPx = { x: driveSprite.anchors.bbCenter.x * dW, y: driveSprite.anchors.bbCenter.y * dH };
    const pedPx = { x: driveSprite.anchors.pedalSpindle.x * dW, y: driveSprite.anchors.pedalSpindle.y * dH };
    const distPx = Math.max(20, Math.hypot(pedPx.x - bbPx.x, pedPx.y - bbPx.y));
    const crankLenMm = Number((driveSprite.scaleRef && driveSprite.scaleRef.realDistanceMm) || 172.5);
    const crankScale = (crankLenMm * PX_PER_MM) / distPx;
    crankSpriteLayout = {
      url: driveSprite.url,
      x: bb.x - bbPx.x * crankScale,
      y: bb.y - bbPx.y * crankScale,
      width: dW * crankScale,
      height: dH * crankScale
    };
    crankEnd = {
      x: bb.x + (pedPx.x - bbPx.x) * crankScale,
      y: bb.y + (pedPx.y - bbPx.y) * crankScale
    };
  }

  function renderDrivetrain(opacity = 1) {
    if (!hasPart('transmissao')) return '';
    const stemEnd = { x: headTop.x + 34, y: headTop.y - 24 };
    const barStyle = barData.style || 'drop';
    const hasBarSprite = Boolean(barData && barData.sprite && barData.sprite.url);
    const stiLeverHtml =
      hasPart('guidao') && !hasBarSprite
        ? barStyle === 'flat'
          ? `<rect x="${stemEnd.x + 15}" y="${stemEnd.y - 10}" width="16" height="8" rx="2" fill="${driveAccent}" stroke="#0f172a" stroke-width="1.4" />`
          : `<path d="M ${stemEnd.x + 42} ${stemEnd.y + 6} L ${stemEnd.x + 49} ${stemEnd.y + 34} L ${stemEnd.x + 43} ${stemEnd.y + 34} Z" fill="${driveAccent}" stroke="#0f172a" stroke-width="1.4" />`
        : '';

    const crankVisualHtml = crankSpriteLayout
      ? `<image href="${crankSpriteLayout.url}" x="${crankSpriteLayout.x.toFixed(2)}" y="${crankSpriteLayout.y.toFixed(2)}" width="${crankSpriteLayout.width.toFixed(2)}" height="${crankSpriteLayout.height.toFixed(2)}" preserveAspectRatio="none" filter="url(#spriteStudioShadow)" />`
      : `
        <circle cx="${bb.x}" cy="${bb.y}" r="${chainringRadius}" fill="#0f172a" stroke="${driveAccent}" stroke-width="4" stroke-dasharray="8 3" />
        ${
          gearing === '1x_urban'
            ? `<circle cx="${bb.x}" cy="${bb.y}" r="${chainringRadius + 5}" fill="none" stroke="#334155" stroke-width="4" />`
            : `<circle cx="${bb.x}" cy="${bb.y}" r="${chainringRadius - 9}" fill="none" stroke="#64748b" stroke-width="2" />`
        }
        <circle cx="${bb.x}" cy="${bb.y}" r="9" fill="${driveAccent}" />
        <line x1="${bb.x}" y1="${bb.y}" x2="${crankEnd.x}" y2="${crankEnd.y}" stroke="#0f172a" stroke-width="9.5" stroke-linecap="round" />
        <line x1="${bb.x}" y1="${bb.y}" x2="${crankEnd.x}" y2="${crankEnd.y}" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
      `;

    return `
      <g class="${partClass('transmissao')}" ${partAttr('transmissao')} opacity="${opacity}">
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${cassetteRadius}" fill="#334155" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 2" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${cassetteRadius * 0.65}" fill="#1e293b" stroke="#cbd5e1" stroke-width="2" />
        <path d="M ${rearWheel.x} ${rearWheel.y + 8} L ${rearWheel.x + 12} ${rearWheel.y + 44} L ${rearWheel.x - 4} ${rearWheel.y + 52} Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2" />
        <circle cx="${rearWheel.x + 8}" cy="${rearWheel.y + 44}" r="6" fill="#475569" stroke="#cbd5e1" stroke-width="1.5" />
        <line x1="${rearWheel.x}" y1="${rearWheel.y - cassetteRadius + 2}" x2="${bb.x}" y2="${bb.y - chainringRadius + 2}" stroke="#cbd5e1" stroke-width="3.5" stroke-dasharray="5 2" />
        <line x1="${rearWheel.x + 8}" y1="${rearWheel.y + 46}" x2="${bb.x}" y2="${bb.y + chainringRadius - 2}" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="5 2" />
        ${crankVisualHtml}
        ${stiLeverHtml}
      </g>
    `;
  }

  // CAMADA: PEDAIS INDEPENDENTE (SPRITE HD ANCORADO NA PONTA DO PEDIVELA)
  function renderPedals(opacity = 1) {
    if (!hasPart('pedais')) return '';
    const px = crankEnd.x;
    const py = crankEnd.y;
    const pedalSprite = pedalData && pedalData.sprite && pedalData.sprite.url && pedalData.sprite.anchors ? pedalData.sprite : null;
    if (pedalSprite) {
      const mnt = pedalSprite.anchors.spindleMount || { x: 0.5, y: 0.5 };
      const widthMm = Number((pedalSprite.scaleRef && pedalSprite.scaleRef.widthMm) || 96);
      const drawW = Math.max(36, Math.min(48, widthMm * PX_PER_MM));
      const aspect = Number(pedalSprite.height || 1) / Math.max(1, Number(pedalSprite.width || 1));
      const drawH = drawW * aspect;
      const ix = px - mnt.x * drawW;
      const iy = py - mnt.y * drawH;
      return `
        <g class="${partClass('pedais')} sprite-hd-layer" ${partAttr('pedais')} opacity="${opacity}">
          <image href="${pedalSprite.url}" x="${ix.toFixed(2)}" y="${iy.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(2)}" preserveAspectRatio="none" />
        </g>
      `;
    }

    const style = pedalData.pedalStyle || 'road_clip';
    let pedalSvg = '';
    if (style === 'flat_platform') {
      pedalSvg = `
        <rect x="${px - 17}" y="${py - 5}" width="34" height="11" rx="3" fill="${pedalColor}" stroke="#0f172a" stroke-width="2" />
        <line x1="${px - 12}" y1="${py - 7}" x2="${px - 12}" y2="${py - 5}" stroke="#e2e8f0" stroke-width="2" />
        <line x1="${px}" y1="${py - 7}" x2="${px}" y2="${py - 5}" stroke="#e2e8f0" stroke-width="2" />
        <line x1="${px + 12}" y1="${py - 7}" x2="${px + 12}" y2="${py - 5}" stroke="#e2e8f0" stroke-width="2" />
        <circle cx="${px}" cy="${py + 0.5}" r="3" fill="#f59e0b" />
      `;
    } else if (style === 'spd_clip') {
      pedalSvg = `
        <rect x="${px - 13}" y="${py - 6}" width="26" height="12" rx="5" fill="${pedalColor}" stroke="#0f172a" stroke-width="2" />
        <rect x="${px - 6}" y="${py - 3}" width="12" height="6" rx="2" fill="#e2e8f0" />
        <circle cx="${px}" cy="${py}" r="2.5" fill="#0f172a" />
      `;
    } else {
      pedalSvg = `
        <path d="M ${px - 15} ${py - 3} L ${px + 17} ${py - 5} L ${px + 14} ${py + 5} L ${px - 12} ${py + 4} Z" fill="${pedalColor}" stroke="#0f172a" stroke-width="2" />
        <line x1="${px - 8}" y1="${py - 1}" x2="${px + 10}" y2="${py - 1}" stroke="#f59e0b" stroke-width="2.2" />
      `;
    }

    return `
      <g class="${partClass('pedais')}" ${partAttr('pedais')} opacity="${opacity}">
        ${pedalSvg}
      </g>
    `;
  }

  // CAMADA: GUIDÃO & COCKPIT (SPRITE HD ANCORADO NO HEAD TOP)
  function renderHandlebar() {
    if (!hasPart('guidao')) return '';
    const barSprite = barData && barData.sprite && barData.sprite.url && barData.sprite.anchors ? barData.sprite : null;
    if (barSprite) {
      const clamp = barSprite.anchors.stemClamp || { x: 0.08, y: 0.4 };
      const widthMm = Number((barSprite.scaleRef && barSprite.scaleRef.widthMm) || 260);
      const drawW = Math.max(82, Math.min(126, widthMm * PX_PER_MM));
      const aspect = Number(barSprite.height || 1) / Math.max(1, Number(barSprite.width || 1));
      const drawH = drawW * aspect;
      const mountPt = { x: headTop.x - 2, y: headTop.y - 12 };
      const ix = mountPt.x - clamp.x * drawW;
      const iy = mountPt.y - clamp.y * drawH;
      return `
        <g class="${partClass('guidao')} sprite-hd-layer" ${partAttr('guidao')} filter="url(#spriteStudioShadow)">
          <line x1="${headTop.x.toFixed(1)}" y1="${(headTop.y + 2).toFixed(1)}" x2="${mountPt.x.toFixed(1)}" y2="${mountPt.y.toFixed(1)}" stroke="#1e293b" stroke-width="11" stroke-linecap="round" />
          <image href="${barSprite.url}" x="${ix.toFixed(2)}" y="${iy.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(2)}" preserveAspectRatio="none" />
        </g>
      `;
    }

    const stemStart = { x: headTop.x - 4, y: headTop.y - 18 };
    const stemEnd = { x: headTop.x + 34, y: headTop.y - 24 };
    const barStyle = barData.style || 'drop';

    let barPath = '';
    let hoodExtra = '';

    if (barStyle === 'drop') {
      barPath = `M ${stemEnd.x} ${stemEnd.y}
                 C ${stemEnd.x + 42} ${stemEnd.y}, ${stemEnd.x + 48} ${stemEnd.y + 58}, ${stemEnd.x + 6} ${stemEnd.y + 62}`;
      hoodExtra = `<path d="M ${stemEnd.x + 28} ${stemEnd.y + 4} L ${stemEnd.x + 42} ${stemEnd.y - 14} L ${stemEnd.x + 48} ${stemEnd.y + 12} Z" fill="${barColor}" stroke="#334155" stroke-width="1.5" />`;
    } else if (barStyle === 'flare') {
      barPath = `M ${stemEnd.x} ${stemEnd.y}
                 C ${stemEnd.x + 45} ${stemEnd.y - 2}, ${stemEnd.x + 56} ${stemEnd.y + 48}, ${stemEnd.x + 18} ${stemEnd.y + 56}`;
      hoodExtra = `<path d="M ${stemEnd.x + 30} ${stemEnd.y + 2} L ${stemEnd.x + 45} ${stemEnd.y - 15} L ${stemEnd.x + 50} ${stemEnd.y + 10} Z" fill="${barColor}" stroke="#334155" stroke-width="1.5" />`;
    } else if (barStyle === 'flat') {
      barPath = `M ${stemEnd.x - 6} ${stemEnd.y}
                 Q ${stemEnd.x + 10} ${stemEnd.y - 18}, ${stemEnd.x + 28} ${stemEnd.y - 16}`;
      hoodExtra = `
        <rect x="${stemEnd.x + 12}" y="${stemEnd.y - 22}" width="26" height="11" rx="5" fill="${barColor}" stroke="#0f172a" stroke-width="1.5" />
        <line x1="${stemEnd.x + 24}" y1="${stemEnd.y - 11}" x2="${stemEnd.x + 36}" y2="${stemEnd.y - 2}" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" />
      `;
    } else {
      barPath = `M ${stemEnd.x} ${stemEnd.y}
                 L ${stemEnd.x + 36} ${stemEnd.y + 2}
                 Q ${stemEnd.x + 54} ${stemEnd.y - 4}, ${stemEnd.x + 58} ${stemEnd.y - 22}`;
    }

    return `
      <g class="${partClass('guidao')}" ${partAttr('guidao')}>
        <line x1="${headTop.x}" y1="${headTop.y}" x2="${stemStart.x}" y2="${stemStart.y}" stroke="#1e293b" stroke-width="11" stroke-linecap="round" />
        <line x1="${stemStart.x}" y1="${stemStart.y}" x2="${stemEnd.x}" y2="${stemEnd.y}" stroke="#0f172a" stroke-width="12" stroke-linecap="round" />
        <path d="${barPath}" fill="none" stroke="#1e293b" stroke-width="12" stroke-linecap="round" />
        <path d="${barPath}" fill="none" stroke="${barColor}" stroke-width="9" stroke-linecap="round" stroke-dasharray="12 2" />
        ${hoodExtra}
      </g>
    `;
  }

  // CAMADA: SELIM & CANOTE (SPRITE HD ANCORADO NO SEAT CLAMP + SANDWICH LAYERING)
  function renderSaddle() {
    if (!hasPart('selim')) return '';
    const saddleSprite = saddleData && saddleData.sprite && saddleData.sprite.url && saddleData.sprite.anchors ? saddleData.sprite : null;
    if (saddleSprite) {
      const ins = saddleSprite.anchors.postInsert || { x: 0.625, y: 0.835 };
      const widthMm = Number((saddleSprite.scaleRef && saddleSprite.scaleRef.widthMm) || 272);
      const drawW = Math.max(102, Math.min(128, widthMm * PX_PER_MM));
      const aspect = Number(saddleSprite.height || 1) / Math.max(1, Number(saddleSprite.width || 1));
      const drawH = drawW * aspect;
      const ix = seatCluster.x - ins.x * drawW;
      const iy = seatCluster.y - ins.y * drawH;
      return `
        <g class="${partClass('selim')} sprite-hd-layer" ${partAttr('selim')} filter="url(#spriteStudioShadow)">
          <image href="${saddleSprite.url}" x="${ix.toFixed(2)}" y="${iy.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(2)}" preserveAspectRatio="none" />
        </g>
      `;
    }

    const postTop = { x: seatCluster.x - 18, y: seatCluster.y - 52 };
    const shape = saddleData.shape || 'racing';
    let saddlePath = '';
    let rivets = '';

    if (shape === 'racing') {
      saddlePath = `M ${postTop.x - 42} ${postTop.y - 6}
                    Q ${postTop.x - 10} ${postTop.y - 14}, ${postTop.x + 42} ${postTop.y - 2}
                    Q ${postTop.x + 12} ${postTop.y + 6}, ${postTop.x - 36} ${postTop.y + 6} Z`;
    } else if (shape === 'comfort') {
      saddlePath = `M ${postTop.x - 46} ${postTop.y - 12}
                    Q ${postTop.x - 8} ${postTop.y - 18}, ${postTop.x + 40} ${postTop.y - 3}
                    Q ${postTop.x + 10} ${postTop.y + 12}, ${postTop.x - 40} ${postTop.y + 10} Z`;
    } else {
      saddlePath = `M ${postTop.x - 45} ${postTop.y - 10}
                    C ${postTop.x - 15} ${postTop.y - 16}, ${postTop.x + 25} ${postTop.y - 8}, ${postTop.x + 42} ${postTop.y - 2}
                    L ${postTop.x + 36} ${postTop.y + 9}
                    L ${postTop.x - 42} ${postTop.y + 9} Z`;
      rivets = `
        <circle cx="${postTop.x - 35}" cy="${postTop.y}" r="2.2" fill="#fbbf24" />
        <circle cx="${postTop.x - 31}" cy="${postTop.y + 4}" r="2.2" fill="#fbbf24" />
        <circle cx="${postTop.x + 32}" cy="${postTop.y + 2}" r="2.2" fill="#fbbf24" />
      `;
    }

    return `
      <g class="${partClass('selim')}" ${partAttr('selim')}>
        <line x1="${seatCluster.x}" y1="${seatCluster.y}" x2="${postTop.x}" y2="${postTop.y}" stroke="#1e293b" stroke-width="12" stroke-linecap="round" />
        <line x1="${postTop.x - 20}" y1="${postTop.y + 4}" x2="${postTop.x + 18}" y2="${postTop.y + 4}" stroke="#94a3b8" stroke-width="3" />
        <path d="${saddlePath}" fill="${saddleColor}" stroke="#0f172a" stroke-width="2" />
        ${rivets}
      </g>
    `;
  }

  return `
    <svg viewBox="0 0 880 500" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kashimaGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#b45309" />
          <stop offset="35%" stop-color="#fbbf24" />
          <stop offset="65%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#92400e" />
        </linearGradient>
        <filter id="spriteStudioShadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#000000" flood-opacity="0.42" />
        </filter>
      </defs>

      <!-- PISO / SOMBRA OU CAVALETE MINIMALISTA -->
      ${renderWorkshopStand()}

      <!-- CAMADA DE FUNDO (LADO OPOSTO) -->
      ${isFlippedLeftSide ? renderDrivetrain(0.32) : renderBrakes(0.55)}

      <!-- CAMADA: RODAS & PNEUS -->
      ${renderWheelsAndTires()}

      <!-- SANDWICH LAYERING: QUANDO EM SPRITE HD, GARFO E CANOTE ENTRAM POR TRÁS DO QUADRO -->
      ${forkSpriteLayout ? renderFork() : ''}
      ${frameSpriteLayout ? renderSaddle() : ''}

      <!-- CAMADA 1: QUADRO (SPRITE PNG HD OU CARTOON PRO COM GEOMETRIA REAL) -->
      ${renderRealCartoonFrame()}

      <!-- CAMADA 2: GARFO VETORIAL (FALLBACK QUANDO SEM SPRITE HD) -->
      ${!forkSpriteLayout ? renderFork() : ''}

      <!-- CAMADA: SELIM (QUANDO QUADRO VETORIAL) & GUIDÃO -->
      ${!frameSpriteLayout ? renderSaddle() : ''}
      ${renderHandlebar()}

      <!-- CAMADA EM PRIMEIRO PLANO: TRANSMISSÃO + PEDAIS OU FREIOS -->
      ${isFlippedLeftSide ? renderBrakes(1) : renderDrivetrain(1)}
      ${renderPedals(isFlippedLeftSide ? 0.55 : 1)}

      <!-- OVERLAY DE ENGENHARIA: COTAS REAIS & ÂNCORAS (ETL GOLD) -->
      ${renderGeometryBlueprintOverlay()}
    </svg>
  `;
}

// ============================================================================
// MONTAGEM GUIADA MINIMALISTA (DO ZERO: 1. QUADRO -> ... -> 8. PEDAIS)
// ============================================================================
function syncBikeTypeFromSelectedFrame() {
  const frameOpt = getOptionData('quadro', state.build.quadro.option);
  if (frameOpt && frameOpt.geometryType && BIKE_TYPE_PRESETS[frameOpt.geometryType]) {
    state.bikeType = frameOpt.geometryType;
  }
}

function startGuidedWorkshopFromScratch() {
  state.bikeType = 'estrada';
  state.presetModelIndex = 0;
  state.workshopMode = 'wizard';
  state.wizardStep = 0;
  state.installedParts = createInstalledPartsMap(false);
  state.lastInstalledPart = 'quadro';
  state.selectedCategory = PART_CATEGORIES[0].id;
  state.rotationDeg = 0;
  state.build = JSON.parse(JSON.stringify(BIKE_TYPE_PRESETS.estrada.models[0].build));
  syncBikeTypeFromSelectedFrame();

  const slider = document.getElementById('rotation-slider');
  if (slider) slider.value = 0;

  switchScreen('workshop-screen');
  resetCamera();
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
  playSfx('install');
}

function goToWizardStep(stepIdx) {
  const clampedIdx = Math.max(0, Math.min(PART_CATEGORIES.length - 1, stepIdx));
  const targetCat = PART_CATEGORIES[clampedIdx];
  const wasInstalled = Boolean(state.installedParts[targetCat.id]);

  // Garante que todos os passos até o selecionado fiquem montados na bike
  for (let i = 0; i <= clampedIdx; i++) {
    state.installedParts[PART_CATEGORIES[i].id] = true;
  }

  state.workshopMode = 'wizard';
  state.wizardStep = clampedIdx;
  state.selectedCategory = targetCat.id;
  state.lastInstalledPart = !wasInstalled ? targetCat.id : null;

  // Giro cinematográfico automático no passo de Freios a Disco (180°) e retorno nos Pedais (0°)
  if (targetCat.id === 'freios') {
    const brakeOpt = getOptionData('freios', state.build.freios.option);
    if (brakeOpt && brakeOpt.brakeStyle !== 'caliper' && state.rotationDeg < 90) {
      state.rotationDeg = 180;
      const slider = document.getElementById('rotation-slider');
      if (slider) slider.value = 180;
    }
  } else if (targetCat.id === 'pedais' && state.rotationDeg > 90) {
    state.rotationDeg = 0;
    const slider = document.getElementById('rotation-slider');
    if (slider) slider.value = 0;
  }

  playSfx(wasInstalled ? 'nav' : 'install');
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();

  if (state.autoFocusPart && targetCat.focus) {
    const flipSign = state.rotationDeg > 90 ? -1 : 1;
    state.zoom = targetCat.focus.zoom;
    state.panX = targetCat.focus.panX * flipSign;
    state.panY = targetCat.focus.panY;
    applyCameraTransform();
  }
}

function nextWizardStep() {
  if (state.wizardStep < PART_CATEGORIES.length - 1) {
    goToWizardStep(state.wizardStep + 1);
  } else {
    // Último passo concluído: todas as 8 peças montadas -> abre resumo / visão livre
    state.installedParts = createInstalledPartsMap(true);
    state.lastInstalledPart = null;
    resetCamera();
    openSummaryModal();
  }
}

function prevWizardStep() {
  if (state.wizardStep > 0) {
    goToWizardStep(state.wizardStep - 1);
  }
}

function renderWizardStepper() {
  const bar = document.getElementById('wizard-stepper-bar');
  if (!bar) return;

  if (state.workshopMode !== 'wizard') {
    bar.classList.add('hidden');
    return;
  }

  bar.classList.remove('hidden');
  bar.innerHTML = PART_CATEGORIES.map((cat, idx) => {
    const isActive = idx === state.wizardStep;
    const isInstalled = Boolean(state.installedParts[cat.id]);
    const stateCls = isActive ? 'active' : isInstalled ? 'installed' : 'locked';
    return `
      <button class="wizard-step-pill ${stateCls}" data-wiz-step="${idx}" title="Etapa ${idx + 1}: ${cat.name}">
        <span class="ws-num">${isInstalled && !isActive ? '✓' : idx + 1}</span>
        <span>${cat.shortName || cat.name}</span>
      </button>
    `;
  }).join('');

  bar.querySelectorAll('[data-wiz-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToWizardStep(Number(btn.dataset.wizStep));
    });
  });
}

// ============================================================================
// NAVEGAÇÃO ENTRE OS 4 MODELOS PRÉ-MONTADOS (ATALHO OPCIONAL NA OFICINA)
// ============================================================================
function applyPresetModel(modelIndex) {
  const preset = BIKE_TYPE_PRESETS[state.bikeType];
  if (!preset || !preset.models) return;

  const total = preset.models.length;
  const normalizedIdx = ((modelIndex % total) + total) % total;
  state.presetModelIndex = normalizedIdx;

  const model = preset.models[normalizedIdx];
  state.priorities = { ...model.priorities };
  state.build = JSON.parse(JSON.stringify(model.build));
  state.installedParts = createInstalledPartsMap(true);
  state.lastInstalledPart = null;

  playSfx('install');
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
}

function enterEditModeForModel(modelIndex = state.presetModelIndex) {
  const preset = BIKE_TYPE_PRESETS[state.bikeType];
  if (preset && preset.models[modelIndex]) {
    state.presetModelIndex = modelIndex;
    const model = preset.models[modelIndex];
    state.priorities = { ...model.priorities };
    state.build = JSON.parse(JSON.stringify(model.build));
  }
  state.installedParts = createInstalledPartsMap(true);
  state.lastInstalledPart = null;
  state.workshopMode = 'edit';
  state.selectedCategory = null;
  playSfx('install');
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
}

function updatePresetModelUI() {
  const preset = BIKE_TYPE_PRESETS[state.bikeType] || BIKE_TYPE_PRESETS.estrada;
  const models = preset.models;
  const total = models.length;
  const idx = state.presetModelIndex;
  const currentModel = models[idx] || models[0];
  const prevModel = models[(idx - 1 + total) % total];
  const nextModel = models[(idx + 1) % total];

  const isWizard = state.workshopMode === 'wizard';
  const isModelsMode = state.workshopMode === 'models';

  const modeBadge = document.getElementById('workshop-mode-badge');
  const bikeNameEl = document.getElementById('workshop-bike-name');
  const presetBanner = document.getElementById('preset-model-banner');
  const prevArrow = document.getElementById('btn-prev-model');
  const nextArrow = document.getElementById('btn-next-model');

  if (isWizard) {
    const stepCat = PART_CATEGORIES[state.wizardStep] || PART_CATEGORIES[0];
    if (modeBadge) {
      modeBadge.textContent = `MONTAGEM PASSO A PASSO // ETAPA ${state.wizardStep + 1} DE ${PART_CATEGORIES.length}`;
    }
    if (bikeNameEl) {
      bikeNameEl.textContent = `${preset.title} • ${stepCat.name.toUpperCase()}`;
    }
  } else if (isModelsMode) {
    if (modeBadge) modeBadge.textContent = 'MODELOS PRONTOS // ATALHO OPCIONAL';
    if (bikeNameEl) bikeNameEl.textContent = preset.title;
  } else {
    if (modeBadge) modeBadge.textContent = 'OFICINA LIVRE // POINT & CLICK';
    if (bikeNameEl) bikeNameEl.textContent = preset.title;
  }

  // Banner e setas dos 4 modelos prontos só aparecem no modo opcional 'models'
  if (presetBanner) presetBanner.classList.toggle('hidden', !isModelsMode);
  if (prevArrow) prevArrow.classList.toggle('hidden', !isModelsMode);
  if (nextArrow) nextArrow.classList.toggle('hidden', !isModelsMode);

  renderWizardStepper();

  if (!isModelsMode) return;

  document.getElementById('preset-model-counter').textContent = `MODELO PRÉ-MONTADO ${idx + 1} / ${total}`;
  document.getElementById('preset-model-name').textContent = currentModel.name;
  document.getElementById('preset-model-desc').textContent = currentModel.desc;
  document.getElementById('prev-model-label').textContent = prevModel.shortLabel;
  document.getElementById('next-model-label').textContent = nextModel.shortLabel;

  const btnBannerEdit = document.getElementById('btn-banner-edit-model');
  if (btnBannerEdit) {
    btnBannerEdit.textContent = '🔧 Personalizar Peça por Peça';
  }

  const dotsContainer = document.getElementById('preset-model-dots');
  dotsContainer.innerHTML = models
    .map(
      (m, i) => `
    <button class="preset-dot-btn ${i === idx ? 'active' : ''}" data-model-idx="${i}">
      ${i + 1}. ${m.shortLabel}
    </button>
  `
    )
    .join('');

  dotsContainer.querySelectorAll('[data-model-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyPresetModel(Number(btn.dataset.modelIdx));
    });
  });
}

// ============================================================================
// MOTOR DE RECOMENDAÇÃO POR PESO, PREÇO, CONFORTO E MANUTENÇÃO
// ============================================================================
function applyPriorityProfileToBuild() {
  const p = state.priorities;

  const targetWeight = p.weight === 3 ? 100 : p.weight === 2 ? 75 : 50;
  const targetPrice = p.price === 1 ? 100 : p.price === 2 ? 72 : 35;
  const targetComfort = p.comfort === 3 ? 100 : p.comfort === 2 ? 78 : 55;
  const targetMaint = p.maintenance === 3 ? 100 : p.maintenance === 2 ? 78 : 58;

  const currentModelBuild = BIKE_TYPE_PRESETS[state.bikeType].models[state.presetModelIndex].build;

  PART_CATEGORIES.forEach((cat) => {
    let bestOption = cat.options[0];
    let bestScore = -Infinity;

    cat.options.forEach((opt) => {
      const s = opt.scores || { weight: 75, price: 75, comfort: 75, maintenance: 75 };

      const distWeight = Math.abs(s.weight - targetWeight) * (p.weight === 3 ? 1.5 : 0.9);
      const distPrice = Math.abs(s.price - targetPrice) * (p.price === 1 ? 1.5 : 1.0);
      const distComfort = Math.abs(s.comfort - targetComfort) * (p.comfort === 3 ? 1.5 : 0.9);
      const distMaint = Math.abs(s.maintenance - targetMaint) * (p.maintenance === 3 ? 1.5 : 0.9);

      let typeAffinity = 0;
      if (currentModelBuild[cat.id] && opt.id === currentModelBuild[cat.id].option) typeAffinity = 10;

      const totalScore = 400 - (distWeight + distPrice + distComfort + distMaint) + typeAffinity;
      if (totalScore > bestScore) {
        bestScore = totalScore;
        bestOption = opt;
      }
    });

    state.build[cat.id].option = bestOption.id;
  });
  syncBikeTypeFromSelectedFrame();
}

// ============================================================================
// CÁLCULO DE MÉTRICAS E BARRAS DE ATRIBUTOS
// ============================================================================
function calculateBuildMetrics(bikeType = state.bikeType, rawBuildConfig = state.build, installedParts = null) {
  const buildConfig = normalizeBuildConfig(rawBuildConfig, bikeType);
  const preset = BIKE_TYPE_PRESETS[bikeType] || BIKE_TYPE_PRESETS.estrada;
  let totalPrice = 0;
  let totalWeight = installedParts ? 0 : preset.baseWeight;
  let sumComfort = 0;
  let sumMaint = 0;
  let sumWeightScore = 0;
  let sumPriceScore = 0;
  let speedScore = preset.baseStats.speed;
  let counted = 0;

  PART_CATEGORIES.forEach((cat) => {
    if (installedParts && !installedParts[cat.id]) return;
    const sel = buildConfig[cat.id];
    const opt = getOptionData(cat.id, sel.option);
    if (opt) {
      counted += 1;
      totalPrice += opt.price;
      totalWeight += typeof opt.weightGrams === 'number' ? opt.weightGrams / 1000 : opt.weightKg || 0;
      speedScore += (opt.stats && opt.stats.speed) || 0;

      const sc = opt.scores || { weight: 75, price: 75, comfort: 75, maintenance: 75 };
      sumWeightScore += sc.weight;
      sumPriceScore += sc.price;
      sumComfort += sc.comfort;
      sumMaint += sc.maintenance;
    }
  });

  if (!installedParts || counted === PART_CATEGORIES.length) {
    totalWeight = Math.max(totalWeight, 6.2);
  }

  const denom = Math.max(1, counted);
  const clamp = (v) => Math.max(15, Math.min(100, Math.round(v)));

  return {
    price: totalPrice,
    weight: totalWeight.toFixed(1),
    installedCount: counted,
    weightStat: clamp(sumWeightScore / denom),
    priceStat: clamp(sumPriceScore / denom),
    comfort: clamp(sumComfort / denom),
    maintenance: clamp(sumMaint / denom),
    speed: clamp(speedScore)
  };
}

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

// ============================================================================
// ATUALIZAÇÃO DA INTERFACE DA OFICINA
// ============================================================================
function renderWorkshopBike() {
  const container = document.getElementById('bike-canvas-container');
  const isFlippedLeftSide = state.rotationDeg > 90;
  const activeInstalled = state.workshopMode === 'wizard' ? state.installedParts : null;

  const showCotas =
    state.showGeometryOverlay &&
    (state.workshopMode !== 'wizard' || state.wizardStep <= 1 || state.selectedCategory === 'quadro' || state.selectedCategory === 'garfo');

  container.innerHTML = buildBikeSVG(state.bikeType, state.build, {
    interactive: true,
    isFlippedLeftSide,
    selectedCategory: state.selectedCategory,
    installedParts: activeInstalled,
    highlightNewPart: state.workshopMode === 'wizard' ? state.lastInstalledPart : null,
    showGeometryOverlay: showCotas
  });

  const sideBadge = document.getElementById('side-indicator-badge');
  sideBadge.textContent = isFlippedLeftSide
    ? `LADO ESQUERDO (FREIOS A DISCO) • ${state.rotationDeg}°`
    : `LADO DIREITO (TRANSMISSÃO) • ${state.rotationDeg}°`;

  const partGroups = container.querySelectorAll('.bike-part-group');
  const tooltip = document.getElementById('part-hover-tooltip');
  const tooltipName = document.getElementById('tooltip-part-name');
  const tooltipCurrent = document.getElementById('tooltip-part-current');

  partGroups.forEach((group) => {
    const partId = group.getAttribute('data-part');
    const cat = PART_CATEGORIES.find((c) => c.id === partId);
    if (!cat) return;

    group.addEventListener('mouseenter', () => {
      state.hoveredPart = partId;
      const currentOpt = getOptionData(partId, state.build[partId].option);
      tooltipName.textContent = `${cat.icon} ${cat.name}`;
      tooltipCurrent.textContent = `${currentOpt.brand} • ${currentOpt.name}`;
      tooltip.classList.remove('hidden');

      document.querySelectorAll('.gta-category-item').forEach((btn) => {
        btn.classList.toggle('active-hover', btn.dataset.cat === partId);
      });
    });

    group.addEventListener('mousemove', (e) => {
      tooltip.style.left = `${e.clientX}px`;
      tooltip.style.top = `${e.clientY}px`;
    });

    group.addEventListener('mouseleave', () => {
      state.hoveredPart = null;
      tooltip.classList.add('hidden');
      document.querySelectorAll('.gta-category-item').forEach((btn) => {
        btn.classList.remove('active-hover');
      });
    });

    group.addEventListener('click', (e) => {
      e.stopPropagation();
      tooltip.classList.add('hidden');
      if (state.workshopMode === 'wizard') {
        const idx = PART_CATEGORIES.findIndex((c) => c.id === partId);
        if (idx >= 0) {
          goToWizardStep(idx);
          return;
        }
      }
      state.workshopMode = 'edit';
      state.installedParts = createInstalledPartsMap(true);
      selectCategory(partId);
    });
  });

  updateStatsAndPriceUI();
  renderQuickPartPills();
  if (typeof updateOsvaldoTip === 'function') {
    updateOsvaldoTip();
  }
}

function updateStatsAndPriceUI() {
  const activeInstalled = state.workshopMode === 'wizard' ? state.installedParts : null;
  const metrics = calculateBuildMetrics(state.bikeType, state.build, activeInstalled);
  document.getElementById('total-price').textContent = formatBRL(metrics.price);
  document.getElementById('bike-weight-badge').textContent = `${metrics.weight} kg`;
  document.getElementById('stat-weight').style.width = `${metrics.weightStat}%`;
  document.getElementById('stat-price').style.width = `${metrics.priceStat}%`;
  document.getElementById('stat-comfort').style.width = `${metrics.comfort}%`;
  document.getElementById('stat-maintenance').style.width = `${metrics.maintenance}%`;
  document.getElementById('stat-speed').style.width = `${metrics.speed}%`;
}

function renderQuickPartPills() {
  const container = document.getElementById('quick-part-pills');
  if (!container) return;

  // No modo passo a passo minimalista, a barra superior dos 8 passos substitui as pílulas inferiores
  if (state.workshopMode === 'wizard') {
    container.classList.add('hidden');
    return;
  }

  container.classList.remove('hidden');
  container.innerHTML = PART_CATEGORIES.map((cat) => `
    <button class="quick-pill-btn ${state.workshopMode === 'edit' && state.selectedCategory === cat.id ? 'active' : ''}" data-quick-cat="${cat.id}">
      ${cat.icon} ${cat.shortName || cat.name}
    </button>
  `).join('');

  container.querySelectorAll('[data-quick-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.workshopMode = 'edit';
      state.installedParts = createInstalledPartsMap(true);
      selectCategory(btn.dataset.quickCat);
    });
  });
}

// ============================================================================
// MENU DA OFICINA:
// MODO 1 ('wizard'): Passo a Passo Minimalista (1. Quadro -> ... -> 8. Pedais)
// MODO 2 ('edit'):   Visão Livre (Prioridades + Point & Click de todas as 8 peças)
// MODO 3 ('models'): Atalho Opcional dos 4 Modelos Prontos
// ============================================================================
function setWorkshopMode(mode) {
  state.workshopMode = mode;
  if (mode === 'wizard') {
    state.selectedCategory = PART_CATEGORIES[state.wizardStep].id;
  } else if (mode === 'models') {
    state.installedParts = createInstalledPartsMap(true);
    state.selectedCategory = null;
    if (state.autoFocusPart) resetCamera();
  } else if (mode === 'edit') {
    state.installedParts = createInstalledPartsMap(true);
    state.selectedCategory = null;
    if (state.autoFocusPart) resetCamera();
  }
  playSfx('nav');
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
}

function getForkCompatibilityBadge(forkOpt) {
  const currentFrame = getOptionData('quadro', state.build.quadro.option);
  if (!currentFrame || !forkOpt) return '';

  const fStyle = currentFrame.categoryStyle || 'estrada';
  const fkStyle = forkOpt.categoryStyle || 'aero';

  const isPerfectMatch =
    (fStyle === 'estrada' && fkStyle === 'aero') ||
    (fStyle === 'gravel' && (fkStyle === 'gravel' || fkStyle === 'suspensao')) ||
    (fStyle === 'trabalho' && (fkStyle === 'urbano' || fkStyle === 'gravel' || fkStyle === 'suspensao')) ||
    (fStyle === 'mtb' && fkStyle === 'suspensao');

  if (isPerfectMatch) {
    return `<span class="eq-compat-badge compat-ok">✓ Ideal p/ ${currentFrame.brand} ${currentFrame.name}</span>`;
  }
  return `<span class="eq-compat-badge compat-warn">⚡ Estilo alternativo p/ este quadro</span>`;
}

function renderPartOptionsAndColorsHTML(cat, currentSelection) {
  let html = '';
  let filteredOptions = cat.options;

  // Filtros rápidos de estilo nas Etapas 1 (Quadro) e 2 (Garfo) — Catálogo Gold ETL
  if (cat.id === 'quadro') {
    const filters = [
      { id: 'all', label: `Todos (${cat.options.length})` },
      { id: 'estrada', label: 'Speed / Aero' },
      { id: 'gravel', label: 'Gravel' },
      { id: 'trabalho', label: 'Urbano' },
      { id: 'mtb', label: 'MTB' }
    ];
    html += `<div class="etl-style-filters">`;
    html += filters
      .map(
        (f) => `
      <button class="etl-filter-pill ${state.workshopFrameFilter === f.id ? 'active' : ''}" data-frame-filter="${f.id}">
        ${f.label}
      </button>
    `
      )
      .join('');
    html += `</div>`;

    if (state.workshopFrameFilter !== 'all') {
      filteredOptions = cat.options.filter((o) => (o.categoryStyle || 'estrada') === state.workshopFrameFilter);
    }
  } else if (cat.id === 'garfo') {
    const filters = [
      { id: 'all', label: `Todos (${cat.options.length})` },
      { id: 'aero', label: 'Aero Carbon' },
      { id: 'gravel', label: 'Gravel' },
      { id: 'urbano', label: 'Urbano' },
      { id: 'suspensao', label: 'Suspensão' }
    ];
    html += `<div class="etl-style-filters">`;
    html += filters
      .map(
        (f) => `
      <button class="etl-filter-pill ${state.workshopForkFilter === f.id ? 'active' : ''}" data-fork-filter="${f.id}">
        ${f.label}
      </button>
    `
      )
      .join('');
    html += `</div>`;

    if (state.workshopForkFilter !== 'all') {
      filteredOptions = cat.options.filter((o) => (o.categoryStyle || 'aero') === state.workshopForkFilter);
    }
  }

  const etlTag = cat.id === 'quadro' || cat.id === 'garfo' ? '<span class="etl-gold-pill">✨ ETL GOLD • GEO REAL</span>' : '';
  html += `<div class="submenu-section-title">Equipamento &amp; Marca ${etlTag}</div>`;

  html += filteredOptions
    .map((opt) => {
      const isInstalled = currentSelection.option === opt.id;
      const stockCount = Number(opt.stock ?? 0);
      const isOut = stockCount <= 0;
      const isLow = stockCount > 0 && stockCount <= 3;

      let stockTagHtml = `<span class="eq-mini-tag stock-ok-tag">📦 ${stockCount} em estoque</span>`;
      if (isOut) {
        stockTagHtml = `<span class="eq-mini-tag stock-out-tag">🚨 SEM ESTOQUE (ESGOTADO)</span>`;
      } else if (isLow) {
        stockTagHtml = `<span class="eq-mini-tag stock-low-tag">⚠️ Últimas ${stockCount} un.</span>`;
      }

      let geoChipsHtml = '';
      if (cat.id === 'quadro' && opt.geometry) {
        geoChipsHtml = `
          <div class="eq-geo-bar">
            <span class="eq-geo-chip">📐 Stack ${Math.round(opt.geometry.stackMm)}</span>
            <span class="eq-geo-chip">Reach ${Math.round(opt.geometry.reachMm)}</span>
            <span class="eq-geo-chip">HTA ${opt.geometry.headTubeAngle}°</span>
            <span class="eq-geo-chip">CS ${Math.round(opt.geometry.chainstayMm)}</span>
          </div>
        `;
      } else if (cat.id === 'garfo' && opt.geometry) {
        geoChipsHtml = `
          <div class="eq-geo-bar">
            <span class="eq-geo-chip">📐 ATC ${Math.round(opt.geometry.axleToCrownMm)}mm</span>
            <span class="eq-geo-chip">Rake ${Math.round(opt.geometry.rakeMm)}mm</span>
            <span class="eq-geo-chip">${opt.geometry.travelMm > 0 ? `Curso ${Math.round(opt.geometry.travelMm)}mm` : 'Rígido'}</span>
          </div>
          ${getForkCompatibilityBadge(opt)}
        `;
      }

      const spriteBadgeHtml =
        opt.sprite && opt.sprite.url
          ? '<span class="sprite-hd-badge">🖼️ SPRITE HD • ÂNCORAS</span>'
          : '';

      return `
      <button class="equipment-option-btn ${isInstalled ? 'installed' : ''} ${isOut ? 'out-of-stock' : ''}" data-opt-id="${opt.id}">
        <div class="eq-main">
          <span class="eq-brand">${opt.brand}${spriteBadgeHtml}</span>
          <strong>${opt.name}</strong>
          <span class="eq-desc">${opt.desc}</span>
          ${geoChipsHtml}
          <div class="eq-meta-tags">
            <span class="eq-mini-tag">⚖️ ${opt.weightGrams || 500}g</span>
            <span class="eq-mini-tag">🔧 Manut: ${(opt.scores && opt.scores.maintenance) || 80}%</span>
            ${stockTagHtml}
          </div>
        </div>
        <div class="eq-right">
          ${isInstalled ? '<span class="installed-badge">INSTALADO</span>' : ''}
          ${isOut ? '<span class="out-of-stock-pill">SOB ENCOMENDA</span>' : ''}
          <span class="eq-price">${opt.price === 0 ? 'Incluso' : formatBRL(opt.price)}</span>
        </div>
      </button>
    `;
    })
    .join('');

  html += `
    <div class="original-finish-note">
      <span>🏭</span>
      <span><strong>Acabamento Original de Fábrica:</strong> cada componente é exibido na sua cor autêntica do fabricante (sem repintura artificial).</span>
    </div>
  `;

  return html;
}

function attachPartOptionListeners(menuContent, cat) {
  menuContent.querySelectorAll('[data-frame-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.workshopFrameFilter = btn.dataset.frameFilter;
      playSfx('nav');
      renderGTAMenu();
    });
  });

  menuContent.querySelectorAll('[data-fork-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.workshopForkFilter = btn.dataset.forkFilter;
      playSfx('nav');
      renderGTAMenu();
    });
  });

  menuContent.querySelectorAll('[data-opt-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const optId = btn.dataset.optId;
      state.build[cat.id].option = optId;
      state.installedParts[cat.id] = true;
      state.lastInstalledPart = null;

      if (cat.id === 'quadro') {
        const frameOpt = getOptionData('quadro', optId);
        if (frameOpt && frameOpt.defaultColor) {
          state.build.quadro.color = frameOpt.defaultColor;
        }
        if (frameOpt && frameOpt.defaultDecal) {
          state.build.quadro.secondaryColor = frameOpt.defaultDecal;
        }
        syncBikeTypeFromSelectedFrame();
        if (!state.installedParts.garfo) {
          state.build.garfo.color = state.build.quadro.color;
        }
      }

      if (cat.id === 'garfo') {
        const forkOpt = getOptionData('garfo', optId);
        if (forkOpt && forkOpt.defaultColor) {
          state.build.garfo.color = forkOpt.defaultColor;
        }
      }

      if (cat.id === 'freios') {
        const brakeOpt = getOptionData('freios', optId);
        if (brakeOpt && brakeOpt.brakeStyle === 'caliper' && state.rotationDeg > 90) {
          setBikeRotation(0);
        } else if (brakeOpt && brakeOpt.brakeStyle !== 'caliper' && state.rotationDeg < 90 && state.workshopMode === 'wizard') {
          setBikeRotation(180);
        }
      }

      playSfx('install');
      updatePresetModelUI();
      renderGTAMenu();
      renderWorkshopBike();
    });
  });
}

function renderGTAMenu() {
  const menuContent = document.getElementById('gta-menu-content');
  const submenuNav = document.getElementById('submenu-nav');
  const bannerSub = document.getElementById('menu-banner-sub');
  const categoryTitle = document.getElementById('menu-category-title');
  const menuCounter = document.getElementById('menu-counter');
  const selectedPill = document.getElementById('selected-part-pill');
  const tabWizard = document.getElementById('tab-mode-wizard');
  const tabEdit = document.getElementById('tab-mode-edit');
  const wizardFooter = document.getElementById('wizard-footer-nav');
  const wizardPresetsHint = document.getElementById('wizard-presets-hint');
  const btnPrev = document.getElementById('btn-wizard-prev');
  const btnNext = document.getElementById('btn-wizard-next');

  if (tabWizard) tabWizard.classList.toggle('active', state.workshopMode === 'wizard');
  if (tabEdit) tabEdit.classList.toggle('active', state.workshopMode === 'edit');

  const isWizard = state.workshopMode === 'wizard';
  if (wizardFooter) wizardFooter.classList.toggle('hidden', !isWizard);
  if (wizardPresetsHint) wizardPresetsHint.classList.toggle('hidden', state.workshopMode === 'models');

  const preset = BIKE_TYPE_PRESETS[state.bikeType] || BIKE_TYPE_PRESETS.estrada;
  const models = preset.models;

  // ---------------- MODO 1 (PADRÃO): PASSO A PASSO MINIMALISTA (1/8 -> 8/8) ----------------
  if (isWizard) {
    const stepIdx = state.wizardStep;
    const cat = PART_CATEGORIES[stepIdx];
    const currentSelection = state.build[cat.id];
    const isLast = stepIdx === PART_CATEGORIES.length - 1;
    const nextCat = !isLast ? PART_CATEGORIES[stepIdx + 1] : null;

    submenuNav.classList.add('hidden');
    bannerSub.textContent = `ETAPA ${stepIdx + 1} DE ${PART_CATEGORIES.length} // MONTAGEM PROGRESSIVA`;
    categoryTitle.textContent = `${cat.icon} ${cat.name.toUpperCase()}`;
    menuCounter.textContent = `${stepIdx + 1} / ${PART_CATEGORIES.length}`;

    if (btnPrev) {
      btnPrev.disabled = stepIdx === 0;
      btnPrev.textContent = stepIdx > 0 ? `← ${PART_CATEGORIES[stepIdx - 1].shortName}` : '← Início';
    }
    if (btnNext) {
      btnNext.classList.toggle('is-final', isLast);
      btnNext.textContent = isLast
        ? '✓ Finalizar & Salvar Bike'
        : `Próximo: ${nextCat.shortName} →`;
    }

    let html = `
      <div class="wizard-step-intro">
        <strong>Etapa ${stepIdx + 1}: ${cat.name}</strong> — ${cat.stepHint || 'Escolha o equipamento e a cor para encaixar na sua bike.'}
      </div>
    `;
    html += renderPartOptionsAndColorsHTML(cat, currentSelection);

    menuContent.innerHTML = html;
    attachPartOptionListeners(menuContent, cat);
    return;
  }

  // ---------------- MODO OPCIONAL: OS 4 MODELOS PRONTOS ----------------
  if (state.workshopMode === 'models') {
    submenuNav.classList.remove('hidden');
    document.getElementById('btn-back-categories').textContent = '← Voltar ao Passo a Passo';
    selectedPill.textContent = `Modelos: ${preset.title}`;

    bannerSub.textContent = `${preset.title} // 4 PERFIS PRONTOS`;
    categoryTitle.textContent = 'ESCOLHA UM MODELO PRONTO';
    menuCounter.textContent = `${state.presetModelIndex + 1} / ${models.length}`;

    let html = `
      <p class="priority-intro">
        Atalho rápido com as <strong>8 peças já montadas</strong>. Navegue com <strong>❮ ❯</strong> ou clique em <strong>"🔧 Editar Peça por Peça"</strong>:
      </p>
    `;

    html += models
      .map((m, idx) => {
        const isCurrent = idx === state.presetModelIndex;
        const mMetrics = calculateBuildMetrics(state.bikeType, m.build);
        return `
        <div class="preset-model-card ${isCurrent ? 'active' : ''}" data-select-model="${idx}">
          <div class="pmc-top">
            <span class="pmc-badge">MODELO 0${idx + 1} • ${m.shortLabel.toUpperCase()}</span>
            <span class="pmc-price">${formatBRL(mMetrics.price)}</span>
          </div>
          <strong class="pmc-title">${m.name}</strong>
          <p class="pmc-desc">${m.desc}</p>
          <div class="pmc-footer">
            <span class="pmc-weight">Peso: <strong>${mMetrics.weight} kg</strong></span>
            <button class="btn-edit-this-model" data-edit-model="${idx}">
              🔧 Editar Peças →
            </button>
          </div>
        </div>
      `;
      })
      .join('');

    menuContent.innerHTML = html;

    menuContent.querySelectorAll('[data-select-model]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-edit-model]')) return;
        applyPresetModel(Number(card.dataset.selectModel));
      });
    });

    menuContent.querySelectorAll('[data-edit-model]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        enterEditModeForModel(Number(btn.dataset.editModel));
      });
    });

    return;
  }

  // ---------------- MODO 2: VISÃO LIVRE (PRIORIDADES + TODAS AS 8 PEÇAS) ----------------
  const currentModel = models[state.presetModelIndex] || models[0];

  if (!state.selectedCategory) {
    submenuNav.classList.remove('hidden');
    document.getElementById('btn-back-categories').textContent = '← Voltar ao Passo a Passo';
    selectedPill.textContent = 'Todas as 8 Peças';

    bannerSub.textContent = `OFICINA LIVRE // ${preset.title}`;
    categoryTitle.textContent = 'PRIORIDADES & PEÇA POR PEÇA';
    menuCounter.textContent = `${PART_CATEGORIES.length} PEÇAS`;

    let html = `<div class="submenu-section-title">Ajuste Rápido (Peso, Preço, Conforto e Manut.)</div>`;

    html += PRIORITY_PILLARS.map((pillar) => {
      const currentVal = state.priorities[pillar.id];
      const activeLvl = pillar.levels.find((l) => l.value === currentVal) || pillar.levels[1];
      return `
        <div class="priority-card">
          <div class="priority-head">
            <div class="priority-title-wrap">
              <span class="priority-icon">${pillar.icon}</span>
              <strong>${pillar.name}</strong>
            </div>
            <span class="priority-badge-val">${activeLvl.badge}</span>
          </div>
          <div class="priority-levels">
            ${pillar.levels
              .map(
                (lvl) => `
              <button
                class="priority-lvl-btn ${currentVal === lvl.value ? 'active' : ''}"
                data-pillar="${pillar.id}"
                data-val="${lvl.value}"
              >
                ${lvl.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    }).join('');

    // Verifica se há alguma peça sem estoque instalada na montagem atual
    const outOfStockInstalled = PART_CATEGORIES.filter((cat) => {
      const opt = getOptionData(cat.id, state.build[cat.id].option);
      return opt && Number(opt.stock) <= 0;
    });

    if (outOfStockInstalled.length > 0) {
      html += `
        <div class="workshop-stock-alert-banner">
          <strong>🚨 ALERTA DE PEÇA SEM ESTOQUE (${outOfStockInstalled.length})</strong>
          <span> Peça(s) esgotada(s) na montagem: ${outOfStockInstalled.map((c) => c.name).join(', ')}. Sujeito a encomenda.</span>
        </div>
      `;
    }

    html += `<div class="submenu-section-title" style="margin-top: 0.7rem;">Entrar no Detalhe de Cada Equipamento (8 Peças)</div>`;

    html += PART_CATEGORIES.map((cat, idx) => {
      const currentOpt = getOptionData(cat.id, state.build[cat.id].option);
      const isOut = Number(currentOpt.stock) <= 0;
      const isLow = Number(currentOpt.stock) > 0 && Number(currentOpt.stock) <= 3;
      return `
        <button class="gta-category-item ${isOut ? 'cat-item-out-of-stock' : ''}" data-cat="${cat.id}">
          <div class="cat-item-left">
            <div class="cat-icon">${cat.icon}</div>
            <div class="cat-info">
              <strong>${idx + 1}. ${cat.name}</strong>
              <small>${currentOpt.brand} • ${currentOpt.name}</small>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            ${
              isOut
                ? '<span class="stock-badge-out">🚨 ESGOTADO</span>'
                : isLow
                  ? `<span class="stock-badge-low">⚠️ ${currentOpt.stock} un.</span>`
                  : ''
            }
            <span class="cat-arrow">›</span>
          </div>
        </button>
      `;
    }).join('');

    if (state.userRole === 'admin') {
      html += `
        <button id="btn-save-preset-model" class="btn-enter-details-cta" style="margin-top: 0.6rem;">
          <span>💾 ATUALIZAR MODELO BASE (${currentModel.shortLabel.toUpperCase()})</span>
          <span>✓</span>
        </button>
      `;
    }

    menuContent.innerHTML = html;

    menuContent.querySelectorAll('.priority-lvl-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pillarId = btn.dataset.pillar;
        const val = Number(btn.dataset.val);
        state.priorities[pillarId] = val;
        applyPriorityProfileToBuild();
        playSfx('install');
        updatePresetModelUI();
        renderGTAMenu();
        renderWorkshopBike();
      });
    });

    menuContent.querySelectorAll('.gta-category-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCategory(btn.dataset.cat);
      });
    });

    const btnSavePreset = document.getElementById('btn-save-preset-model');
    if (btnSavePreset) {
      btnSavePreset.addEventListener('click', () => {
        currentModel.build = JSON.parse(JSON.stringify(state.build));
        currentModel.priorities = { ...state.priorities };
        playSfx('install');
        btnSavePreset.innerHTML = `<span>✓ MODELO "${currentModel.shortLabel.toUpperCase()}" ATUALIZADO!</span><span>✓</span>`;
        setTimeout(() => {
          setWorkshopMode('models');
        }, 900);
      });
    }

    return;
  }

  // Submenu de uma peça específica dentro da Visão Livre
  const cat = PART_CATEGORIES.find((c) => c.id === state.selectedCategory);
  if (!cat) return;

  const currentSelection = state.build[cat.id];
  submenuNav.classList.remove('hidden');
  document.getElementById('btn-back-categories').textContent = '← Voltar para as 8 Peças';
  bannerSub.textContent = `EDITANDO PEÇA // ${preset.title}`;
  categoryTitle.textContent = cat.name.toUpperCase();
  selectedPill.textContent = `${cat.icon} ${cat.name}`;
  const currentIndex = cat.options.findIndex((o) => o.id === currentSelection.option) + 1;
  menuCounter.textContent = `${currentIndex} / ${cat.options.length}`;

  menuContent.innerHTML = renderPartOptionsAndColorsHTML(cat, currentSelection);
  attachPartOptionListeners(menuContent, cat);
}

function selectCategory(catId) {
  state.selectedCategory = catId;
  if (catId) {
    state.workshopMode = 'edit';
    state.installedParts = createInstalledPartsMap(true);
  }
  playSfx('nav');
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();

  if (catId && state.autoFocusPart) {
    const cat = PART_CATEGORIES.find((c) => c.id === catId);
    if (cat && cat.focus) {
      const flipSign = state.rotationDeg > 90 ? -1 : 1;
      state.zoom = cat.focus.zoom;
      state.panX = cat.focus.panX * flipSign;
      state.panY = cat.focus.panY;
      applyCameraTransform();
    }
  } else if (!catId && state.autoFocusPart) {
    resetCamera();
  }
}

// ============================================================================
// ABA DA GARAGEM (CLICAR MOSTRA AS ESPECIFICAÇÕES COMPLETAS DA BIKE E NÃO VOLTA P/ OFICINA)
// ============================================================================
function loadGarageFromStorage() {
  state.garage = [];
  try {
    const raw = localStorage.getItem(`${STORAGE_GARAGE_KEY}_${state.currentTenantId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.garage = parsed;
      }
    }
  } catch (_) {
    state.garage = [];
  }

  if (state.garage.length === 0) {
    const sampleModel = BIKE_TYPE_PRESETS.estrada.models[0];
    const sampleMetrics = calculateBuildMetrics('estrada', sampleModel.build);
    state.garage.push({
      id: `garage_sample_${state.currentTenantId}`,
      name: 'VeloCustom Aero Red #01',
      bikeType: 'estrada',
      typeTitle: 'BIKE DE ESTRADA',
      modelName: sampleModel.name,
      weight: sampleMetrics.weight,
      price: sampleMetrics.price,
      createdAt: 'Salva hoje',
      build: JSON.parse(JSON.stringify(sampleModel.build)),
      priorities: { ...sampleModel.priorities }
    });
    saveGarageToStorage();
  }

  if (!state.selectedGarageBikeId && state.garage.length > 0) {
    state.selectedGarageBikeId = state.garage[0].id;
  }

  updateGarageCountBadges();
}

function saveGarageToStorage() {
  try {
    localStorage.setItem(`${STORAGE_GARAGE_KEY}_${state.currentTenantId}`, JSON.stringify(state.garage));
  } catch (_) {
    // Ignorar erro de quota
  }
  updateGarageCountBadges();
}

function updateGarageCountBadges() {
  const count = state.garage.length;
  const heroBadge = document.getElementById('garage-count-hero');
  const workBadge = document.getElementById('garage-count-workshop');
  const summaryPill = document.getElementById('garage-summary-pill');

  if (heroBadge) heroBadge.textContent = count;
  if (workBadge) workBadge.textContent = count;
  if (summaryPill) {
    summaryPill.textContent = `${count} ${count === 1 ? 'Bike Salva' : 'Bikes Salvas'}`;
  }
}

function saveCurrentBikeToGarage(customName) {
  const preset = BIKE_TYPE_PRESETS[state.bikeType];
  const currentModel = preset.models[state.presetModelIndex];
  const metrics = calculateBuildMetrics();

  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });

  const newEntry = {
    id: `bike_${Date.now()}`,
    name: customName || `${preset.title} • ${currentModel.shortLabel}`,
    bikeType: state.bikeType,
    typeTitle: preset.title,
    modelName: currentModel.name,
    weight: metrics.weight,
    price: metrics.price,
    createdAt: dateStr,
    build: JSON.parse(JSON.stringify(state.build)),
    priorities: { ...state.priorities }
  };

  state.garage.unshift(newEntry);
  state.selectedGarageBikeId = newEntry.id;
  saveGarageToStorage();
  cloudSaveGarageBike(newEntry);
}

function renderGarageScreen() {
  updateGarageCountBadges();
  const grid = document.getElementById('garage-bikes-grid');

  if (state.garage.length === 0) {
    grid.innerHTML = `
      <div class="spec-empty-state" style="grid-column: 1 / -1; background: rgba(24,32,48,0.6); border-radius: 16px; padding: 3rem;">
        <span>🏎️</span>
        <h3>Sua Garagem ainda está vazia</h3>
        <p>Entre na oficina, personalize sua bike e clique em <strong>"Salvar na Garagem"</strong> para guardar seus projetos aqui.</p>
      </div>
    `;
    document.getElementById('garage-spec-panel').innerHTML = `
      <div class="spec-empty-state">
        <span>🚲</span>
        <h3>Nenhuma Bike Selecionada</h3>
        <p>Salve uma bike na oficina para inspecionar sua ficha técnica completa aqui.</p>
      </div>
    `;
    return;
  }

  if (!state.garage.some((g) => g.id === state.selectedGarageBikeId)) {
    state.selectedGarageBikeId = state.garage[0].id;
  }

  grid.innerHTML = state.garage
    .map((entry) => {
      const isSelected = entry.id === state.selectedGarageBikeId;
      const svgHtml = buildBikeSVG(entry.bikeType, entry.build, { interactive: false });

      return `
        <article class="garage-bike-card ${isSelected ? 'selected' : ''}" data-garage-id="${entry.id}">
          <div class="garage-card-head">
            <div>
              <span class="garage-type-tag">${entry.typeTitle} • ${entry.modelName}</span>
              <h4>${entry.name}</h4>
            </div>
            <span class="garage-date">${entry.createdAt}</span>
          </div>

          <div class="garage-card-visual">
            ${svgHtml}
          </div>

          <div class="garage-card-metrics">
            <span>Peso Total: <strong style="color: var(--cyan);">${entry.weight} kg</strong></span>
            <strong>${formatBRL(entry.price)}</strong>
          </div>

          <div class="garage-card-actions">
            <button class="btn-garage-spec" data-spec-id="${entry.id}">
              📋 Ver Especificações da Bike
            </button>
            <button class="btn-garage-delete" data-del-id="${entry.id}" title="Excluir da Garagem">
              🗑️
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  // Ao clicar no card ou no botão "Ver Especificações", abre as Especificações da Bike (sem voltar para a oficina!)
  grid.querySelectorAll('[data-garage-id]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-del-id]')) return;
      state.selectedGarageBikeId = card.dataset.garageId;
      state.garageSpecFlipped = false;
      playSfx('nav');
      renderGarageScreen();
    });
  });

  grid.querySelectorAll('[data-del-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const delId = btn.dataset.delId;
      state.garage = state.garage.filter((g) => g.id !== delId);
      saveGarageToStorage();
      cloudDeleteGarageBike(delId);
      playSfx('nav');
      renderGarageScreen();
    });
  });

  renderGarageBikeSpecifications();
}

function renderGarageBikeSpecifications() {
  const panel = document.getElementById('garage-spec-panel');
  const entry = state.garage.find((g) => g.id === state.selectedGarageBikeId) || state.garage[0];
  if (!entry) return;

  const safeBuild = normalizeBuildConfig(entry.build, entry.bikeType);
  const metrics = calculateBuildMetrics(entry.bikeType, safeBuild);
  const svgPreview = buildBikeSVG(entry.bikeType, safeBuild, {
    interactive: false,
    isFlippedLeftSide: state.garageSpecFlipped
  });

  const partsSpecHtml = PART_CATEGORIES.map((cat) => {
    const sel = safeBuild[cat.id];
    const opt = getOptionData(cat.id, sel.option);
    const colorObj = COLOR_PALETTE.find((c) => c.hex === sel.color);
    const colorName = colorObj ? colorObj.name : sel.color;

    return `
      <div class="garage-spec-part-card">
        <div class="gspc-top">
          <span>${cat.icon} ${cat.name.toUpperCase()}</span>
          <span>SKU: ${opt.sku}</span>
        </div>
        <strong class="gspc-title">${opt.brand} • ${opt.name}</strong>
        <p style="font-size: 0.76rem; color: var(--text-muted);">${opt.desc}</p>
        <div class="gspc-meta">
          <span>⚖️ Peso: <strong style="color: var(--text-main);">${opt.weightGrams}g</strong></span>
          <span>💰 Preço: <strong style="color: var(--emerald);">${opt.price === 0 ? 'Incluso' : formatBRL(opt.price)}</strong></span>
          <span>🧱 Material: <strong style="color: var(--text-main);">${opt.material}</strong></span>
          <span>🎨 Cor: <strong style="color: var(--text-main);">${colorName}</strong></span>
        </div>
        <div style="font-size: 0.73rem; color: var(--cyan); margin-top: 0.15rem;">
          🔧 Manutenção: ${opt.maintenanceNotes}
        </div>
      </div>
    `;
  }).join('');

  panel.innerHTML = `
    <div class="spec-drawer-header">
      <span class="spec-cat-badge">FICHA TÉCNICA COMPLETA // ${entry.typeTitle}</span>
      <h3>${entry.name}</h3>
      <p>Modelo Base: <strong>${entry.modelName}</strong> • Montada em: ${entry.createdAt}</p>
    </div>

    <div class="garage-card-visual" style="height: 210px; position: relative;">
      ${svgPreview}
      <button id="btn-flip-garage-spec" class="btn-control-secondary" style="position: absolute; bottom: 8px; right: 8px; font-size: 0.72rem;">
        🔄 Girar 180° (${state.garageSpecFlipped ? 'Lado Esquerdo' : 'Lado Direito'})
      </button>
    </div>

    <div class="spec-table">
      <div class="spec-table-row">
        <span>Categoria da Bike</span>
        <strong>${entry.typeTitle}</strong>
      </div>
      <div class="spec-table-row">
        <span>Peso Total do Projeto</span>
        <strong style="color: var(--cyan);">${metrics.weight} kg</strong>
      </div>
      <div class="spec-table-row">
        <span>Valor Total dos Equipamentos</span>
        <strong style="color: var(--emerald);">${formatBRL(metrics.price)}</strong>
      </div>
    </div>

    <div class="spec-bars-section">
      <h4>Índices de Performance da Bike</h4>
      <div class="stat-row">
        <span class="stat-name">Leveza (Peso)</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${metrics.weightStat}%"></div>
        </div>
      </div>
      <div class="stat-row">
        <span class="stat-name">Economia (Preço)</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${metrics.priceStat}%"></div>
        </div>
      </div>
      <div class="stat-row">
        <span class="stat-name">Conforto</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${metrics.comfort}%"></div>
        </div>
      </div>
      <div class="stat-row">
        <span class="stat-name">Fácil Manutenção</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${metrics.maintenance}%"></div>
        </div>
      </div>
      <div class="stat-row">
        <span class="stat-name">Velocidade / Aero</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${metrics.speed}%"></div>
        </div>
      </div>
    </div>

    <h4 style="font-family: var(--font-display); font-size: 0.85rem; letter-spacing: 1px; color: var(--accent); text-transform: uppercase; margin-top: 0.25rem;">
      Especificações de Cada Peça Instalada (${PART_CATEGORIES.length} Componentes)
    </h4>
    <div style="display: flex; flex-direction: column; gap: 0.65rem;">
      ${partsSpecHtml}
    </div>

    <button id="btn-order-from-garage" class="btn-finish-gta" style="width: 100%; margin-top: 0.5rem;">
      🛒 Enviar Pedido desta Bike (Abrir Chamado no Admin) →
    </button>
  `;

  document.getElementById('btn-flip-garage-spec').addEventListener('click', () => {
    state.garageSpecFlipped = !state.garageSpecFlipped;
    playSfx('rotate');
    renderGarageBikeSpecifications();
  });

  document.getElementById('btn-order-from-garage').addEventListener('click', () => {
    createOrderTicket({
      customerName: 'Cliente Garagem VeloCustom',
      bikeName: entry.name,
      bikeType: entry.bikeType,
      typeTitle: entry.typeTitle,
      modelName: entry.modelName,
      weight: metrics.weight,
      price: metrics.price,
      build: entry.build
    });
    playSfx('install');
    openAdminScreen('orders');
  });
}

// ============================================================================
// ABA DE ADMIN: INVENTÁRIO DE PEÇAS E ESPECIFICAÇÕES TÉCNICAS
// ============================================================================
function getAllInventoryItems() {
  const items = [];
  PART_CATEGORIES.forEach((cat) => {
    cat.options.forEach((opt) => {
      items.push({
        ...opt,
        categoryId: cat.id,
        categoryName: cat.name,
        categoryIcon: cat.icon
      });
    });
  });
  return items;
}

function renderAdminInventory() {
  const allItems = getAllInventoryItems();

  const totalParts = allItems.length;
  const totalStock = allItems.reduce((acc, item) => acc + (item.stock || 0), 0);
  const uniqueBrands = new Set(allItems.map((i) => i.brand)).size;
  const avgPrice = Math.round(allItems.reduce((acc, item) => acc + item.price, 0) / Math.max(1, totalParts));

  document.getElementById('admin-kpi-container').innerHTML = `
    <div class="kpi-card">
      <span>Peças Cadastradas</span>
      <strong>${totalParts} modelos</strong>
    </div>
    <div class="kpi-card">
      <span>Unidades em Estoque</span>
      <strong>${totalStock} un.</strong>
    </div>
    <div class="kpi-card">
      <span>Marcas Parceiras</span>
      <strong>${uniqueBrands} marcas</strong>
    </div>
    <div class="kpi-card">
      <span>Ticket Médio por Peça</span>
      <strong>${formatBRL(avgPrice)}</strong>
    </div>
  `;

  const filterContainer = document.getElementById('admin-category-filters');
  let filterHtml = `
    <button class="admin-cat-btn ${state.adminCategoryFilter === 'all' ? 'active' : ''}" data-admin-cat="all">
      Todas (${allItems.length})
    </button>
  `;
  filterHtml += PART_CATEGORIES.map((cat) => `
    <button class="admin-cat-btn ${state.adminCategoryFilter === cat.id ? 'active' : ''}" data-admin-cat="${cat.id}">
      ${cat.icon} ${cat.name} (${cat.options.length})
    </button>
  `).join('');
  filterContainer.innerHTML = filterHtml;

  filterContainer.querySelectorAll('[data-admin-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.adminCategoryFilter = btn.dataset.adminCat;
      renderAdminInventory();
    });
  });

  const query = state.adminSearchQuery.trim().toLowerCase();
  const filteredItems = allItems.filter((item) => {
    const matchCat = state.adminCategoryFilter === 'all' || item.categoryId === state.adminCategoryFilter;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.brand.toLowerCase().includes(query) ||
      (item.sku && item.sku.toLowerCase().includes(query)) ||
      (item.material && item.material.toLowerCase().includes(query));
    return matchCat && matchQuery;
  });

  const listEl = document.getElementById('admin-inventory-list');
  if (filteredItems.length === 0) {
    listEl.innerHTML = `<p style="color: var(--text-muted); padding: 1rem;">Nenhuma peça encontrada com esse filtro.</p>`;
  } else {
    listEl.innerHTML = filteredItems
      .map((item) => {
        const isSelected = state.adminSelectedSku === item.sku;
        const stockNum = Number(item.stock ?? 0);
        const isOut = stockNum <= 0;
        const isLow = stockNum > 0 && stockNum <= 3;
        return `
        <div class="inv-item-card ${isSelected ? 'selected' : ''} ${isOut ? 'inv-card-out-of-stock' : ''}" data-sku="${item.sku}">
          <div class="inv-card-top">
            <span class="inv-sku">${item.sku}</span>
            <span class="inv-stock-pill ${isOut ? 'stock-out' : isLow ? 'stock-low' : ''}">
              ${isOut ? '🚨 SEM ESTOQUE (0 un.)' : isLow ? `⚠️ ${stockNum} em estoque` : `${stockNum} em estoque`}
            </span>
          </div>
          <div>
            <span class="inv-brand">${item.categoryIcon} ${item.brand}</span>
            <h4 class="inv-title">${item.name}</h4>
          </div>
          <div class="inv-quick-metrics">
            <span>Peso: <strong>${item.weightGrams}g</strong></span>
            <strong>${item.price === 0 ? 'Incluso' : formatBRL(item.price)}</strong>
          </div>
          <button class="btn-view-spec" data-spec-sku="${item.sku}">
            🔍 Ver Detalhes &amp; Editar Estoque/Preço
          </button>
        </div>
      `;
      })
      .join('');
  }

  listEl.querySelectorAll('[data-sku]').forEach((card) => {
    card.addEventListener('click', () => {
      state.adminSelectedSku = card.dataset.sku;
      playSfx('nav');
      renderAdminInventory();
    });
  });

  renderAdminSpecDrawer(allItems);
}

function updateInventoryPartPriceAndStock(sku, newPrice, newStock) {
  let updatedPart = null;
  let updatedCatId = null;

  PART_CATEGORIES.forEach((cat) => {
    cat.options.forEach((opt) => {
      if (opt.sku === sku) {
        if (state.userRole === 'admin' && !Number.isNaN(newPrice) && newPrice >= 0) {
          opt.price = Math.round(newPrice);
        }
        if (!Number.isNaN(newStock) && newStock >= 0) {
          opt.stock = Math.round(newStock);
        }
        updatedPart = opt;
        updatedCatId = cat.id;
      }
    });
  });

  if (updatedPart && updatedCatId) {
    saveCatalogToStorage();
    cloudUpsertCatalogPart({ ...updatedPart, categoryId: updatedCatId });
    playSfx('install');
    renderAdminInventory();
    renderGTAMenu();
    renderWorkshopBike();
  }
}

function renderAdminSpecDrawer(allItems) {
  const drawer = document.getElementById('admin-spec-drawer');
  const item = allItems.find((i) => i.sku === state.adminSelectedSku) || allItems[0];
  if (!item) return;

  const sc = item.scores || { weight: 75, price: 75, comfort: 75, maintenance: 75 };
  const isOut = Number(item.stock ?? 0) <= 0;
  const canEditPrice = state.userRole === 'admin';

  drawer.innerHTML = `
    <div class="spec-drawer-header">
      <span class="spec-cat-badge">${item.categoryIcon} ${item.categoryName} • ${item.sku}</span>
      <h3>${item.brand} ${item.name}</h3>
      <p>${item.desc}</p>
    </div>

    <!-- PAINEL DE EDIÇÃO RÁPIDA DE PREÇO E ESTOQUE (ADMIN / OPERADOR) -->
    <div class="admin-edit-part-box">
      <div class="admin-edit-part-head">
        <strong>✏️ Editar Preço &amp; Estoque (${state.userRole === 'admin' ? 'Modo Admin' : 'Modo Operador'})</strong>
        <span class="inv-stock-pill ${isOut ? 'stock-out' : ''}">
          ${isOut ? '🚨 ESGOTADO' : `📦 ${item.stock} un.`}
        </span>
      </div>

      <div class="form-row-2">
        <label class="admin-edit-field">
          <span>Preço de Venda (R$) ${canEditPrice ? '' : '🔒 (Só Admin)'}</span>
          <input
            type="number"
            id="edit-part-price"
            min="0"
            step="10"
            value="${item.price}"
            ${canEditPrice ? '' : 'disabled title="Apenas o perfil Admin pode alterar preços de catálogo"'}
          />
        </label>

        <label class="admin-edit-field">
          <span>Saldo em Estoque (unid.)</span>
          <input
            type="number"
            id="edit-part-stock"
            min="0"
            step="1"
            value="${item.stock}"
          />
        </label>
      </div>

      <div class="admin-edit-quick-actions">
        <button type="button" id="btn-zero-stock" class="btn-quick-stock-zero" title="Simular peça esgotada (0 unidades)">
          🚨 Zerar Estoque (0 un.)
        </button>
        <button type="button" id="btn-add-stock-5" class="btn-quick-stock-add" title="Repor +5 unidades no estoque">
          +5 un. Estoque
        </button>
        <button type="button" id="btn-save-part-edit" class="btn-save-part-inline">
          💾 Salvar Alterações ✓
        </button>
      </div>
    </div>

    <div class="spec-table">
      <div class="spec-table-row">
        <span>Código SKU</span>
        <strong>${item.sku}</strong>
      </div>
      <div class="spec-table-row">
        <span>Fabricante / Marca</span>
        <strong>${item.brand}</strong>
      </div>
      <div class="spec-table-row">
        <span>Preço Unitário</span>
        <strong style="color: var(--emerald);">${item.price === 0 ? 'Incluso' : formatBRL(item.price)}</strong>
      </div>
      <div class="spec-table-row">
        <span>Peso Real Aferido</span>
        <strong style="color: var(--cyan);">${item.weightGrams} g (${(item.weightGrams / 1000).toFixed(2)} kg)</strong>
      </div>
      <div class="spec-table-row">
        <span>Material de Construção</span>
        <strong>${item.material}</strong>
      </div>
      <div class="spec-table-row">
        <span>Dimensões &amp; Padrão</span>
        <strong>${item.dimensions}</strong>
      </div>
      <div class="spec-table-row">
        <span>Compatibilidade</span>
        <strong>${item.compatibility}</strong>
      </div>
      <div class="spec-table-row">
        <span>Saldo em Estoque</span>
        <strong style="color: ${isOut ? 'var(--rose)' : 'var(--emerald)'};">
          ${isOut ? '🚨 0 unidades (SEM ESTOQUE)' : `${item.stock} unidades disponíveis`}
        </strong>
      </div>
    </div>

    <div class="spec-bars-section">
      <h4>Índices Técnicos (Peso, Preço, Conforto e Manutenção)</h4>
      <div class="stat-row">
        <span class="stat-name">Leveza (Peso)</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${sc.weight}%"></div>
        </div>
      </div>
      <div class="stat-row">
        <span class="stat-name">Economia (Preço)</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${sc.price}%"></div>
        </div>
      </div>
      <div class="stat-row">
        <span class="stat-name">Conforto</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${sc.comfort}%"></div>
        </div>
      </div>
      <div class="stat-row">
        <span class="stat-name">Fácil Manutenção</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${sc.maintenance}%"></div>
        </div>
      </div>
    </div>

    <div class="spec-table">
      <div class="spec-table-row" style="flex-direction: column; gap: 0.3rem;">
        <span>📋 Notas de Oficina &amp; Manutenção:</span>
        <strong style="text-align: left; font-weight: 500; color: var(--text-main);">${item.maintenanceNotes}</strong>
      </div>
    </div>
  `;

  document.getElementById('btn-zero-stock').addEventListener('click', () => {
    const priceVal = Number(document.getElementById('edit-part-price').value);
    updateInventoryPartPriceAndStock(item.sku, priceVal, 0);
  });

  document.getElementById('btn-add-stock-5').addEventListener('click', () => {
    const priceVal = Number(document.getElementById('edit-part-price').value);
    const currentStock = Number(document.getElementById('edit-part-stock').value || 0);
    updateInventoryPartPriceAndStock(item.sku, priceVal, currentStock + 5);
  });

  document.getElementById('btn-save-part-edit').addEventListener('click', () => {
    const priceVal = Number(document.getElementById('edit-part-price').value);
    const stockVal = Number(document.getElementById('edit-part-stock').value);
    updateInventoryPartPriceAndStock(item.sku, priceVal, stockVal);
  });
}

// ============================================================================
// ABA DE ADMIN: PEDIDOS, FATURAMENTO (QUANTO VENDEU) & CHAMADOS (FEITO = ENCERRADO)
// ============================================================================
function loadOrdersFromStorage() {
  state.orders = [];
  try {
    const raw = localStorage.getItem(`${STORAGE_ORDERS_KEY}_${state.currentTenantId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        state.orders = parsed;
      }
    }
  } catch (_) {
    state.orders = [];
  }

  if (state.orders.length === 0) {
    const roadModel = BIKE_TYPE_PRESETS.estrada.models[1]; // Mais Leve
    const roadMetrics = calculateBuildMetrics('estrada', roadModel.build);

    const gravelModel = BIKE_TYPE_PRESETS.gravel.models[0]; // Meio Termo
    const gravelMetrics = calculateBuildMetrics('gravel', gravelModel.build);

    const urbanModel = BIKE_TYPE_PRESETS.trabalho.models[3]; // Mais Confortável
    const urbanMetrics = calculateBuildMetrics('trabalho', urbanModel.build);

    const roadDoneModel = BIKE_TYPE_PRESETS.estrada.models[0];
    const roadDoneMetrics = calculateBuildMetrics('estrada', roadDoneModel.build);

    state.orders = [
      {
        id: 'OS-1044',
        customerName: 'Lucas Mendonça',
        bikeName: 'Speed Superleggera Carbon Pro',
        bikeType: 'estrada',
        typeTitle: 'BIKE DE ESTRADA',
        modelName: roadModel.name,
        weight: roadMetrics.weight,
        price: roadMetrics.price,
        status: 'aberto',
        createdAt: 'Hoje, 15:40',
        closedAt: null,
        build: JSON.parse(JSON.stringify(roadModel.build))
      },
      {
        id: 'OS-1043',
        customerName: 'Mariana Ribeiro',
        bikeName: 'Gravel Terra Explorer 45c',
        bikeType: 'gravel',
        typeTitle: 'GRAVEL',
        modelName: gravelModel.name,
        weight: gravelMetrics.weight,
        price: gravelMetrics.price,
        status: 'aberto',
        createdAt: 'Hoje, 13:15',
        closedAt: null,
        build: JSON.parse(JSON.stringify(gravelModel.build))
      },
      {
        id: 'OS-1042',
        customerName: 'Rafael Costa',
        bikeName: 'Commuter Executive Brooks',
        bikeType: 'trabalho',
        typeTitle: 'BIKE P/ IR PRO TRABALHO',
        modelName: urbanModel.name,
        weight: urbanMetrics.weight,
        price: urbanMetrics.price,
        status: 'aberto',
        createdAt: 'Ontem, 18:20',
        closedAt: null,
        build: JSON.parse(JSON.stringify(urbanModel.build))
      },
      {
        id: 'OS-1041',
        customerName: 'Fernanda Alves',
        bikeName: 'Speed All-Rounder Red #01',
        bikeType: 'estrada',
        typeTitle: 'BIKE DE ESTRADA',
        modelName: roadDoneModel.name,
        weight: roadDoneMetrics.weight,
        price: roadDoneMetrics.price,
        status: 'feito',
        createdAt: 'Ontem, 10:05',
        closedAt: 'Ontem, 17:45',
        build: JSON.parse(JSON.stringify(roadDoneModel.build))
      }
    ];
    saveOrdersToStorage();
  }

  if (!state.selectedOrderId && state.orders.length > 0) {
    state.selectedOrderId = state.orders[0].id;
  }

  updateAdminOrdersBadge();
}

function saveOrdersToStorage() {
  try {
    localStorage.setItem(`${STORAGE_ORDERS_KEY}_${state.currentTenantId}`, JSON.stringify(state.orders));
  } catch (_) {
    // Ignorar erro de quota
  }
  updateAdminOrdersBadge();
}

function updateAdminOrdersBadge() {
  const openCount = state.orders.filter((o) => o.status === 'aberto').length;
  const badge = document.getElementById('admin-open-orders-badge');
  if (badge) {
    badge.textContent = openCount;
  }
}

function createOrderTicket({ customerName, bikeName, bikeType, typeTitle, modelName, weight, price, build }) {
  const nextNumber = 1041 + state.orders.length + 1;
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });

  const newOrder = {
    id: `OS-${nextNumber}`,
    customerName: customerName || 'Cliente VeloCustom',
    bikeName: bikeName || `${typeTitle} Custom`,
    bikeType,
    typeTitle,
    modelName,
    weight,
    price,
    status: 'aberto',
    createdAt: dateStr,
    closedAt: null,
    build: JSON.parse(JSON.stringify(build))
  };

  state.orders.unshift(newOrder);
  state.selectedOrderId = newOrder.id;
  saveOrdersToStorage();
  cloudCreateOrder(newOrder);
  return newOrder;
}

function markOrderAsDone(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order || order.status === 'feito') return;

  const now = new Date();
  order.status = 'feito';
  order.closedAt = now.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });

  state.selectedOrderId = order.id;
  saveOrdersToStorage();
  cloudUpdateOrderStatus(order.id, order.status, order.closedAt);
  playSfx('install');
  renderAdminOrders();
}

function switchAdminTab(tabName) {
  const validTabs = ['inventory', 'orders', 'etl'];
  state.adminActiveTab = validTabs.includes(tabName) ? tabName : 'inventory';

  const tabInvBtn = document.getElementById('btn-admin-tab-inventory');
  const tabOrdBtn = document.getElementById('btn-admin-tab-orders');
  const tabEtlBtn = document.getElementById('btn-admin-tab-etl');
  const paneInv = document.getElementById('admin-pane-inventory');
  const paneOrd = document.getElementById('admin-pane-orders');
  const paneEtl = document.getElementById('admin-pane-etl');
  const headerTitle = document.getElementById('admin-header-title');
  const btnNewPart = document.getElementById('btn-open-new-part-modal');
  const btnRunEtl = document.getElementById('btn-run-etl-topbar');

  const isInv = state.adminActiveTab === 'inventory';
  const isOrders = state.adminActiveTab === 'orders';
  const isEtl = state.adminActiveTab === 'etl';

  if (tabInvBtn) tabInvBtn.classList.toggle('active', isInv);
  if (tabOrdBtn) tabOrdBtn.classList.toggle('active', isOrders);
  if (tabEtlBtn) tabEtlBtn.classList.toggle('active', isEtl);

  if (paneInv) paneInv.classList.toggle('hidden', !isInv);
  if (paneOrd) paneOrd.classList.toggle('hidden', !isOrders);
  if (paneEtl) paneEtl.classList.toggle('hidden', !isEtl);

  if (headerTitle) {
    headerTitle.textContent = isEtl
      ? 'ENGENHARIA DE DADOS // DATA LAKE & ETL MEDALLION'
      : isOrders
        ? 'CENTRAL DE PEDIDOS, VENDAS & CHAMADOS'
        : 'INVENTÁRIO DE PEÇAS CADASTRADAS';
  }

  if (btnNewPart) {
    btnNewPart.style.display = isInv && state.userRole === 'admin' ? 'inline-flex' : 'none';
  }
  if (btnRunEtl) {
    btnRunEtl.classList.toggle('hidden', !(isEtl && state.userRole === 'admin'));
  }

  if (isOrders) {
    renderAdminOrders();
  } else if (isEtl) {
    loadEtlDashboardStatus();
  } else {
    renderAdminInventory();
  }
}

function renderAdminOrders() {
  updateAdminOrdersBadge();

  const totalOrders = state.orders.length;
  const openOrders = state.orders.filter((o) => o.status === 'aberto');
  const doneOrders = state.orders.filter((o) => o.status === 'feito');

  const totalRevenueAll = state.orders.reduce((acc, o) => acc + (o.price || 0), 0);
  const doneRevenue = doneOrders.reduce((acc, o) => acc + (o.price || 0), 0);
  const avgTicket = Math.round(totalRevenueAll / Math.max(1, totalOrders));

  const kpiContainer = document.getElementById('admin-orders-kpi-container');
  kpiContainer.innerHTML = `
    <div class="kpi-card" style="border-color: rgba(16, 185, 129, 0.4);">
      <span>💰 Quanto Vendeu (Total de Pedidos)</span>
      <strong style="color: var(--emerald);">${formatBRL(totalRevenueAll)}</strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">${totalOrders} pedidos registrados • Ticket Médio: ${formatBRL(avgTicket)}</small>
    </div>
    <div class="kpi-card">
      <span>✅ Faturamento Concluído (Feitos)</span>
      <strong style="color: var(--cyan);">${formatBRL(doneRevenue)}</strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">${doneOrders.length} chamados entregues e encerrados</small>
    </div>
    <div class="kpi-card" style="border-color: rgba(245, 158, 11, 0.4);">
      <span>🟡 Chamados em Aberto (Fila)</span>
      <strong style="color: var(--accent);">${openOrders.length} ${openOrders.length === 1 ? 'chamado' : 'chamados'}</strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">Aguardando conclusão da oficina</small>
    </div>
    <div class="kpi-card">
      <span>🟢 Chamados Encerrados (Feito)</span>
      <strong>${doneOrders.length} / ${totalOrders}</strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">Taxa de conclusão: ${Math.round((doneOrders.length / Math.max(1, totalOrders)) * 100)}%</small>
    </div>
  `;

  // Atualiza botões de filtro de status
  document.querySelectorAll('#admin-order-status-filters [data-order-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.orderFilter === state.adminOrderStatusFilter);
  });

  const query = state.adminOrderSearchQuery.trim().toLowerCase();
  const filteredOrders = state.orders.filter((order) => {
    const matchStatus =
      state.adminOrderStatusFilter === 'all' || order.status === state.adminOrderStatusFilter;
    const matchQuery =
      !query ||
      order.id.toLowerCase().includes(query) ||
      order.customerName.toLowerCase().includes(query) ||
      order.bikeName.toLowerCase().includes(query) ||
      order.typeTitle.toLowerCase().includes(query);
    return matchStatus && matchQuery;
  });

  const listEl = document.getElementById('admin-orders-list');
  if (filteredOrders.length === 0) {
    listEl.innerHTML = `
      <div class="spec-empty-state" style="grid-column: 1 / -1; background: rgba(24,32,48,0.6); border-radius: 14px; padding: 2.5rem;">
        <span>📋</span>
        <h3>Nenhum chamado encontrado neste filtro</h3>
        <p>Altere o filtro acima ou gere um novo pedido salvando uma bike na Oficina ou na Garagem.</p>
      </div>
    `;
  } else {
    if (!filteredOrders.some((o) => o.id === state.selectedOrderId)) {
      state.selectedOrderId = filteredOrders[0].id;
    }

    listEl.innerHTML = filteredOrders
      .map((order) => {
        const isSelected = order.id === state.selectedOrderId;
        const isDone = order.status === 'feito';
        const svgHtml = buildBikeSVG(order.bikeType, order.build, { interactive: false });

        return `
          <article class="order-ticket-card ${isDone ? 'status-feito' : 'status-aberto'} ${isSelected ? 'selected' : ''}" data-order-id="${order.id}">
            <div class="ticket-top-row">
              <span class="ticket-id-pill">CHAMADO #${order.id}</span>
              <span class="ticket-status-badge ${order.status}">
                ${isDone ? '🟢 FEITO // ENCERRADO' : '🟡 CHAMADO ABERTO'}
              </span>
            </div>

            <div class="ticket-customer-row">
              <small>👤 Cliente: <strong style="color: var(--text-main);">${order.customerName}</strong> • Aberto: ${order.createdAt}</small>
              <h4>${order.bikeName}</h4>
              <small style="color: var(--cyan);">${order.typeTitle} • ${order.modelName}</small>
            </div>

            <div class="ticket-mini-preview">
              ${svgHtml}
            </div>

            <div class="ticket-meta-row">
              <span>Peso: <strong style="color: var(--text-main);">${order.weight} kg</strong></span>
              <strong class="ticket-price">${formatBRL(order.price)}</strong>
            </div>

            <div class="ticket-actions-row">
              ${
                isDone
                  ? `<div class="ticket-done-stamp">✓ PEDIDO ENCERRADO (${order.closedAt || 'Concluído'})</div>`
                  : `<button class="btn-mark-done" data-done-order-id="${order.id}">
                       ✓ Marcar como Feito (Encerrar Pedido)
                     </button>`
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  listEl.querySelectorAll('[data-order-id]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-done-order-id]')) return;
      state.selectedOrderId = card.dataset.orderId;
      playSfx('nav');
      renderAdminOrders();
    });
  });

  listEl.querySelectorAll('[data-done-order-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      markOrderAsDone(btn.dataset.doneOrderId);
    });
  });

  renderAdminOrderDrawer();
}

function renderAdminOrderDrawer() {
  const drawer = document.getElementById('admin-order-drawer');
  const order = state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0];
  if (!order) return;

  const isDone = order.status === 'feito';
  const safeOrderBuild = normalizeBuildConfig(order.build, order.bikeType);
  const svgPreview = buildBikeSVG(order.bikeType, safeOrderBuild, { interactive: false });

  const partsChecklistHtml = PART_CATEGORIES.map((cat) => {
    const sel = safeOrderBuild[cat.id];
    const opt = getOptionData(cat.id, sel.option);
    const colorObj = COLOR_PALETTE.find((c) => c.hex === sel.color);
    const colorName = colorObj ? colorObj.name : sel.color;

    return `
      <div class="garage-spec-part-card">
        <div class="gspc-top">
          <span>${isDone ? '✅' : '🔧'} ${cat.icon} ${cat.name.toUpperCase()}</span>
          <span>SKU: ${opt.sku}</span>
        </div>
        <strong class="gspc-title">${opt.brand} • ${opt.name}</strong>
        <div class="gspc-meta">
          <span>🎨 Cor: <strong style="color: var(--text-main);">${colorName}</strong></span>
          <span>⚖️ ${opt.weightGrams}g</span>
          <span>💰 <strong style="color: var(--emerald);">${opt.price === 0 ? 'Incluso' : formatBRL(opt.price)}</strong></span>
        </div>
      </div>
    `;
  }).join('');

  drawer.innerHTML = `
    <div class="spec-drawer-header">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.35rem;">
        <span class="ticket-id-pill">CHAMADO #${order.id}</span>
        <span class="ticket-status-badge ${order.status}">
          ${isDone ? '🟢 FEITO // PEDIDO ENCERRADO' : '🟡 CHAMADO EM ABERTO'}
        </span>
      </div>
      <h3>${order.bikeName}</h3>
      <p>Cliente: <strong style="color: var(--text-main);">${order.customerName}</strong> • Categoria: <strong>${order.typeTitle}</strong></p>
    </div>

    <div class="garage-card-visual" style="height: 185px;">
      ${svgPreview}
    </div>

    <div class="spec-table">
      <div class="spec-table-row">
        <span>Status do Chamado</span>
        <strong style="color: ${isDone ? 'var(--emerald)' : 'var(--accent)'};">
          ${isDone ? 'FEITO (ENCERRADO)' : 'EM ABERTO (AGUARDANDO OFICINA)'}
        </strong>
      </div>
      <div class="spec-table-row">
        <span>Abertura do Chamado</span>
        <strong>${order.createdAt}</strong>
      </div>
      ${
        isDone
          ? `<div class="spec-table-row">
               <span>Encerrado em</span>
               <strong style="color: var(--emerald);">${order.closedAt}</strong>
             </div>`
          : ''
      }
      <div class="spec-table-row">
        <span>Modelo Base</span>
        <strong>${order.modelName}</strong>
      </div>
      <div class="spec-table-row">
        <span>Peso Total da Montagem</span>
        <strong style="color: var(--cyan);">${order.weight} kg</strong>
      </div>
      <div class="spec-table-row">
        <span>Valor da Venda</span>
        <strong style="color: var(--emerald); font-size: 1.05rem;">${formatBRL(order.price)}</strong>
      </div>
    </div>

    ${
      isDone
        ? `<div class="ticket-done-stamp" style="padding: 0.75rem; font-size: 0.84rem;">
             ✅ CHAMADO CONCLUÍDO E PEDIDO ENCERRADO
           </div>`
        : `<button id="btn-drawer-mark-done" class="btn-mark-done" style="padding: 0.75rem; font-size: 0.9rem;">
             ✓ MARCAR COMO FEITO E ENCERRAR PEDIDO
           </button>`
    }

    <h4 style="font-family: var(--font-display); font-size: 0.82rem; letter-spacing: 1px; color: var(--accent); text-transform: uppercase; margin-top: 0.25rem;">
      Checklist de Peças da Ordem de Serviço (${PART_CATEGORIES.length} Itens)
    </h4>
    <div style="display: flex; flex-direction: column; gap: 0.55rem;">
      ${partsChecklistHtml}
    </div>
  `;

  const drawerDoneBtn = document.getElementById('btn-drawer-mark-done');
  if (drawerDoneBtn) {
    drawerDoneBtn.addEventListener('click', () => {
      markOrderAsDone(order.id);
    });
  }
}

// ============================================================================
// CÂMERA: GIRO 180° + ZOOM COM SCROLL DO MOUSE + ARRASTAR (PAN)
// ============================================================================
function applyCameraTransform(instant = false) {
  const stage = document.getElementById('camera-stage');
  const turntable = document.getElementById('turntable-wrapper');
  const zoomLabel = document.getElementById('zoom-level-label');

  stage.classList.toggle('instant', instant);
  stage.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  turntable.style.transform = `rotateY(${state.rotationDeg}deg)`;
  zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
}

function setBikeRotation(deg) {
  const prevSide = state.rotationDeg > 90;
  state.rotationDeg = Math.max(0, Math.min(180, Number(deg)));
  const newSide = state.rotationDeg > 90;

  document.getElementById('rotation-slider').value = state.rotationDeg;
  applyCameraTransform();

  if (prevSide !== newSide) {
    renderWorkshopBike();
  } else {
    const sideBadge = document.getElementById('side-indicator-badge');
    sideBadge.textContent = newSide
      ? `LADO ESQUERDO (FREIOS A DISCO) • ${state.rotationDeg}°`
      : `LADO DIREITO (TRANSMISSÃO) • ${state.rotationDeg}°`;
  }
}

function toggleRotate180() {
  playSfx('rotate');
  const targetDeg = state.rotationDeg < 90 ? 180 : 0;
  setBikeRotation(targetDeg);
}

function resetCamera() {
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;
  applyCameraTransform();
}

function setupViewportInteractions() {
  const viewport = document.getElementById('bike-viewport');

  viewport.addEventListener(
    'wheel',
    (e) => {
      if (
        e.target.closest('.workshop-ad-poster') ||
        e.target.closest('.osvaldo-dock')
      ) {
        return;
      }
      e.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const cursorX = e.clientX - (rect.left + rect.width / 2);
      const cursorY = e.clientY - (rect.top + rect.height / 2);

      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
      const newZoom = Math.max(0.55, Math.min(3.5, state.zoom * zoomFactor));
      const scaleChange = newZoom / state.zoom;

      state.panX = cursorX - (cursorX - state.panX) * scaleChange;
      state.panY = cursorY - (cursorY - state.panY) * scaleChange;
      state.zoom = newZoom;

      applyCameraTransform(true);
    },
    { passive: false }
  );

  viewport.addEventListener('mousedown', (e) => {
    if (
      e.target.closest('.viewport-controls-bar') ||
      e.target.closest('.quick-part-pills') ||
      e.target.closest('.model-cycle-arrow') ||
      e.target.closest('.preset-model-banner') ||
      e.target.closest('.wizard-stepper-bar') ||
      e.target.closest('.workshop-ad-poster') ||
      e.target.closest('.osvaldo-dock')
    ) {
      return;
    }
    state.isDragging = true;
    state.dragStartX = e.clientX - state.panX;
    state.dragStartY = e.clientY - state.panY;
    viewport.classList.add('dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!state.isDragging) return;
    state.panX = e.clientX - state.dragStartX;
    state.panY = e.clientY - state.dragStartY;
    applyCameraTransform(true);
  });

  window.addEventListener('mouseup', () => {
    if (state.isDragging) {
      state.isDragging = false;
      viewport.classList.remove('dragging');
    }
  });

  window.addEventListener('keydown', (e) => {
    const openModal = document.querySelector('.modal-overlay:not(.hidden)');
    if (openModal) {
      if (e.key === 'Escape' && openModal.id === 'ad-poster-modal') {
        closeAdPosterModal();
      }
      return;
    }

    const activeEl = document.activeElement;
    if (
      activeEl &&
      (activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.tagName === 'SELECT' ||
        activeEl.isContentEditable)
    ) {
      return;
    }

    const workshopActive = document.getElementById('workshop-screen').classList.contains('active');
    if (!workshopActive) return;

    if (e.key === 'r' || e.key === 'R') {
      toggleRotate180();
    } else if (e.key === 'ArrowLeft') {
      if (state.workshopMode === 'wizard') {
        prevWizardStep();
      } else if (state.workshopMode === 'models') {
        applyPresetModel(state.presetModelIndex - 1);
      }
    } else if (e.key === 'ArrowRight') {
      if (state.workshopMode === 'wizard') {
        nextWizardStep();
      } else if (state.workshopMode === 'models') {
        applyPresetModel(state.presetModelIndex + 1);
      }
    } else if (e.key === 'Escape' && state.selectedCategory && state.workshopMode === 'edit') {
      selectCategory(null);
    }
  });
}

// ============================================================================
// NAVEGAÇÃO ENTRE TELAS (INÍCIO, QUIZ, OFICINA, GARAGEM E ADMIN)
// ============================================================================
function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach((s) => {
    s.classList.toggle('active', s.id === screenId);
  });
  document.getElementById('quiz-modal').classList.add('hidden');
}

function goHome() {
  playSfx('nav');
  switchScreen('hero-screen');
  document.getElementById('hero-bike-preview').innerHTML = buildBikeSVG(
    state.bikeType,
    state.build,
    { interactive: false }
  );
}

function openGarageScreen() {
  playSfx('nav');
  switchScreen('garage-screen');
  renderGarageScreen();
}

function openAdminScreen(defaultTab) {
  playSfx('nav');
  switchScreen('admin-screen');
  const targetTab =
    typeof defaultTab === 'string' ? defaultTab : state.adminActiveTab || 'inventory';
  switchAdminTab(targetTab);
}

function selectBikeTypeAndEnterWorkshop(typeKey) {
  const preset = BIKE_TYPE_PRESETS[typeKey];
  if (!preset) return;

  state.bikeType = typeKey;
  state.presetModelIndex = 0; // Começa no Modelo 1: Equilibrado (Meio Termo)
  state.workshopMode = 'models'; // Atalho opcional: 4 Modelos Prontos com as 8 peças montadas
  state.installedParts = createInstalledPartsMap(true);
  state.lastInstalledPart = null;
  state.selectedCategory = null;
  state.rotationDeg = 0;

  const firstModel = preset.models[0];
  state.priorities = { ...firstModel.priorities };
  state.build = JSON.parse(JSON.stringify(firstModel.build));

  document.getElementById('rotation-slider').value = 0;
  document.getElementById('workshop-bike-name').textContent = preset.title;

  switchScreen('workshop-screen');
  resetCamera();
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
  playSfx('install');
}

function randomizeBuild() {
  playSfx('install');
  state.installedParts = createInstalledPartsMap(true);
  state.lastInstalledPart = null;
  PART_CATEGORIES.forEach((cat) => {
    const randomOpt = cat.options[Math.floor(Math.random() * cat.options.length)];
    state.build[cat.id].option = randomOpt.id;
    if (randomOpt.defaultColor) {
      state.build[cat.id].color = randomOpt.defaultColor;
    }
    if (cat.secondaryColorLabel && randomOpt.defaultDecal) {
      state.build[cat.id].secondaryColor = randomOpt.defaultDecal;
    }
  });
  syncBikeTypeFromSelectedFrame();
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
}

function openSummaryModal() {
  playSfx('install');
  const modal = document.getElementById('summary-modal');
  const preview = document.getElementById('summary-bike-preview');
  const list = document.getElementById('summary-parts-list');
  const totalEl = document.getElementById('summary-total-price');
  const titleEl = document.getElementById('summary-title');
  const nameInput = document.getElementById('input-save-bike-name');

  const safeBuild = normalizeBuildConfig(state.build, state.bikeType);
  const preset = BIKE_TYPE_PRESETS[state.bikeType] || BIKE_TYPE_PRESETS.estrada;
  const metrics = calculateBuildMetrics(state.bikeType, safeBuild);

  titleEl.textContent = `${preset.title} (${metrics.weight} kg)`;
  nameInput.value = `${preset.title} Custom #${state.garage.length + 1}`;

  preview.innerHTML = buildBikeSVG(state.bikeType, safeBuild, {
    interactive: false,
    isFlippedLeftSide: state.rotationDeg > 90
  });

  list.innerHTML = PART_CATEGORIES.map((cat, idx) => {
    const sel = safeBuild[cat.id];
    const opt = getOptionData(cat.id, sel.option);
    return `
      <li>
        <span>${idx + 1}. ${cat.icon} ${cat.name}</span>
        <strong>${opt.brand} ${opt.name}</strong>
      </li>
    `;
  }).join('');

  totalEl.textContent = formatBRL(metrics.price);
  modal.classList.remove('hidden');
}

// ============================================================================
// INICIALIZAÇÃO GERAL
// ============================================================================
function init() {
  loadGarageFromStorage();
  loadOrdersFromStorage();

  document.getElementById('hero-bike-preview').innerHTML = buildBikeSVG(
    'estrada',
    BIKE_TYPE_PRESETS.estrada.models[0].build,
    { interactive: false }
  );

  ['estrada', 'trabalho', 'gravel'].forEach((typeKey) => {
    const thumb = document.getElementById(`quiz-thumb-${typeKey}`);
    if (thumb) {
      thumb.innerHTML = buildBikeSVG(typeKey, BIKE_TYPE_PRESETS[typeKey].models[0].build, {
        interactive: false
      });
    }
  });

  const openPresetsModal = () => {
    playSfx('nav');
    document.getElementById('quiz-modal').classList.remove('hidden');
  };

  // Botões de Início: Entrada DIRETA na Oficina Minimalista (Passo 1: Quadro)
  document.getElementById('btn-start-custom').addEventListener('click', startGuidedWorkshopFromScratch);
  document.getElementById('hero-preview-trigger').addEventListener('click', startGuidedWorkshopFromScratch);

  // Atalhos opcionais para Modelos Prontos
  const btnHeroPresets = document.getElementById('btn-hero-presets');
  if (btnHeroPresets) btnHeroPresets.addEventListener('click', openPresetsModal);
  const btnInlinePresets = document.getElementById('btn-inline-presets');
  if (btnInlinePresets) btnInlinePresets.addEventListener('click', openPresetsModal);
  const btnQuizStartScratch = document.getElementById('btn-quiz-start-scratch');
  if (btnQuizStartScratch) btnQuizStartScratch.addEventListener('click', startGuidedWorkshopFromScratch);
  const btnRestartWizard = document.getElementById('btn-restart-wizard');
  if (btnRestartWizard) btnRestartWizard.addEventListener('click', startGuidedWorkshopFromScratch);

  document.getElementById('btn-close-quiz').addEventListener('click', () => {
    document.getElementById('quiz-modal').classList.add('hidden');
  });
  document.getElementById('btn-quiz-go-home').addEventListener('click', goHome);
  document.getElementById('btn-back-home').addEventListener('click', goHome);
  document.getElementById('btn-admin-back-home').addEventListener('click', goHome);
  document.getElementById('btn-garage-back-home').addEventListener('click', goHome);
  document.getElementById('logo-home-trigger').addEventListener('click', goHome);

  // Botões da Aba da Garagem
  document.getElementById('btn-open-garage-hero').addEventListener('click', openGarageScreen);
  document.getElementById('btn-hero-garage').addEventListener('click', openGarageScreen);
  document.getElementById('btn-open-garage-workshop').addEventListener('click', openGarageScreen);
  document.getElementById('btn-admin-go-garage').addEventListener('click', openGarageScreen);
  document.getElementById('btn-garage-go-workshop').addEventListener('click', () => {
    switchScreen('workshop-screen');
    updatePresetModelUI();
    renderGTAMenu();
    renderWorkshopBike();
  });
  document.getElementById('btn-garage-open-admin').addEventListener('click', openAdminScreen);
  document.getElementById('btn-garage-new-bike').addEventListener('click', startGuidedWorkshopFromScratch);

  // Navegação do Passo a Passo Minimalista (Anterior / Próximo)
  const btnWizardPrev = document.getElementById('btn-wizard-prev');
  if (btnWizardPrev) btnWizardPrev.addEventListener('click', prevWizardStep);
  const btnWizardNext = document.getElementById('btn-wizard-next');
  if (btnWizardNext) btnWizardNext.addEventListener('click', nextWizardStep);

  // Setas Laterais ❮ e ❯ para trocar de Modelo Pré-Feito na Oficina + Botão Editar Modelo no Banner
  document.getElementById('btn-prev-model').addEventListener('click', () => {
    applyPresetModel(state.presetModelIndex - 1);
  });
  document.getElementById('btn-next-model').addEventListener('click', () => {
    applyPresetModel(state.presetModelIndex + 1);
  });
  document.getElementById('btn-banner-edit-model').addEventListener('click', () => {
    enterEditModeForModel(state.presetModelIndex);
  });

  // Botões para abrir o Painel Admin (Inventário e Pedidos)
  document.getElementById('btn-open-admin-hero').addEventListener('click', () => openAdminScreen());
  document.getElementById('btn-hero-inventory').addEventListener('click', () => openAdminScreen('inventory'));
  document.getElementById('btn-open-admin-workshop').addEventListener('click', () => openAdminScreen());
  document.getElementById('btn-admin-go-workshop').addEventListener('click', () => {
    switchScreen('workshop-screen');
    updatePresetModelUI();
    renderGTAMenu();
    renderWorkshopBike();
  });

  // Abas internas do Painel Admin (1. Inventário | 2. Pedidos & Chamados | 3. Data Lake & ETL)
  document.getElementById('btn-admin-tab-inventory').addEventListener('click', () => {
    playSfx('nav');
    switchAdminTab('inventory');
  });
  document.getElementById('btn-admin-tab-orders').addEventListener('click', () => {
    playSfx('nav');
    switchAdminTab('orders');
  });
  const btnTabEtl = document.getElementById('btn-admin-tab-etl');
  if (btnTabEtl) {
    btnTabEtl.addEventListener('click', () => {
      playSfx('nav');
      switchAdminTab('etl');
    });
  }

  // Controles da Aba Data Lake & ETL
  const btnRunEtlTop = document.getElementById('btn-run-etl-topbar');
  if (btnRunEtlTop) {
    btnRunEtlTop.addEventListener('click', () => triggerEtlPipelineRun('Admin UI (Barra Superior)'));
  }
  const btnRefreshEtl = document.getElementById('btn-refresh-etl-status');
  if (btnRefreshEtl) {
    btnRefreshEtl.addEventListener('click', () => {
      playSfx('nav');
      loadEtlDashboardStatus();
    });
  }
  document.querySelectorAll('#etl-layer-tabs [data-etl-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.etlView = btn.dataset.etlView;
      playSfx('nav');
      renderAdminEtlPage();
    });
  });

  // Filtros e Busca na Aba de Pedidos / Chamados do Admin
  document.querySelectorAll('#admin-order-status-filters [data-order-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.adminOrderStatusFilter = btn.dataset.orderFilter;
      playSfx('nav');
      renderAdminOrders();
    });
  });

  document.getElementById('admin-order-search-input').addEventListener('input', (e) => {
    state.adminOrderSearchQuery = e.target.value;
    renderAdminOrders();
  });

  // Busca no Inventário Admin
  document.getElementById('admin-search-input').addEventListener('input', (e) => {
    state.adminSearchQuery = e.target.value;
    renderAdminInventory();
  });

  // Modal de Cadastrar Nova Peça no Admin
  const newPartModal = document.getElementById('new-part-modal');
  document.getElementById('btn-open-new-part-modal').addEventListener('click', () => {
    newPartModal.classList.remove('hidden');
  });
  document.getElementById('btn-close-new-part').addEventListener('click', () => {
    newPartModal.classList.add('hidden');
  });
  document.getElementById('btn-cancel-new-part').addEventListener('click', () => {
    newPartModal.classList.add('hidden');
  });

  document.getElementById('form-new-part').addEventListener('submit', (e) => {
    e.preventDefault();
    const catId = document.getElementById('np-category').value;
    const brand = document.getElementById('np-brand').value.trim().toUpperCase();
    const name = document.getElementById('np-name').value.trim();
    const sku = document.getElementById('np-sku').value.trim().toUpperCase();
    const price = Number(document.getElementById('np-price').value);
    const weightGrams = Number(document.getElementById('np-weight-g').value);
    const stock = Number(document.getElementById('np-stock').value);
    const material = document.getElementById('np-material').value.trim();
    const maint = Number(document.getElementById('np-maintenance').value);
    const desc = document.getElementById('np-desc').value.trim();

    const cat = PART_CATEGORIES.find((c) => c.id === catId);
    if (cat) {
      const newOption = {
        id: `custom_${Date.now()}`,
        sku,
        brand,
        name,
        desc,
        price,
        weightGrams,
        stock,
        material,
        dimensions: 'Padrão Oficial VeloCustom',
        compatibility: 'Estrada / Trabalho / Gravel',
        maintenanceNotes: 'Peça cadastrada via Painel Admin.',
        scores: {
          weight: Math.max(20, Math.min(98, Math.round(100 - weightGrams / 35))),
          price: Math.max(20, Math.min(98, Math.round(100 - price / 45))),
          comfort: 82,
          maintenance: maint
        },
        stats: { speed: 8, weight: 8, comfort: 8, terrain: 8 },
        weightKg: (weightGrams - 500) / 1000
      };
      cat.options.push(newOption);
      state.adminSelectedSku = sku;
      saveCatalogToStorage();
      cloudUpsertCatalogPart({ ...newOption, categoryId: catId });
      newPartModal.classList.add('hidden');
      e.target.reset();
      playSfx('install');
      renderAdminInventory();
    }
  });

  // Cards de escolha do atalho opcional "Modelos Prontos"
  document.querySelectorAll('.type-card').forEach((card) => {
    card.addEventListener('click', () => {
      selectBikeTypeAndEnterWorkshop(card.dataset.type);
    });
  });

  // Abas na mesma Oficina (1. Passo a Passo Minimalista vs 2. Visão Livre)
  const tabModeWizard = document.getElementById('tab-mode-wizard');
  if (tabModeWizard) {
    tabModeWizard.addEventListener('click', () => {
      setWorkshopMode('wizard');
    });
  }
  document.getElementById('tab-mode-edit').addEventListener('click', () => {
    setWorkshopMode('edit');
  });

  // Botão Modelos Prontos e Voltar no Submenu da Oficina
  document.getElementById('btn-back-type').addEventListener('click', openPresetsModal);
  document.getElementById('btn-back-categories').addEventListener('click', () => {
    if (state.workshopMode === 'edit' && state.selectedCategory) {
      selectCategory(null);
    } else {
      setWorkshopMode('wizard');
    }
  });

  document.getElementById('btn-rotate-180').addEventListener('click', toggleRotate180);
  document.getElementById('rotation-slider').addEventListener('input', (e) => {
    setBikeRotation(e.target.value);
  });

  document.getElementById('btn-zoom-in').addEventListener('click', () => {
    state.zoom = Math.min(3.5, state.zoom * 1.2);
    applyCameraTransform();
  });

  document.getElementById('btn-zoom-out').addEventListener('click', () => {
    state.zoom = Math.max(0.55, state.zoom / 1.2);
    applyCameraTransform();
  });

  document.getElementById('btn-reset-camera').addEventListener('click', resetCamera);
  document.getElementById('btn-random-build').addEventListener('click', randomizeBuild);

  const btnAutoFocus = document.getElementById('btn-AutoFocus');
  btnAutoFocus.addEventListener('click', () => {
    state.autoFocusPart = !state.autoFocusPart;
    btnAutoFocus.classList.toggle('active', state.autoFocusPart);
    btnAutoFocus.textContent = `🎯 Foco: ${state.autoFocusPart ? 'ON' : 'OFF'}`;
  });

  const btnSound = document.getElementById('btn-toggle-sound');
  btnSound.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    btnSound.classList.toggle('active', state.soundEnabled);
    btnSound.textContent = `🔊 Som: ${state.soundEnabled ? 'ON' : 'OFF'}`;
  });

  const btnBlueprint = document.getElementById('btn-toggle-blueprint');
  if (btnBlueprint) {
    btnBlueprint.addEventListener('click', () => {
      state.showGeometryOverlay = !state.showGeometryOverlay;
      btnBlueprint.classList.toggle('active', state.showGeometryOverlay);
      btnBlueprint.textContent = `📐 Cotas: ${state.showGeometryOverlay ? 'ON' : 'OFF'}`;
      playSfx('nav');
      renderWorkshopBike();
    });
  }

  // Modal de Salvar na Garagem
  document.getElementById('btn-finish-build').addEventListener('click', openSummaryModal);
  document.getElementById('btn-close-summary').addEventListener('click', () => {
    document.getElementById('summary-modal').classList.add('hidden');
  });
  document.getElementById('btn-keep-editing').addEventListener('click', () => {
    document.getElementById('summary-modal').classList.add('hidden');
  });
  document.getElementById('btn-confirm-order').addEventListener('click', () => {
    const customName = document.getElementById('input-save-bike-name').value.trim();
    const customerInput = document.getElementById('input-order-customer-name');
    const customerName = customerInput ? customerInput.value.trim() : 'Cliente VeloCustom';

    const preset = BIKE_TYPE_PRESETS[state.bikeType];
    const currentModel = preset.models[state.presetModelIndex];
    const metrics = calculateBuildMetrics();

    saveCurrentBikeToGarage(customName);
    createOrderTicket({
      customerName: customerName || 'Cliente VeloCustom',
      bikeName: customName || `${preset.title} • ${currentModel.shortLabel}`,
      bikeType: state.bikeType,
      typeTitle: preset.title,
      modelName: currentModel.name,
      weight: metrics.weight,
      price: metrics.price,
      build: state.build
    });

    playSfx('install');
    document.getElementById('summary-modal').classList.add('hidden');
    openGarageScreen();
  });

  setupViewportInteractions();
  setupSaaSCloudFeatures();
  initWorkshopAdPoster();
  initOsvaldoAssistant();
}

// ============================================================================
// INTEGRAÇÃO SAAS MULTI-TENANT + AWS LAMBDA / DYNAMODB / S3 / SQS (LOCALSTACK)
// ============================================================================
function resolveCloudApiBase() {
  const cfg = window.VELOCUSTOM_CLOUD_CONFIG || {};
  if (cfg.apiGatewayUrl && cfg.apiGatewayUrl.startsWith('http')) {
    return cfg.apiGatewayUrl.replace(/\/$/, '') + '/api';
  }
  if (window.location.protocol.startsWith('http')) {
    return '/api';
  }
  return '';
}

async function cloudApiRequest(path, options = {}) {
  const baseUrl = resolveCloudApiBase();
  if (!baseUrl) return null;

  try {
    const resp = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-Tenant-Id': state.currentTenantId,
        ...(options.headers || {})
      }
    });
    if (!resp.ok) return null;
    return await resp.json();
  } catch (_) {
    return null;
  }
}

function resetCatalogToSnapshot() {
  PART_CATEGORIES.forEach((cat) => {
    const snapCat = BASE_CATALOG_SNAPSHOT.find((c) => c.id === cat.id);
    if (snapCat) {
      cat.options = JSON.parse(JSON.stringify(snapCat.options));
    }
  });
  loadCatalogFromStorage();
}

function saveCatalogToStorage() {
  try {
    const flat = [];
    PART_CATEGORIES.forEach((cat) => {
      cat.options.forEach((opt) => {
        flat.push({ ...opt, categoryId: cat.id });
      });
    });
    localStorage.setItem(`${STORAGE_CATALOG_KEY}_${state.currentTenantId}`, JSON.stringify(flat));
  } catch (_) {
    // Ignorar erro de quota
  }
}

function loadCatalogFromStorage() {
  try {
    const raw = localStorage.getItem(`${STORAGE_CATALOG_KEY}_${state.currentTenantId}`);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      PART_CATEGORIES.forEach((cat) => {
        const catParts = parsed.filter((item) => item.categoryId === cat.id);
        if (catParts.length > 0) {
          cat.options = catParts;
        }
      });
    }
  } catch (_) {
    // Ignorar erro
  }
}

function getFlatCatalogForSeed() {
  const flat = [];
  BASE_CATALOG_SNAPSHOT.forEach((cat) => {
    cat.options.forEach((opt) => {
      flat.push({
        ...opt,
        categoryId: cat.id
      });
    });
  });
  return flat;
}

function updateCloudStatusBadge(isOnline, subtitle = '') {
  state.cloudOnline = isOnline;
  const indicator = document.getElementById('cloud-status-indicator');
  const textEl = document.getElementById('cloud-status-text');
  if (!indicator || !textEl) return;

  indicator.classList.toggle('online', isOnline);
  indicator.classList.toggle('offline', !isOnline);
  textEl.textContent = isOnline
    ? `AWS LocalStack Online (Lambda • DynamoDB • S3 • SQS)${subtitle ? ' • ' + subtitle : ''}`
    : 'Modo Local (Inicie o Docker + LocalStack p/ AWS Lambda & DynamoDB)';
}

function syncTenantDropdownUI() {
  const sel = document.getElementById('saas-tenant-select');
  if (!sel) return;
  sel.innerHTML = state.tenants
    .map(
      (t) => `
    <option value="${t.tenantId}" ${t.tenantId === state.currentTenantId ? 'selected' : ''}>
      ${t.name} (${t.plan || 'PRO'})
    </option>
  `
    )
    .join('');
}

async function syncTenantWithCloud(tenantId = state.currentTenantId) {
  state.currentTenantId = tenantId;
  resetCatalogToSnapshot();
  loadGarageFromStorage();
  loadOrdersFromStorage();

  // 1. Faz seed automático na partição da oficina no DynamoDB caso esteja vazia
  const seedResp = await cloudApiRequest('/seed', {
    method: 'POST',
    body: JSON.stringify({
      tenantId,
      catalog: getFlatCatalogForSeed(),
      garage: state.garage,
      orders: state.orders
    })
  });

  if (!seedResp) {
    updateCloudStatusBadge(false);
    refreshAllScreensAfterTenantSwitch();
    return;
  }

  // 2. Busca o estado oficial da oficina nas 4 tabelas do DynamoDB + recibos do S3
  const cloudState = await cloudApiRequest(`/state?tenantId=${encodeURIComponent(tenantId)}`);
  if (cloudState && cloudState.tenantId) {
    if (Array.isArray(cloudState.tenants) && cloudState.tenants.length > 0) {
      state.tenants = cloudState.tenants;
      syncTenantDropdownUI();
    }

    if (Array.isArray(cloudState.catalog) && cloudState.catalog.length > 0) {
      PART_CATEGORIES.forEach((cat) => {
        const catParts = cloudState.catalog.filter((item) => item.categoryId === cat.id);
        if (catParts.length > 0) {
          cat.options = catParts;
        }
      });
    }

    if (Array.isArray(cloudState.garage)) {
      state.garage = cloudState.garage;
      saveGarageToStorage();
    }

    if (Array.isArray(cloudState.orders)) {
      state.orders = cloudState.orders;
      saveOrdersToStorage();
    }

    state.s3Receipts = Array.isArray(cloudState.s3Receipts) ? cloudState.s3Receipts : [];
    updateCloudStatusBadge(true, `Oficina: ${tenantId}`);
  }

  refreshAllScreensAfterTenantSwitch();
}

function refreshAllScreensAfterTenantSwitch() {
  if (state.garage.length > 0) {
    state.selectedGarageBikeId = state.garage[0].id;
  }
  if (state.orders.length > 0) {
    state.selectedOrderId = state.orders[0].id;
  }
  updateGarageCountBadges();
  updateAdminOrdersBadge();
  renderGTAMenu();
  renderWorkshopBike();
  if (typeof refreshWorkshopAdsForTenant === 'function') {
    refreshWorkshopAdsForTenant();
  }
  if (document.getElementById('garage-screen').classList.contains('active')) {
    renderGarageScreen();
  }
  if (document.getElementById('admin-screen').classList.contains('active')) {
    if (state.adminActiveTab === 'orders') {
      renderAdminOrders();
    } else {
      renderAdminInventory();
    }
  }
}

async function cloudUpsertCatalogPart(partWithCat) {
  await cloudApiRequest('/catalog', {
    method: 'POST',
    body: JSON.stringify({
      tenantId: state.currentTenantId,
      part: partWithCat
    })
  });
}

async function cloudSaveGarageBike(bikeEntry) {
  await cloudApiRequest('/garage', {
    method: 'POST',
    body: JSON.stringify({
      tenantId: state.currentTenantId,
      bike: bikeEntry
    })
  });
}

async function cloudDeleteGarageBike(bikeId) {
  await cloudApiRequest(
    `/garage?tenantId=${encodeURIComponent(state.currentTenantId)}&bikeId=${encodeURIComponent(bikeId)}`,
    { method: 'DELETE' }
  );
}

async function cloudCreateOrder(orderEntry) {
  const res = await cloudApiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify({
      tenantId: state.currentTenantId,
      order: orderEntry
    })
  });
  if (res && res.ok) {
    // Aguarda 600ms para o Worker Lambda (acionado pelo SQS) dar baixa no estoque no DynamoDB e salvar no S3
    setTimeout(() => {
      syncTenantWithCloud(state.currentTenantId);
    }, 600);
  }
}

async function cloudUpdateOrderStatus(orderId, status, closedAt) {
  await cloudApiRequest('/orders', {
    method: 'PATCH',
    body: JSON.stringify({
      tenantId: state.currentTenantId,
      orderId,
      status,
      closedAt
    })
  });
}

function renderCloudModal() {
  const kpiGrid = document.getElementById('cloud-kpi-grid');
  const s3List = document.getElementById('cloud-s3-list');
  if (!kpiGrid || !s3List) return;

  const totalCatalog = getAllInventoryItems().length;
  kpiGrid.innerHTML = `
    <div class="kpi-card">
      <span>Status AWS / LocalStack</span>
      <strong style="color: ${state.cloudOnline ? 'var(--emerald)' : 'var(--accent)'}; font-size: 1.1rem;">
        ${state.cloudOnline ? '🟢 ONLINE (4566)' : '🟡 LOCAL FALLBACK'}
      </strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">Terraform IaC + 2 Lambdas Python</small>
    </div>
    <div class="kpi-card">
      <span>DynamoDB: Oficinas (Tenants)</span>
      <strong>${state.tenants.length} lojas</strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">Tabela: velocustom-tenants</small>
    </div>
    <div class="kpi-card">
      <span>DynamoDB: Peças &amp; Pedidos</span>
      <strong>${totalCatalog} SKUs / ${state.orders.length} #OS</strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">Partição: ${state.currentTenantId}</small>
    </div>
    <div class="kpi-card">
      <span>S3 + SQS Worker Lambda</span>
      <strong style="color: var(--cyan);">${state.s3Receipts.length} recibos</strong>
      <small style="font-size: 0.72rem; color: var(--text-muted);">Bucket: velocustom-saas-assets</small>
    </div>
  `;

  if (state.s3Receipts.length === 0) {
    s3List.innerHTML = `
      <div class="cloud-s3-item">
        <span>Nenhum recibo S3 listado ainda para <strong>${state.currentTenantId}</strong>. Crie um pedido para acionar o SQS + Lambda Worker!</span>
      </div>
    `;
  } else {
    s3List.innerHTML = state.s3Receipts
      .map(
        (obj) => `
      <div class="cloud-s3-item">
        <code>s3://velocustom-saas-assets/${obj.key}</code>
        <span>${obj.size} bytes</span>
      </div>
    `
      )
      .join('');
  }
}

function applyUserRoleUI(role = state.userRole) {
  state.userRole = role;

  const roleSelect = document.getElementById('saas-role-select');
  if (roleSelect) {
    roleSelect.value = role;
    roleSelect.classList.remove('role-cliente', 'role-operador', 'role-admin');
    roleSelect.classList.add(`role-${role}`);
  }

  const isClient = role === 'cliente';
  const isOperator = role === 'operador';
  const isAdmin = role === 'admin';

  const btnAdminHero = document.getElementById('btn-open-admin-hero');
  const btnHeroInventory = document.getElementById('btn-hero-inventory');
  const btnAdminWorkshop = document.getElementById('btn-open-admin-workshop');
  const btnGarageAdmin = document.getElementById('btn-garage-open-admin');
  const btnNewTenant = document.getElementById('btn-new-tenant-quick');
  const btnNewPart = document.getElementById('btn-open-new-part-modal');
  const adminHeaderTag = document.getElementById('admin-header-tag');

  // Visibilidade de botões de gestão nas páginas (Cliente não vê botões de Admin/Operador)
  [btnAdminHero, btnHeroInventory, btnAdminWorkshop, btnGarageAdmin].forEach((btn) => {
    if (btn) {
      btn.style.display = isClient ? 'none' : '';
    }
  });

  if (btnAdminHero) {
    btnAdminHero.innerHTML = isOperator
      ? '<span>🔧</span> Painel Operador (Estoque &amp; Fila #OS)'
      : '<span>📦</span> Painel Admin (Inventário &amp; Pedidos)';
  }
  if (btnHeroInventory) {
    btnHeroInventory.textContent = isOperator ? '🔧 Fila #OS & Estoque (Operador)' : '📋 Inventário (Admin)';
  }
  if (btnAdminWorkshop) {
    btnAdminWorkshop.textContent = isOperator ? '🔧 Operador (#OS)' : '📦 Inventário';
  }
  if (btnGarageAdmin) {
    btnGarageAdmin.textContent = isOperator ? '🔧 Painel Operador' : '📦 Inventário Admin';
  }

  // Apenas Admin pode provisionar novas oficinas (Tenants), cadastrar SKUs ou disparar pipelines ETL
  if (btnNewTenant) {
    btnNewTenant.style.display = isAdmin ? '' : 'none';
  }
  if (btnNewPart) {
    btnNewPart.style.display = isAdmin && state.adminActiveTab === 'inventory' ? 'inline-flex' : 'none';
  }
  const btnRunEtlTop = document.getElementById('btn-run-etl-topbar');
  if (btnRunEtlTop) {
    btnRunEtlTop.classList.toggle('hidden', !(isAdmin && state.adminActiveTab === 'etl'));
  }

  if (adminHeaderTag) {
    adminHeaderTag.textContent = isOperator
      ? 'MODO OPERADOR DA OFICINA // FILA #OS & CONTROLE DE ESTOQUE'
      : 'PAINEL ADMINISTRATIVO COMPLETO // VELOCUSTOM';
  }

  // Se o usuário mudar para visão de Cliente enquanto estiver na tela de Admin, redireciona para o Início
  if (isClient && document.getElementById('admin-screen').classList.contains('active')) {
    goHome();
  }

  // Atualiza Oficina e Painel Admin para refletir permissões do perfil ativo
  renderGTAMenu();
  if (typeof syncAdModalAdminVisibility === 'function') {
    syncAdModalAdminVisibility();
  }
  if (document.getElementById('admin-screen').classList.contains('active')) {
    if (state.adminActiveTab === 'orders') {
      renderAdminOrders();
    } else if (state.adminActiveTab === 'etl') {
      renderAdminEtlPage();
    } else {
      renderAdminInventory();
    }
  }
}

function setupSaaSCloudFeatures() {
  syncTenantDropdownUI();
  applyUserRoleUI(state.userRole);

  const roleSelect = document.getElementById('saas-role-select');
  if (roleSelect) {
    roleSelect.addEventListener('change', (e) => {
      playSfx('nav');
      applyUserRoleUI(e.target.value);
    });
  }

  const tenantSelect = document.getElementById('saas-tenant-select');
  if (tenantSelect) {
    tenantSelect.addEventListener('change', (e) => {
      playSfx('install');
      syncTenantWithCloud(e.target.value);
    });
  }

  const cloudModal = document.getElementById('cloud-saas-modal');
  const openCloudModal = async () => {
    playSfx('nav');
    cloudModal.classList.remove('hidden');
    await syncTenantWithCloud(state.currentTenantId);
    renderCloudModal();
  };

  document.getElementById('btn-open-cloud-modal').addEventListener('click', openCloudModal);
  document.getElementById('btn-new-tenant-quick').addEventListener('click', openCloudModal);
  document.getElementById('btn-close-cloud-modal').addEventListener('click', () => {
    cloudModal.classList.add('hidden');
  });
  document.getElementById('btn-refresh-cloud-status').addEventListener('click', async () => {
    playSfx('nav');
    await syncTenantWithCloud(state.currentTenantId);
    renderCloudModal();
  });

  document.getElementById('form-new-tenant').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('nt-name').value.trim();
    const city = document.getElementById('nt-city').value.trim();
    const plan = document.getElementById('nt-plan').value;
    if (!name) return;

    const slug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newTenantId = `${slug}-${Math.floor(100 + Math.random() * 900)}`;

    const newTenant = {
      tenantId: newTenantId,
      name,
      city,
      plan,
      createdAt: new Date().toLocaleDateString('pt-BR')
    };

    await cloudApiRequest('/tenants', {
      method: 'POST',
      body: JSON.stringify(newTenant)
    });

    state.tenants.push(newTenant);
    state.currentTenantId = newTenantId;
    syncTenantDropdownUI();
    e.target.reset();
    playSfx('install');
    await syncTenantWithCloud(newTenantId);
    renderCloudModal();
  });

  // Inicializa conexão com o LocalStack em background
  syncTenantWithCloud(state.currentTenantId);
}

// ============================================================================
// PÁGINA DATA LAKE & PIPELINE ETL MEDALLION NO PAINEL ADMIN
// ============================================================================
function buildLocalFallbackEtlSnapshot() {
  const gold = window.VELOCUSTOM_ETL_GOLD || { frames: [], forks: [], stats: { totalFrames: 0, totalForks: 0, uniqueBrands: 0 } };
  const frameCat = PART_CATEGORIES.find((c) => c.id === 'quadro');
  const forkCat = PART_CATEGORIES.find((c) => c.id === 'garfo');
  const frames = (frameCat && frameCat.options) || gold.frames || [];
  const forks = (forkCat && forkCat.options) || gold.forks || [];

  return {
    ok: true,
    isFallback: true,
    localstackOnline: state.cloudOnline,
    localstackEndpoint: state.cloudOnline ? 'http://localhost:4566' : 'Modo Local (sem servidor Python :8080)',
    dropzoneFiles: [],
    layers: {
      bronze: {
        framesCount: frames.length,
        forksCount: forks.length,
        files: ['frames_raw_latest.json', 'forks_raw_latest.json'],
        sampleFrames: frames,
        sampleForks: forks
      },
      silver: {
        framesCount: frames.length,
        forksCount: forks.length,
        qualityReport: {
          transformedAt: gold.generatedAt || new Date().toISOString(),
          framesValid: frames.length,
          forksValid: forks.length,
          rejectedCount: 0,
          rejectedRecords: []
        },
        frames,
        forks
      },
      gold: {
        generatedAt: gold.generatedAt || new Date().toISOString(),
        stats: {
          totalFrames: frames.length,
          totalForks: forks.length,
          uniqueBrands: new Set([...frames, ...forks].map((i) => i.brand)).size,
          hdFrameSprites: frames.filter((f) => f.sprite && f.sprite.url).length,
          hdForkSprites: forks.filter((fk) => fk.sprite && fk.sprite.url).length,
          hdComponentSprites: PART_CATEGORIES.filter((c) => c.id !== 'quadro' && c.id !== 'garfo').reduce(
            (acc, c) => acc + c.options.filter((o) => o.sprite && o.sprite.url).length,
            0
          )
        },
        frames,
        forks,
        componentSprites: gold.componentSprites || {}
      }
    },
    history: state.etlHistory || []
  };
}

function hydrateLiveCatalogFromEtlGold(goldFrames, goldForks, goldComponentSprites = null) {
  const frameCat = PART_CATEGORIES.find((c) => c.id === 'quadro');
  const forkCat = PART_CATEGORIES.find((c) => c.id === 'garfo');
  if (frameCat && Array.isArray(goldFrames) && goldFrames.length > 0) {
    frameCat.options = JSON.parse(JSON.stringify(goldFrames));
  }
  if (forkCat && Array.isArray(goldForks) && goldForks.length > 0) {
    forkCat.options = JSON.parse(JSON.stringify(goldForks));
  }
  if (goldComponentSprites) {
    applyComponentSpritesToCatalog(goldComponentSprites);
  }
  saveCatalogToStorage();
  renderGTAMenu();
  renderWorkshopBike();
}

async function loadEtlDashboardStatus() {
  if (window.location.protocol.startsWith('http')) {
    try {
      const resp = await fetch('/api/etl/status');
      if (resp.ok) {
        const data = await resp.json();
        state.etlSnapshot = data;
        if (Array.isArray(data.history) && data.history.length > 0) {
          state.etlHistory = data.history;
          if (data.history[0].logs && state.etlLogs.length <= 1) {
            state.etlLogs = data.history[0].logs;
          }
        }
        renderAdminEtlPage();
        return;
      }
    } catch (_) {
      // Fallback para snapshot local em memória
    }
  }
  state.etlSnapshot = buildLocalFallbackEtlSnapshot();
  renderAdminEtlPage();
}

async function triggerEtlPipelineRun(triggerLabel = 'Admin UI (Botão Manual)') {
  if (state.etlRunningStage) return;

  playSfx('install');
  const nowStr = new Date().toLocaleTimeString('pt-BR');
  state.etlLogs = [`[${nowStr}] 🚀 Disparando Pipeline ETL Medallion (${triggerLabel})...`];
  state.etlRunningStage = 'bronze';
  renderAdminEtlPage();

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  await wait(320);
  state.etlLogs.push(`[${nowStr}] 🥉 Camada BRONZE: Extraindo JSONs de fabricantes + CSVs em etl/sources/dropzone/...`);
  state.etlRunningStage = 'silver';
  renderAdminEtlPage();

  let serverResult = null;
  if (window.location.protocol.startsWith('http')) {
    try {
      const resp = await fetch('/api/etl/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trigger: triggerLabel })
      });
      if (resp.ok) {
        serverResult = await resp.json();
      }
    } catch (_) {
      serverResult = null;
    }
  }

  await wait(320);
  state.etlLogs.push(`[${nowStr}] 🥈 Camada SILVER: Validando geometrias físicas (HTA, Stack, Reach, ATC, Rake)...`);
  state.etlRunningStage = 'gold';
  renderAdminEtlPage();

  await wait(320);
  state.etlRunningStage = 'ddb';
  renderAdminEtlPage();
  await wait(260);

  if (serverResult && serverResult.ok) {
    state.etlSnapshot = serverResult;
    if (serverResult.lastRun && Array.isArray(serverResult.lastRun.logs)) {
      state.etlLogs = serverResult.lastRun.logs;
    }
    if (Array.isArray(serverResult.history)) {
      state.etlHistory = serverResult.history;
    }
    if (serverResult.layers && serverResult.layers.gold) {
      hydrateLiveCatalogFromEtlGold(
        serverResult.layers.gold.frames,
        serverResult.layers.gold.forks,
        serverResult.layers.gold.componentSprites
      );
    }
  } else {
    // Execução local em memória quando aberto via file:// sem o servidor Python (:8080)
    const snap = buildLocalFallbackEtlSnapshot();
    const g = snap.layers.gold;
    const localRun = {
      runId: `ETL-LOCAL-${Date.now().toString().slice(-5)}`,
      executedAt: new Date().toLocaleString('pt-BR'),
      trigger: `${triggerLabel} (Simulação Browser)`,
      durationMs: 920,
      destination: 'Memória do Navegador (inicie http://localhost:8080 p/ gravar no S3/DynamoDB)',
      bronzeFrames: g.frames.length,
      bronzeForks: g.forks.length,
      silverValid: g.frames.length + g.forks.length,
      silverRejected: 0,
      goldTotal: g.frames.length + g.forks.length,
      dynamodbWritten: 0
    };
    state.etlLogs.push(
      `[${nowStr}] 🥇 Camada GOLD: ${g.frames.length} quadros + ${g.forks.length} garfos validados e prontos na Oficina!`,
      `[${nowStr}] 💡 Dica: Para gravar no S3 e DynamoDB do LocalStack pelo botão, acesse via http://localhost:8080 (docker compose up -d ou python backend/dev_gateway.py).`
    );
    state.etlHistory.unshift(localRun);
    snap.history = state.etlHistory;
    state.etlSnapshot = snap;
  }

  state.etlRunningStage = null;
  playSfx('install');
  renderAdminEtlPage();
}

async function submitDropzoneFrameAndRunEtl(payload) {
  playSfx('install');
  if (window.location.protocol.startsWith('http')) {
    try {
      const resp = await fetch('/api/etl/dropzone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        const result = await resp.json();
        state.etlSnapshot = result;
        state.etlLogs = (result.lastRun && result.lastRun.logs) || state.etlLogs;
        state.etlHistory = result.history || state.etlHistory;
        if (result.layers && result.layers.gold) {
          hydrateLiveCatalogFromEtlGold(
            result.layers.gold.frames,
            result.layers.gold.forks,
            result.layers.gold.componentSprites
          );
        }
        state.etlView = 'logs';
        renderAdminEtlPage();
        return;
      }
    } catch (_) {
      // Continua para inserção em memória
    }
  }

  // Fallback local se estiver aberto em file://
  const frameCat = PART_CATEGORIES.find((c) => c.id === 'quadro');
  if (frameCat) {
    const newFrame = {
      id: `dz_${Date.now()}`,
      sku: payload.sku.toUpperCase(),
      categoryId: 'quadro',
      brand: payload.brand.toUpperCase(),
      name: payload.name,
      desc: payload.desc,
      price: Number(payload.price_brl),
      weightGrams: Number(payload.weight_g),
      weightKg: Number(payload.weight_g) / 1000,
      stock: Number(payload.stock),
      material: payload.material,
      categoryStyle: payload.category_style,
      geometryType: payload.category_style === 'mtb' ? 'gravel' : payload.category_style,
      tubeProfile: payload.tube_profile,
      defaultColor: payload.default_color,
      defaultDecal: '#f8fafc',
      geometry: {
        stackMm: Number(payload.stack_mm),
        reachMm: Number(payload.reach_mm),
        headTubeAngle: Number(payload.head_tube_angle_deg),
        seatTubeAngle: 73.5,
        headTubeLengthMm: 138,
        seatTubeLengthMm: 490,
        chainstayMm: Number(payload.chainstay_mm),
        bbDropMm: 72,
        wheelbaseMm: Number(payload.wheelbase_mm),
        droppedSeatstayRatio: 0.76
      },
      dimensions: `Stack ${payload.stack_mm}mm • Reach ${payload.reach_mm}mm • HTA ${payload.head_tube_angle_deg}°`,
      compatibility: 'Ingerido via Dropzone ETL',
      maintenanceNotes: 'Quadro ingerido pelo console ETL.',
      scores: { weight: 88, price: 65, comfort: 78, maintenance: 82 },
      stats: { speed: 12, weight: 10, comfort: 6, terrain: 6 }
    };
    frameCat.options.push(newFrame);
    saveCatalogToStorage();
  }
  state.etlView = 'logs';
  await triggerEtlPipelineRun(`Dropzone CSV (${payload.brand} ${payload.name})`);
}

async function saveSpriteAnchorsAndRunEtl(kind, itemId, anchors) {
  playSfx('install');
  if (window.location.protocol.startsWith('http')) {
    try {
      const resp = await fetch('/api/etl/anchors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entityType: kind, itemId, kind, id: itemId, anchors })
      });
      if (resp.ok) {
        const result = await resp.json();
        state.etlSnapshot = result;
        state.etlLogs = (result.lastRun && result.lastRun.logs) || state.etlLogs;
        state.etlHistory = result.history || state.etlHistory;
        state.etlAnchorDraft = null;
        if (result.layers && result.layers.gold) {
          hydrateLiveCatalogFromEtlGold(
            result.layers.gold.frames,
            result.layers.gold.forks,
            result.layers.gold.componentSprites
          );
        }
        renderAdminEtlPage();
        return;
      }
    } catch (_) {
      // Fallback para atualização em memória (modo file://)
    }
  }

  // Fallback local em memória quando aberto via file://
  const catId = SPRITE_ENTITY_TO_CAT[kind] || 'quadro';
  const cat = PART_CATEGORIES.find((c) => c.id === catId);
  const opt = cat && cat.options.find((o) => o.id === itemId);
  if (opt && opt.sprite) {
    opt.sprite.anchors = JSON.parse(JSON.stringify(anchors));
    saveCatalogToStorage();
  }
  if (state.etlSnapshot && state.etlSnapshot.layers && state.etlSnapshot.layers.gold) {
    if (kind === 'frames' || kind === 'forks') {
      const list = state.etlSnapshot.layers.gold[kind] || [];
      const goldItem = list.find((i) => i.id === itemId);
      if (goldItem && goldItem.sprite) {
        goldItem.sprite.anchors = JSON.parse(JSON.stringify(anchors));
      }
    } else if (state.etlSnapshot.layers.gold.componentSprites && state.etlSnapshot.layers.gold.componentSprites[kind]) {
      const sp = state.etlSnapshot.layers.gold.componentSprites[kind][itemId];
      if (sp) sp.anchors = JSON.parse(JSON.stringify(anchors));
    }
  }
  state.etlAnchorDraft = null;
  state.etlLogs.push(
    `[${new Date().toLocaleTimeString('pt-BR')}] ⚓ Âncoras de ${kind}/${itemId} atualizadas na Oficina (inicie http://localhost:8080 p/ persistir em sprite_anchors.json).`
  );
  renderWorkshopBike();
  renderAdminEtlPage();
}

function renderAdminEtlPage() {
  if (!state.etlSnapshot) {
    state.etlSnapshot = buildLocalFallbackEtlSnapshot();
  }

  document.querySelectorAll('#etl-layer-tabs [data-etl-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.etlView === state.etlView);
  });

  renderEtlMedallionFlow();
  renderEtlInspectorPanel();
  renderEtlControlDrawer();
}

function renderEtlMedallionFlow() {
  const container = document.getElementById('etl-medallion-flow');
  if (!container) return;

  const snap = state.etlSnapshot;
  const bronze = snap.layers.bronze;
  const silver = snap.layers.silver;
  const gold = snap.layers.gold;
  const qr = silver.qualityReport || { framesValid: silver.framesCount, forksValid: silver.forksCount, rejectedCount: 0 };
  const hdFrames = (gold.frames || []).filter((f) => f.sprite && f.sprite.url).length;
  const hdForks = (gold.forks || []).filter((fk) => fk.sprite && fk.sprite.url).length;
  const hdComp = PART_CATEGORIES.filter((c) => c.id !== 'quadro' && c.id !== 'garfo').reduce(
    (acc, c) => acc + c.options.filter((o) => o.sprite && o.sprite.url).length,
    0
  );
  const totalHdSprites = hdFrames + hdForks + hdComp;
  const running = state.etlRunningStage;

  container.innerHTML = `
    <div class="etl-stage-card stage-bronze ${state.etlView === 'bronze' ? 'active' : ''} ${running === 'bronze' ? 'running' : ''}" data-click-etl-view="bronze">
      <div class="etl-stage-head">
        <span>🥉 1. CAMADA BRONZE</span>
        <span class="etl-stage-status ${running === 'bronze' ? 'running' : ''}">${running === 'bronze' ? 'EXTRAINDO...' : 'RAW OK'}</span>
      </div>
      <strong>${bronze.framesCount} Quadros • ${bronze.forksCount} Garfos</strong>
      <small>Fontes: JSONs Oficiais + ${totalHdSprites} Sprites Raw + ${(snap.dropzoneFiles || []).length} CSV(s)</small>
    </div>

    <div class="etl-stage-arrow">→</div>

    <div class="etl-stage-card stage-silver ${state.etlView === 'silver' ? 'active' : ''} ${running === 'silver' ? 'running' : ''}" data-click-etl-view="silver">
      <div class="etl-stage-head">
        <span>🥈 2. SILVER + SPRITES HD</span>
        <span class="etl-stage-status ${running === 'silver' ? 'running' : ''}">${running === 'silver' ? 'PROCESSANDO...' : `${qr.rejectedCount} REJEITADOS`}</span>
      </div>
      <strong>${qr.framesValid + qr.forksValid} Geos • ${totalHdSprites} PNGs Alpha</strong>
      <small>Data Quality + Recorte Pillow (8 Categorias)</small>
    </div>

    <div class="etl-stage-arrow">→</div>

    <div class="etl-stage-card stage-gold ${state.etlView === 'gold' ? 'active' : ''} ${running === 'gold' ? 'running' : ''}" data-click-etl-view="gold">
      <div class="etl-stage-head">
        <span>🥇 3. CAMADA GOLD</span>
        <span class="etl-stage-status ${running === 'gold' ? 'running' : ''}">${running === 'gold' ? 'PUBLICANDO...' : 'MASTER READY'}</span>
      </div>
      <strong>${gold.stats.totalFrames + gold.stats.totalForks} Geos • ${totalHdSprites} Sprites HD</strong>
      <small>assets/sprites/ (8 peças) + s3://.../gold/</small>
    </div>

    <div class="etl-stage-arrow">→</div>

    <div class="etl-stage-card stage-ddb ${state.etlView === 'logs' ? 'active' : ''} ${running === 'ddb' ? 'running' : ''}" data-click-etl-view="logs">
      <div class="etl-stage-head">
        <span>🗄️ 4. DYNAMODB &amp; OFICINA</span>
        <span class="etl-stage-status ${running === 'ddb' ? 'running' : ''}">${snap.localstackOnline ? 'LOCALSTACK ON' : 'LOCAL SYNC'}</span>
      </div>
      <strong>velocustom-catalog</strong>
      <small>${snap.localstackOnline ? 'Conectado em :4566 (S3 + DynamoDB)' : 'Espelho Local ativo (etl/output/)'}</small>
    </div>
  `;

  container.querySelectorAll('[data-click-etl-view]').forEach((card) => {
    card.addEventListener('click', () => {
      state.etlView = card.dataset.clickEtlView;
      playSfx('nav');
      renderAdminEtlPage();
    });
  });
}

function renderEtlInspectorPanel() {
  const panel = document.getElementById('etl-inspector-panel');
  if (!panel) return;

  const snap = state.etlSnapshot;
  const view = state.etlView;

  if (view === 'bronze') {
    const frames = snap.layers.bronze.sampleFrames || [];
    const forks = snap.layers.bronze.sampleForks || [];
    panel.innerHTML = `
      <div class="spec-drawer-header">
        <span class="spec-cat-badge">🥉 CAMADA BRONZE // DADOS BRUTOS EXTRAÍDOS (RAW)</span>
        <h3>Fontes Ingeridas sem Transformação (${frames.length} Quadros + ${forks.length} Garfos)</h3>
        <p>Arquivos persistidos em <code>etl/output/bronze/</code> e <code>s3://velocustom-saas-assets/datalake/bronze/</code>. Se o parser mudar no futuro, os dados originais ficam preservados aqui.</p>
      </div>
      <div class="etl-table-wrap">
        <table class="etl-data-table">
          <thead>
            <tr>
              <th>Entidade</th>
              <th>SKU</th>
              <th>Marca / Modelo</th>
              <th>Perfil</th>
              <th>Fonte (Source)</th>
            </tr>
          </thead>
          <tbody>
            ${frames
              .map(
                (f) => `
              <tr>
                <td>🚲 Quadro</td>
                <td><code>${f.sku}</code></td>
                <td><strong>${f.brand}</strong> • ${f.name}</td>
                <td>${f.tube_profile || f.tubeProfile || '-'}</td>
                <td style="color: var(--cyan);">${f.source || f.etlSource || 'official_geo'}</td>
              </tr>
            `
              )
              .join('')}
            ${forks
              .map(
                (fk) => `
              <tr>
                <td>🔱 Garfo</td>
                <td><code>${fk.sku}</code></td>
                <td><strong>${fk.brand}</strong> • ${fk.name}</td>
                <td>${fk.fork_profile || fk.forkStyle || '-'}</td>
                <td style="color: var(--cyan);">${fk.source || fk.etlSource || 'official_geo'}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  if (view === 'silver') {
    const frames = snap.layers.silver.frames || [];
    const qr = snap.layers.silver.qualityReport || { framesValid: frames.length, forksValid: 0, rejectedCount: 0 };
    panel.innerHTML = `
      <div class="spec-drawer-header">
        <span class="spec-cat-badge">🥈 CAMADA SILVER // SCHEMA CANÔNICO &amp; DATA QUALITY</span>
        <h3>Validação Física de Geometria (${qr.framesValid} Quadros + ${qr.forksValid} Garfos Aprovados • ${qr.rejectedCount} Rejeitados)</h3>
        <p>Regras aplicadas automaticamente: <code>62° ≤ HTA ≤ 76°</code>, <code>450mm ≤ Stack ≤ 700mm</code>, <code>320mm ≤ Reach ≤ 520mm</code>, <code>340mm ≤ ATC ≤ 560mm</code>.</p>
      </div>
      <div class="etl-table-wrap">
        <table class="etl-data-table">
          <thead>
            <tr>
              <th>Quadro</th>
              <th>Stack</th>
              <th>Reach</th>
              <th>HTA</th>
              <th>Chainstay</th>
              <th>Wheelbase</th>
              <th>Data Quality</th>
            </tr>
          </thead>
          <tbody>
            ${frames
              .map((f) => {
                const g = f.geometry || {};
                return `
                <tr>
                  <td><strong>${f.brand}</strong> ${f.name}</td>
                  <td>${Math.round(g.stackMm || 0)} mm</td>
                  <td>${Math.round(g.reachMm || 0)} mm</td>
                  <td>${g.headTubeAngle || '-'}°</td>
                  <td>${Math.round(g.chainstayMm || 0)} mm</td>
                  <td>${Math.round(g.wheelbaseMm || 0)} mm</td>
                  <td><span class="etl-stage-status">✓ VALIDADO</span></td>
                </tr>
              `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  if (view === 'gold') {
    const frames = snap.layers.gold.frames || [];
    const forks = snap.layers.gold.forks || [];
    panel.innerHTML = `
      <div class="spec-drawer-header">
        <span class="spec-cat-badge">🥇 CAMADA GOLD // CATÁLOGO MASTER DE PRODUÇÃO</span>
        <h3>Dataset Pronto para a Oficina &amp; DynamoDB (${frames.length} Quadros + ${forks.length} Garfos)</h3>
        <p>Consumido diretamente pelo motor gráfico SVG Cartoon Pro nas Etapas 1 e 2 e carregado em lote na tabela <code>velocustom-catalog</code>.</p>
      </div>
      <div class="etl-table-wrap">
        <table class="etl-data-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Marca / Modelo</th>
              <th>Peso Real</th>
              <th>Preço Base</th>
              <th>Geometria / Specs</th>
            </tr>
          </thead>
          <tbody>
            ${frames
              .map(
                (f) => `
              <tr>
                <td>🚲 Quadro</td>
                <td><strong>${f.brand}</strong> • ${f.name}</td>
                <td style="color: var(--cyan);">${f.weightGrams} g</td>
                <td style="color: var(--emerald);">${formatBRL(f.price)}</td>
                <td style="font-size: 0.72rem; color: var(--text-muted);">${f.dimensions}</td>
              </tr>
            `
              )
              .join('')}
            ${forks
              .map(
                (fk) => `
              <tr>
                <td>🔱 Garfo</td>
                <td><strong>${fk.brand}</strong> • ${fk.name}</td>
                <td style="color: var(--cyan);">${fk.weightGrams} g</td>
                <td style="color: var(--emerald);">${formatBRL(fk.price)}</td>
                <td style="font-size: 0.72rem; color: var(--text-muted);">${fk.dimensions}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  if (view === 'sprites') {
    const spriteCatMeta = [
      { kind: 'frames', catId: 'quadro', label: '🚲 Quadro', plural: '🚲 Quadros' },
      { kind: 'forks', catId: 'garfo', label: '🔱 Garfo', plural: '🔱 Garfos' },
      { kind: 'handlebars', catId: 'guidao', label: '🎛️ Guidão', plural: '🎛️ Guidões' },
      { kind: 'wheels', catId: 'rodas', label: '🛞 Roda', plural: '🛞 Rodas' },
      { kind: 'saddles', catId: 'selim', label: '🪑 Selim', plural: '🪑 Selins' },
      { kind: 'drivetrains', catId: 'transmissao', label: '⚙️ Grupo', plural: '⚙️ Pedivelas' },
      { kind: 'brakes', catId: 'freios', label: '🛑 Freio', plural: '🛑 Freios' },
      { kind: 'pedals', catId: 'pedais', label: '🦶 Pedal', plural: '🦶 Pedais' }
    ];

    const allSprites = [];
    spriteCatMeta.forEach((meta) => {
      if (meta.kind === 'frames') {
        (snap.layers.gold.frames || [])
          .filter((f) => f.sprite && f.sprite.url)
          .forEach((item) => allSprites.push({ ...meta, item }));
      } else if (meta.kind === 'forks') {
        (snap.layers.gold.forks || [])
          .filter((fk) => fk.sprite && fk.sprite.url)
          .forEach((item) => allSprites.push({ ...meta, item }));
      } else {
        const cat = PART_CATEGORIES.find((c) => c.id === meta.catId);
        const compMap = (snap.layers.gold.componentSprites && snap.layers.gold.componentSprites[meta.kind]) || {};
        if (cat) {
          cat.options.forEach((opt) => {
            const sp = compMap[opt.id] || opt.sprite;
            if (sp && sp.url) {
              allSprites.push({ ...meta, item: { ...opt, sprite: sp } });
            }
          });
        }
      }
    });

    if (allSprites.length === 0) {
      panel.innerHTML = `
        <div class="spec-drawer-header">
          <span class="spec-cat-badge">⚓ SPRITES HD &amp; CALIBRADOR DE ÂNCORAS</span>
          <h3>Nenhum Sprite HD encontrado na Camada Gold</h3>
          <p>Execute <code>python etl/run_pipeline.py</code> ou clique em <strong>⚡ RODAR PIPELINE ETL AGORA</strong> para gerar os PNGs transparentes em <code>assets/sprites/</code>.</p>
        </div>
      `;
      return;
    }

    const filteredSprites =
      state.etlSpriteFilterKind === 'all'
        ? allSprites
        : allSprites.filter((s) => s.kind === state.etlSpriteFilterKind);

    let activeEntry = filteredSprites.find(
      (s) => s.kind === state.etlSelectedSpriteKind && s.item.id === state.etlSelectedSpriteId
    );
    if (!activeEntry) {
      activeEntry = filteredSprites[0] || allSprites[0];
      state.etlSelectedSpriteKind = activeEntry.kind;
      state.etlSelectedSpriteId = activeEntry.item.id;
      state.etlAnchorDraft = null;
    }

    const spriteObj = activeEntry.item.sprite;
    const activeAnchors =
      state.etlAnchorDraft && state.etlAnchorDraft.itemId === activeEntry.item.id
        ? state.etlAnchorDraft.anchors
        : JSON.parse(JSON.stringify(spriteObj.anchors || {}));

    const anchorKeys = Object.keys(activeAnchors);
    if (!anchorKeys.includes(state.etlSelectedAnchorKey)) {
      state.etlSelectedAnchorKey = anchorKeys[0] || 'rearAxle';
    }

    const anchorMetaLabels = {
      rearAxle: 'Eixo Traseiro (rearAxle)',
      bottomBracket: 'Mov. Central (bottomBracket)',
      seatClamp: 'Abraçadeira Selim (seatClamp)',
      headTop: 'Topo Direção (headTop)',
      headBottom: 'Base Direção (headBottom)',
      crownMount: 'Encaixe Coroa (crownMount)',
      frontAxle: 'Eixo Dianteiro (frontAxle)',
      stemClamp: 'Encaixe Mesa (stemClamp)',
      centerHub: 'Centro do Cubo (centerHub)',
      postInsert: 'Inserção Canote (postInsert)',
      bbCenter: 'Centro BB Pedivela (bbCenter)',
      pedalSpindle: 'Eixo do Pedal (pedalSpindle)',
      axleCenter: 'Centro do Disco (axleCenter)',
      spindleMount: 'Eixo do Pedal (spindleMount)'
    };

    const hasUnsavedDraft = Boolean(state.etlAnchorDraft && state.etlAnchorDraft.itemId === activeEntry.item.id);
    const scaleDesc =
      spriteObj.scaleRef && spriteObj.scaleRef.realDistanceMm
        ? `${spriteObj.scaleRef.realDistanceMm} mm (${spriteObj.scaleRef.anchorA} → ${spriteObj.scaleRef.anchorB})`
        : spriteObj.scaleRef && spriteObj.scaleRef.outerDiameterMm
          ? `Diâmetro ${spriteObj.scaleRef.outerDiameterMm} mm`
          : spriteObj.scaleRef && spriteObj.scaleRef.widthMm
            ? `Largura ref. ${spriteObj.scaleRef.widthMm} mm`
            : 'Escala padrão';

    panel.innerHTML = `
      <div class="spec-drawer-header">
        <span class="spec-cat-badge">⚓ PIPELINE DE SPRITES HD // RECORTES ALPHA (PILLOW) &amp; CALIBRADOR DE ÂNCORAS</span>
        <h3>Sprites HD em Cor Original (${allSprites.length} Peças em Todas as 8 Categorias)</h3>
        <p>Selecione qualquer componente abaixo, escolha a âncora e <strong>clique diretamente sobre o PNG</strong> para calibrar o ponto de encaixe normalizado <code>[0..1]</code>.</p>
      </div>

      <div class="etl-style-filters" style="margin-bottom: 0.25rem;">
        <button class="etl-filter-pill ${state.etlSpriteFilterKind === 'all' ? 'active' : ''}" data-sprite-kind-filter="all">
          Todos (${allSprites.length})
        </button>
        ${spriteCatMeta
          .map((m) => {
            const cnt = allSprites.filter((s) => s.kind === m.kind).length;
            if (cnt === 0) return '';
            return `
              <button class="etl-filter-pill ${state.etlSpriteFilterKind === m.kind ? 'active' : ''}" data-sprite-kind-filter="${m.kind}">
                ${m.plural} (${cnt})
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="sprite-selector-strip">
        ${filteredSprites
          .map(
            (s) => `
          <button class="sprite-thumb-btn ${s.kind === activeEntry.kind && s.item.id === activeEntry.item.id ? 'active' : ''}"
                  data-sprite-pick="${s.kind}::${s.item.id}">
            <div class="sprite-thumb-preview">
              <img src="${s.item.sprite.url}" alt="${s.item.name}" />
            </div>
            <strong>${s.item.brand} ${s.item.name}</strong>
            <small>${s.label} • ${s.item.sprite.width}×${s.item.sprite.height}px</small>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="sprite-calibrator-grid">
        <div class="sprite-calibrator-stage-wrap">
          <div class="sprite-calibrator-stage" id="sprite-calibrator-stage" title="Clique para reposicionar a âncora selecionada">
            <img src="${spriteObj.url}" alt="${activeEntry.item.name}" id="sprite-calibrator-img" />
            ${anchorKeys
              .map((key) => {
                const pt = activeAnchors[key];
                const isAct = key === state.etlSelectedAnchorKey;
                return `
                  <div class="sprite-anchor-pin ${isAct ? 'active-pin' : ''}"
                       style="left: ${(pt.x * 100).toFixed(2)}%; top: ${(pt.y * 100).toFixed(2)}%;">
                    <span class="sprite-anchor-pin-label">${key}</span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="sprite-anchor-controls">
          <div style="font-family: var(--font-display); font-size: 0.76rem; color: var(--accent); letter-spacing: 0.8px; text-transform: uppercase;">
            Âncoras de ${activeEntry.item.name} (${spriteObj.width}×${spriteObj.height}px)
          </div>

          ${anchorKeys
            .map((key) => {
              const pt = activeAnchors[key];
              const isAct = key === state.etlSelectedAnchorKey;
              return `
                <button class="anchor-row-btn ${isAct ? 'active' : ''}" data-anchor-key="${key}">
                  <span>${isAct ? '🎯' : '⚓'} ${anchorMetaLabels[key] || key}</span>
                  <code>x:${pt.x.toFixed(3)} y:${pt.y.toFixed(3)}</code>
                </button>
              `;
            })
            .join('')}

          <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.25rem;">
            Referência de Escala: <code>${scaleDesc}</code>
          </div>

          <button id="btn-save-sprite-anchors" class="btn-finish-gta" style="width: 100%; justify-content: center; margin-top: 0.35rem;" ${!hasUnsavedDraft ? 'disabled' : ''}>
            ${hasUnsavedDraft ? '💾 Salvar Âncoras & Republicar Gold ✓' : '✓ Âncoras Sincronizadas (Clique no PNG p/ ajustar)'}
          </button>

          <button id="btn-test-sprite-workshop" class="btn-control-secondary" style="width: 100%; justify-content: center;">
            🔧 Equipar &amp; Testar na Oficina Agora →
          </button>
        </div>
      </div>
    `;

    panel.querySelectorAll('[data-sprite-kind-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.etlSpriteFilterKind = btn.dataset.spriteKindFilter;
        playSfx('nav');
        renderEtlInspectorPanel();
      });
    });

    panel.querySelectorAll('[data-sprite-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [kind, id] = btn.dataset.spritePick.split('::');
        state.etlSelectedSpriteKind = kind;
        state.etlSelectedSpriteId = id;
        state.etlAnchorDraft = null;
        playSfx('nav');
        renderEtlInspectorPanel();
      });
    });

    panel.querySelectorAll('[data-anchor-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.etlSelectedAnchorKey = btn.dataset.anchorKey;
        playSfx('nav');
        renderEtlInspectorPanel();
      });
    });

    const stage = document.getElementById('sprite-calibrator-stage');
    if (stage) {
      stage.addEventListener('click', (e) => {
        const rect = stage.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        const nextAnchors = JSON.parse(JSON.stringify(activeAnchors));
        nextAnchors[state.etlSelectedAnchorKey] = {
          x: Number(nx.toFixed(4)),
          y: Number(ny.toFixed(4))
        };
        state.etlAnchorDraft = {
          kind: activeEntry.kind,
          itemId: activeEntry.item.id,
          anchors: nextAnchors
        };
        playSfx('nav');
        renderEtlInspectorPanel();
      });
    }

    const btnSaveAnchors = document.getElementById('btn-save-sprite-anchors');
    if (btnSaveAnchors && hasUnsavedDraft) {
      btnSaveAnchors.addEventListener('click', () => {
        saveSpriteAnchorsAndRunEtl(activeEntry.kind, activeEntry.item.id, activeAnchors);
      });
    }

    const btnTestWorkshop = document.getElementById('btn-test-sprite-workshop');
    if (btnTestWorkshop) {
      btnTestWorkshop.addEventListener('click', () => {
        const catId = activeEntry.catId || SPRITE_ENTITY_TO_CAT[activeEntry.kind] || 'quadro';
        const stepIdx = PART_CATEGORIES.findIndex((c) => c.id === catId);
        state.build[catId].option = activeEntry.item.id;
        for (let i = 0; i <= Math.max(0, stepIdx); i++) {
          state.installedParts[PART_CATEGORIES[i].id] = true;
        }
        state.selectedCategory = catId;
        state.wizardStep = Math.max(0, stepIdx);
        state.showGeometryOverlay = true;
        if (catId === 'quadro') syncBikeTypeFromSelectedFrame();
        if (catId === 'freios') setBikeRotation(180);
        switchScreen('workshop-screen');
        renderGTAMenu();
        renderWorkshopBike();
        playSfx('install');
      });
    }
    return;
  }

  if (view === 'dropzone') {
    panel.innerHTML = `
      <div class="spec-drawer-header">
        <span class="spec-cat-badge">📥 DROPZONE CSV // INGESTÃO REAL NO DATA LAKE</span>
        <h3>Ingerir Novo Quadro Real no Pipeline (CSV → Bronze → Silver → Gold → Oficina)</h3>
        <p>Preencha as medidas reais de fábrica de um novo quadro. O backend grava uma linha em <code>etl/sources/dropzone/frames_admin_dropzone.csv</code> e dispara o pipeline Medallion completo!</p>
      </div>

      <form id="form-etl-dropzone-frame" class="admin-form">
        <div class="form-row-3">
          <label>
            <span>Marca</span>
            <input type="text" id="dz-brand" value="SCOTT" required />
          </label>
          <label>
            <span>Modelo do Quadro</span>
            <input type="text" id="dz-name" value="Foil RC Ultimate Aero" required />
          </label>
          <label>
            <span>SKU</span>
            <input type="text" id="dz-sku" value="VC-FRM-FOIL" required />
          </label>
        </div>

        <div class="form-row-3">
          <label>
            <span>Estilo</span>
            <select id="dz-style">
              <option value="estrada" selected>Speed / Estrada</option>
              <option value="gravel">Gravel</option>
              <option value="trabalho">Urbano</option>
              <option value="mtb">MTB Hardtail</option>
            </select>
          </label>
          <label>
            <span>Perfil Visual (Cartoon Pro)</span>
            <select id="dz-profile">
              <option value="aero_sl8" selected>Aero Speed Sniffer</option>
              <option value="aero_radical">Aero Radical (Wheel Cutout)</option>
              <option value="aero_isoflow">Aero IsoFlow (Vazado)</option>
              <option value="pinarello_wave">Italiano Ondulado (Wave)</option>
              <option value="gravel_adventure">Gravel c/ Bosses</option>
              <option value="mtb_hardtail">MTB Hardtail (Gusset)</option>
            </select>
          </label>
          <label>
            <span>Cor de Fábrica</span>
            <select id="dz-color">
              ${COLOR_PALETTE.map((c) => `<option value="${c.hex}" ${c.id === 'lime' ? 'selected' : ''}>${c.name}</option>`).join('')}
            </select>
          </label>
        </div>

        <div class="form-row-3">
          <label>
            <span>Stack (mm) [450–700]</span>
            <input type="number" id="dz-stack" value="544" min="450" max="700" required />
          </label>
          <label>
            <span>Reach (mm) [320–520]</span>
            <input type="number" id="dz-reach" value="391" min="320" max="520" required />
          </label>
          <label>
            <span>Ângulo Direção HTA (°) [62–76]</span>
            <input type="number" id="dz-hta" value="73.0" step="0.1" min="62" max="76" required />
          </label>
        </div>

        <div class="form-row-3">
          <label>
            <span>Chainstay (mm)</span>
            <input type="number" id="dz-cs" value="410" min="390" max="460" required />
          </label>
          <label>
            <span>Preço (R$)</span>
            <input type="number" id="dz-price" value="6200" min="500" step="50" required />
          </label>
          <label>
            <span>Peso Real (g)</span>
            <input type="number" id="dz-weight" value="845" min="550" max="2600" required />
          </label>
        </div>

        <button type="submit" class="btn-finish-gta" style="width: 100%; justify-content: center; margin-top: 0.35rem;">
          📥 Gravar no CSV Dropzone &amp; Rodar ETL (Bronze → Silver → Gold) →
        </button>
      </form>
    `;

    const dzForm = document.getElementById('form-etl-dropzone-frame');
    if (dzForm) {
      dzForm.addEventListener('submit', (e) => {
        e.preventDefault();
        submitDropzoneFrameAndRunEtl({
          brand: document.getElementById('dz-brand').value.trim(),
          name: document.getElementById('dz-name').value.trim(),
          sku: document.getElementById('dz-sku').value.trim(),
          category_style: document.getElementById('dz-style').value,
          tube_profile: document.getElementById('dz-profile').value,
          default_color: document.getElementById('dz-color').value,
          stack_mm: Number(document.getElementById('dz-stack').value),
          reach_mm: Number(document.getElementById('dz-reach').value),
          head_tube_angle_deg: Number(document.getElementById('dz-hta').value),
          chainstay_mm: Number(document.getElementById('dz-cs').value),
          wheelbase_mm: 988,
          price_brl: Number(document.getElementById('dz-price').value),
          weight_g: Number(document.getElementById('dz-weight').value),
          stock: 6,
          material: 'Fibra de Carbono HMX SL',
          desc: 'Quadro real ingerido pelo Dropzone CSV no Painel ETL do Admin.'
        });
      });
    }
    return;
  }

  // View: Logs & Histórico
  const formattedLogs = (state.etlLogs || [])
    .map((line) => {
      if (line.includes('✅') || line.includes('✓')) return `<div class="log-ok">${line}</div>`;
      if (line.includes('BRONZE') || line.includes('SILVER') || line.includes('GOLD') || line.includes('🚀')) {
        return `<div class="log-stage">${line}</div>`;
      }
      return `<div class="log-info">${line}</div>`;
    })
    .join('');

  const history = snap.history || state.etlHistory || [];
  const historyHtml =
    history.length === 0
      ? `<div class="etl-history-row"><span style="color: var(--text-muted);">Nenhuma execução registrada ainda nesta sessão. Clique em "⚡ RODAR PIPELINE ETL AGORA".</span></div>`
      : history
          .map(
            (run) => `
          <div class="etl-history-row">
            <div>
              <strong style="color: var(--accent);">${run.runId}</strong> • ${run.executedAt}
              <div style="font-size: 0.72rem; color: var(--text-muted);">Gatilho: ${run.trigger} • Destino: ${run.destination}</div>
            </div>
            <div style="text-align: right;">
              <span class="etl-stage-status">✓ ${run.goldTotal} Gold (${run.durationMs}ms)</span>
            </div>
          </div>
        `
          )
          .join('');

  panel.innerHTML = `
    <div class="spec-drawer-header">
      <span class="spec-cat-badge">📜 TERMINAL DE EXECUÇÃO &amp; HISTÓRICO DE RUNS</span>
      <h3>Logs em Tempo Real do Orquestrador ETL</h3>
      <p>Acompanhe cada etapa de extração (Bronze), validação de geometria (Silver) e publicação no S3/DynamoDB (Gold).</p>
    </div>

    <div class="etl-terminal">${formattedLogs}</div>

    <h4 style="font-family: var(--font-display); font-size: 0.82rem; letter-spacing: 1px; color: var(--accent); text-transform: uppercase;">
      Histórico de Execuções do Pipeline (${history.length})
    </h4>
    <div class="etl-history-list">${historyHtml}</div>
  `;
}

function renderEtlControlDrawer() {
  const drawer = document.getElementById('etl-control-drawer');
  if (!drawer) return;

  const snap = state.etlSnapshot;
  const qr = snap.layers.silver.qualityReport || { framesValid: 0, forksValid: 0, rejectedCount: 0 };
  const hdFrames = ((snap.layers.gold && snap.layers.gold.frames) || []).filter((f) => f.sprite && f.sprite.url).length;
  const hdForks = ((snap.layers.gold && snap.layers.gold.forks) || []).filter((fk) => fk.sprite && fk.sprite.url).length;
  const hdComp = PART_CATEGORIES.filter((c) => c.id !== 'quadro' && c.id !== 'garfo').reduce(
    (acc, c) => acc + c.options.filter((o) => o.sprite && o.sprite.url).length,
    0
  );
  const isRunning = Boolean(state.etlRunningStage);
  const canRun = state.userRole === 'admin';

  drawer.innerHTML = `
    <div class="spec-drawer-header">
      <span class="spec-cat-badge">ORQUESTRADOR // VELOCUSTOM DATA LAKE</span>
      <h3>Controle do Pipeline ETL</h3>
      <p>Dispare manualmente o fluxo <strong>Bronze → Silver → Gold → DynamoDB</strong> e acompanhe a saúde do Data Lake.</p>
    </div>

    <button id="btn-drawer-run-etl" class="btn-finish-gta" style="width: 100%; justify-content: center; padding: 0.8rem;" ${isRunning || !canRun ? 'disabled' : ''}>
      ${
        !canRun
          ? '🔒 Apenas Perfil Admin pode disparar o ETL'
          : isRunning
            ? `⏳ EXECUTANDO CAMADA: ${state.etlRunningStage.toUpperCase()}...`
            : '⚡ RODAR PIPELINE ETL AGORA'
      }
    </button>

    <div class="spec-table">
      <div class="spec-table-row">
        <span>Modo de Execução</span>
        <strong>Sob Demanda (Botão / CLI)</strong>
      </div>
      <div class="spec-table-row">
        <span>LocalStack S3 &amp; DynamoDB</span>
        <strong style="color: ${snap.localstackOnline ? 'var(--emerald)' : 'var(--accent)'};">
          ${snap.localstackOnline ? '🟢 ONLINE (:4566)' : '🟡 ESPELHO LOCAL'}
        </strong>
      </div>
      <div class="spec-table-row">
        <span>Data Quality (Silver)</span>
        <strong style="color: var(--emerald);">${qr.framesValid + qr.forksValid} Aprovados / ${qr.rejectedCount} Rejeitados</strong>
      </div>
      <div class="spec-table-row">
        <span>Sprites HD (PNG Alpha)</span>
        <strong style="color: var(--cyan);">${hdFrames + hdForks + hdComp} Peças (8 Categorias)</strong>
      </div>
      <div class="spec-table-row">
        <span>Arquivos no Dropzone CSV</span>
        <strong>${(snap.dropzoneFiles || []).length} arquivo(s)</strong>
      </div>
    </div>

    <div class="spec-table" style="gap: 0.45rem;">
      <span style="font-size: 0.74rem; color: var(--accent); font-family: var(--font-display); font-weight: 700;">
        💻 COMANDOS PARA INSPECIONAR NO TERMINAL:
      </span>
      <div class="etl-cmd-box">python etl/run_pipeline.py</div>
      <div class="etl-cmd-box">docker exec -it velocustom-localstack awslocal s3 ls s3://velocustom-saas-assets/datalake/ --recursive</div>
    </div>
  `;

  const btnDrawerRun = document.getElementById('btn-drawer-run-etl');
  if (btnDrawerRun && canRun) {
    btnDrawerRun.addEventListener('click', () => {
      state.etlView = 'logs';
      triggerEtlPipelineRun('Admin UI (Painel ETL)');
    });
  }
}

// ============================================================================
// PÔSTER VIRTUAL DE ANÚNCIOS NA PAREDE DA OFICINA (#workshop-ad-poster)
// ============================================================================
const DEFAULT_WORKSHOP_ADS = [
  {
    id: 'ad_bikefit_3d',
    badge: 'PATROCINADO',
    theme: 'ad-theme-cyan',
    title: 'BIKE FIT 3D PRO',
    subtitle: 'Ajuste milimétrico na oficina',
    advertiser: 'VeloLab Biomecânica',
    ctaLabel: '📐 Ver detalhes',
    offer: '15% OFF na montagem completa #OS',
    contact: 'Agendamento no balcão da oficina',
    desc: 'Mapeamento biomecânico a laser que cruza o Stack, Reach e ângulo de direção reais do seu quadro com a altura de selim, mesa e tacos para máxima eficiência e zero dores.',
    iconSvg: `
      <svg viewBox="0 0 120 72" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="adCyanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8" />
            <stop offset="100%" stop-color="#0ea5e9" />
          </linearGradient>
        </defs>
        <g stroke="rgba(56,189,248,0.28)" stroke-width="1" stroke-dasharray="3 3">
          <line x1="12" y1="58" x2="108" y2="58" />
          <line x1="56" y1="12" x2="56" y2="58" />
          <line x1="56" y1="18" x2="88" y2="18" />
        </g>
        <circle cx="30" cy="48" r="14" fill="none" stroke="url(#adCyanGrad)" stroke-width="2.5" />
        <circle cx="90" cy="48" r="14" fill="none" stroke="url(#adCyanGrad)" stroke-width="2.5" />
        <polyline points="30,48 54,48 76,22 46,24 30,48" fill="none" stroke="#e0f2fe" stroke-width="2.4" stroke-linejoin="round" />
        <line x1="54" y1="48" x2="46" y2="24" stroke="#e0f2fe" stroke-width="2.2" />
        <line x1="76" y1="22" x2="90" y2="48" stroke="#38bdf8" stroke-width="2.4" />
        <circle cx="54" cy="48" r="3" fill="#f59e0b" />
        <circle cx="76" cy="22" r="3" fill="#f59e0b" />
        <circle cx="46" cy="24" r="3" fill="#f59e0b" />
      </svg>
    `
  },
  {
    id: 'ad_hydro_susp',
    badge: 'SERVIÇO PRO',
    theme: 'ad-theme-amber',
    title: 'REVISÃO HIDRÁULICA',
    subtitle: 'Sangria & suspensão em 24h',
    advertiser: 'Box Técnico Certificado',
    ctaLabel: '🔧 Agendar box',
    offer: 'Checklist de torque + sangria expressa',
    contact: 'Disponível para freios a disco e garfos a ar',
    desc: 'Troca de fluido mineral/DOT, alinhamento de rotores com calibrador, revisão de retentores e calibração de pressão de ar para garfos de suspensão manterem leitura perfeita do terreno.',
    iconSvg: `
      <svg viewBox="0 0 120 72" width="100%" height="100%" aria-hidden="true">
        <circle cx="44" cy="36" r="22" fill="none" stroke="#f59e0b" stroke-width="3" />
        <circle cx="44" cy="36" r="14" fill="none" stroke="#fde68a" stroke-width="1.6" stroke-dasharray="5 3" />
        <circle cx="44" cy="36" r="5" fill="#fbbf24" />
        <line x1="44" y1="14" x2="44" y2="58" stroke="rgba(251,191,36,0.45)" stroke-width="1.5" />
        <line x1="22" y1="36" x2="66" y2="36" stroke="rgba(251,191,36,0.45)" stroke-width="1.5" />
        <rect x="78" y="14" width="10" height="44" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="2" />
        <rect x="80" y="20" width="6" height="16" rx="2" fill="#f59e0b" />
        <line x1="74" y1="36" x2="92" y2="36" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    `
  },
  {
    id: 'ad_seguro_pedal',
    badge: 'PARCEIRO',
    theme: 'ad-theme-emerald',
    title: 'PEDAL PROTEGIDO',
    subtitle: 'Seguro contra roubo e queda',
    advertiser: 'VeloGuard Seguros',
    ctaLabel: '🛡️ Simular proteção',
    offer: 'Apólice emitida pela Ficha #OS da Garagem',
    contact: 'Cobertura urbana, estrada e trilhas',
    desc: 'Proteja cada componente da sua bicicleta customizada — quadro de carbono, grupo eletrônico e rodas — com cobertura contra furto qualificado, roubo e danos em treino ou transporte.',
    iconSvg: `
      <svg viewBox="0 0 120 72" width="100%" height="100%" aria-hidden="true">
        <path d="M60 10 L86 19 V36 C86 50 74 60 60 65 C46 60 34 50 34 36 V19 Z"
              fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.6" stroke-linejoin="round" />
        <polyline points="48,37 56,45 73,27" fill="none" stroke="#a7f3d0" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `
  },
  {
    id: 'ad_espaco_marca',
    badge: 'ESPAÇO LIVRE',
    theme: 'ad-theme-purple',
    title: 'ANUNCIE SUA MARCA',
    subtitle: 'Espaço VIP na parede da oficina',
    advertiser: 'Mídia Indoor VeloCustom',
    ctaLabel: '📢 Anuncie aqui',
    offer: 'Segmentação por oficina (Multi-Tenant)',
    contact: 'Perfil Admin pode publicar direto neste modal',
    desc: 'Destaque acessórios, nutrição esportiva, eventos de ciclismo ou promoções exclusivas da sua bike shop diretamente na parede da oficina enquanto ciclistas montam suas bikes.',
    iconSvg: `
      <svg viewBox="0 0 120 72" width="100%" height="100%" aria-hidden="true">
        <rect x="24" y="14" width="72" height="44" rx="8" fill="rgba(168,85,247,0.22)" stroke="#c084fc" stroke-width="2.4" />
        <polygon points="48,36 72,24 72,48" fill="#e9d5ff" />
        <rect x="38" y="31" width="12" height="10" rx="2" fill="#a855f7" />
        <line x1="78" y1="26" x2="86" y2="21" stroke="#f5d0fe" stroke-width="2.2" stroke-linecap="round" />
        <line x1="79" y1="36" x2="89" y2="36" stroke="#f5d0fe" stroke-width="2.2" stroke-linecap="round" />
        <line x1="78" y1="46" x2="86" y2="51" stroke="#f5d0fe" stroke-width="2.2" stroke-linecap="round" />
      </svg>
    `
  }
];

function escapeHtmlText(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildCustomAdIconSvg(theme) {
  const accentMap = {
    'ad-theme-cyan': '#38bdf8',
    'ad-theme-amber': '#fbbf24',
    'ad-theme-emerald': '#34d399',
    'ad-theme-purple': '#c084fc'
  };
  const stroke = accentMap[theme] || '#38bdf8';
  return `
    <svg viewBox="0 0 120 72" width="100%" height="100%" aria-hidden="true">
      <rect x="20" y="14" width="80" height="44" rx="8" fill="rgba(255,255,255,0.06)" stroke="${stroke}" stroke-width="2.2" />
      <circle cx="42" cy="36" r="11" fill="none" stroke="${stroke}" stroke-width="2.2" />
      <line x1="60" y1="28" x2="88" y2="28" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" />
      <line x1="60" y1="38" x2="82" y2="38" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" />
      <line x1="60" y1="46" x2="76" y2="46" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round" />
    </svg>
  `;
}

function loadCustomAdsForTenant(tenantId = state.currentTenantId) {
  try {
    const raw = localStorage.getItem(`${STORAGE_ADS_KEY}_${tenantId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveCustomAdsForTenant(customAds, tenantId = state.currentTenantId) {
  try {
    localStorage.setItem(`${STORAGE_ADS_KEY}_${tenantId}`, JSON.stringify(customAds));
  } catch (_) {
    // Ignorar erro de quota
  }
}

function getWorkshopAds(tenantId = state.currentTenantId) {
  const customAds = loadCustomAdsForTenant(tenantId).map((ad) => ({
    ...ad,
    isCustom: true,
    iconSvg: ad.iconSvg || buildCustomAdIconSvg(ad.theme)
  }));
  return [...customAds, ...DEFAULT_WORKSHOP_ADS];
}

function getCurrentWorkshopAd() {
  const ads = getWorkshopAds();
  if (ads.length === 0) return DEFAULT_WORKSHOP_ADS[0];
  const idx = ((state.adPosterIndex % ads.length) + ads.length) % ads.length;
  state.adPosterIndex = idx;
  return ads[idx];
}

function renderAdPoster() {
  const ad = getCurrentWorkshopAd();
  const badgeEl = document.getElementById('ad-poster-badge');
  const visualEl = document.getElementById('ad-poster-visual');
  const titleEl = document.getElementById('ad-poster-title');
  const subtitleEl = document.getElementById('ad-poster-subtitle');
  const ctaEl = document.getElementById('btn-ad-poster-cta');
  if (!badgeEl || !visualEl || !titleEl || !subtitleEl || !ctaEl) return;

  badgeEl.textContent = ad.badge || 'PATROCINADO';
  visualEl.className = `ad-poster-visual ${ad.theme || 'ad-theme-cyan'}`;
  visualEl.innerHTML = ad.iconSvg || buildCustomAdIconSvg(ad.theme);
  titleEl.textContent = ad.title;
  subtitleEl.textContent = ad.subtitle;
  ctaEl.textContent = ad.ctaLabel || '📢 Anuncie aqui';
}

function syncAdModalAdminVisibility() {
  const adminBox = document.getElementById('ad-admin-publish-box');
  const delBtn = document.getElementById('btn-ad-delete-custom');
  const isAdmin = state.userRole === 'admin';
  if (adminBox) {
    adminBox.classList.toggle('hidden', !isAdmin);
  }
  if (delBtn) {
    const ad = getCurrentWorkshopAd();
    delBtn.classList.toggle('hidden', !(isAdmin && ad && ad.isCustom));
  }
}

function renderAdPosterModal() {
  const ads = getWorkshopAds();
  const ad = getCurrentWorkshopAd();
  const tenantObj = state.tenants.find((t) => t.tenantId === state.currentTenantId);
  const tenantLabel = tenantObj ? tenantObj.name : state.currentTenantId;

  const tagEl = document.getElementById('ad-modal-tag');
  const headingEl = document.getElementById('ad-modal-heading');
  const previewEl = document.getElementById('ad-modal-preview');
  const badgeEl = document.getElementById('ad-modal-badge');
  const titleEl = document.getElementById('ad-modal-title');
  const descEl = document.getElementById('ad-modal-desc');
  const metaEl = document.getElementById('ad-modal-meta');
  const counterEl = document.getElementById('ad-modal-counter');

  if (!previewEl || !titleEl || !descEl || !metaEl) return;

  if (tagEl) tagEl.textContent = `PAREDE PUBLICITÁRIA // ${tenantLabel.toUpperCase()}`;
  if (headingEl) headingEl.textContent = ad.isCustom ? 'CAMPANHA EXCLUSIVA DESTA OFICINA' : 'ANÚNCIO EM DESTAQUE NA OFICINA';
  previewEl.className = `ad-modal-preview ${ad.theme || 'ad-theme-cyan'}`;
  previewEl.innerHTML = `
    <span class="spec-cat-badge" style="position: relative; z-index: 1;">${escapeHtmlText(ad.badge || 'PATROCINADO')}</span>
    <div style="width: 100%; max-width: 220px; height: 132px; display: flex; align-items: center; justify-content: center; position: relative; z-index: 1;">
      ${ad.iconSvg || buildCustomAdIconSvg(ad.theme)}
    </div>
    <strong style="font-family: var(--font-display); font-size: 1.15rem; letter-spacing: 0.6px; color: #f8fafc; position: relative; z-index: 1;">
      ${escapeHtmlText(ad.title)}
    </strong>
    <small style="color: #cbd5e1; font-size: 0.82rem; position: relative; z-index: 1;">
      ${escapeHtmlText(ad.subtitle)}
    </small>
  `;

  if (badgeEl) badgeEl.textContent = ad.badge || 'PATROCINADO';
  titleEl.textContent = ad.title;
  descEl.textContent = ad.desc;
  metaEl.innerHTML = `
    <li><strong>Anunciante:</strong> ${escapeHtmlText(ad.advertiser || tenantLabel)}</li>
    <li><strong>Destaque:</strong> ${escapeHtmlText(ad.offer || ad.subtitle)}</li>
    <li><strong>Oficina / Partição:</strong> ${escapeHtmlText(tenantLabel)} (<code>${escapeHtmlText(state.currentTenantId)}</code>)</li>
    ${ad.contact ? `<li><strong>Atendimento:</strong> ${escapeHtmlText(ad.contact)}</li>` : ''}
  `;

  if (counterEl) {
    counterEl.textContent = `${state.adPosterIndex + 1} / ${ads.length}`;
  }

  syncAdModalAdminVisibility();
}

function openAdPosterModal() {
  const modal = document.getElementById('ad-poster-modal');
  if (!modal) return;
  playSfx('nav');
  renderAdPosterModal();
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeAdPosterModal() {
  const modal = document.getElementById('ad-poster-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function cycleWorkshopAd(delta = 1, withSound = true) {
  const ads = getWorkshopAds();
  if (ads.length === 0) return;
  state.adPosterIndex = (state.adPosterIndex + delta + ads.length) % ads.length;
  if (withSound) playSfx('nav');
  renderAdPoster();
  const modal = document.getElementById('ad-poster-modal');
  if (modal && !modal.classList.contains('hidden')) {
    renderAdPosterModal();
  }
}

function refreshWorkshopAdsForTenant() {
  state.adPosterIndex = 0;
  renderAdPoster();
  const modal = document.getElementById('ad-poster-modal');
  if (modal && !modal.classList.contains('hidden')) {
    renderAdPosterModal();
  }
}

function initWorkshopAdPoster() {
  renderAdPoster();

  const posterEl = document.getElementById('workshop-ad-poster');
  const nextBtn = document.getElementById('btn-ad-poster-next');
  const ctaBtn = document.getElementById('btn-ad-poster-cta');
  const modalEl = document.getElementById('ad-poster-modal');
  const closeBtn = document.getElementById('btn-close-ad-modal');
  const prevModalBtn = document.getElementById('btn-ad-modal-prev');
  const nextModalBtn = document.getElementById('btn-ad-modal-next');
  const newAdForm = document.getElementById('form-ad-poster-new');
  const delCustomBtn = document.getElementById('btn-ad-delete-custom');

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleWorkshopAd(1, true);
    });
  }

  if (ctaBtn) {
    ctaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openAdPosterModal();
    });
  }

  if (posterEl) {
    posterEl.addEventListener('click', () => {
      openAdPosterModal();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeAdPosterModal);
  }

  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) {
        closeAdPosterModal();
      }
    });
  }

  if (prevModalBtn) {
    prevModalBtn.addEventListener('click', () => cycleWorkshopAd(-1, true));
  }
  if (nextModalBtn) {
    nextModalBtn.addEventListener('click', () => cycleWorkshopAd(1, true));
  }

  if (newAdForm) {
    newAdForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.userRole !== 'admin') return;

      const title = document.getElementById('ad-new-title').value.trim().toUpperCase();
      const advertiser = document.getElementById('ad-new-advertiser').value.trim();
      const subtitle = document.getElementById('ad-new-subtitle').value.trim();
      const theme = document.getElementById('ad-new-theme').value || 'ad-theme-cyan';
      const desc = document.getElementById('ad-new-desc').value.trim();
      if (!title || !subtitle || !desc) return;

      const customAds = loadCustomAdsForTenant(state.currentTenantId);
      const created = {
        id: `ad_custom_${Date.now()}`,
        badge: 'OFICINA VIP',
        theme,
        title,
        subtitle,
        advertiser: advertiser || 'Anúncio da Oficina',
        ctaLabel: '✨ Ver oferta',
        offer: subtitle,
        contact: 'Publicado pelo Admin da Oficina',
        desc,
        isCustom: true
      };
      customAds.unshift(created);
      saveCustomAdsForTenant(customAds, state.currentTenantId);
      state.adPosterIndex = 0;

      newAdForm.reset();
      playSfx('install');
      renderAdPoster();
      renderAdPosterModal();
    });
  }

  if (delCustomBtn) {
    delCustomBtn.addEventListener('click', () => {
      if (state.userRole !== 'admin') return;
      const ad = getCurrentWorkshopAd();
      if (!ad || !ad.isCustom) return;
      const remaining = loadCustomAdsForTenant(state.currentTenantId).filter((item) => item.id !== ad.id);
      saveCustomAdsForTenant(remaining, state.currentTenantId);
      state.adPosterIndex = 0;
      playSfx('nav');
      renderAdPoster();
      renderAdPosterModal();
    });
  }

  if (state.adPosterTimerId) {
    clearInterval(state.adPosterTimerId);
  }
  state.adPosterTimerId = setInterval(() => {
    const workshopScreen = document.getElementById('workshop-screen');
    const modal = document.getElementById('ad-poster-modal');
    const isWorkshopActive = workshopScreen && workshopScreen.classList.contains('active');
    const isModalOpen = modal && !modal.classList.contains('hidden');
    if (isWorkshopActive && !isModalOpen) {
      cycleWorkshopAd(1, false);
    }
  }, 12000);
}

// ============================================================================
// ASSISTENTE OSVALDO — MECÂNICO CIBORGUE (#osvaldo-assistant)
// ============================================================================
function evaluateFrameForkCompatibility(frameOpt, forkOpt) {
  if (!frameOpt || !forkOpt) {
    return { incompatible: false, severity: 'ok', message: '' };
  }

  const fStyle = frameOpt.categoryStyle || frameOpt.geometryType || 'estrada';
  const fkStyle = forkOpt.categoryStyle || forkOpt.forkStyle || 'aero';
  const fkTravel = Number((forkOpt.geometry && forkOpt.geometry.travelMm) || (fkStyle === 'suspensao' || fkStyle === 'suspension' ? 100 : 0));
  const fkAtc = Number(
    (forkOpt.geometry && forkOpt.geometry.axleToCrownMm) ||
      (fkStyle === 'suspensao' || fkStyle === 'suspension' ? (fkTravel >= 80 ? 495 : 435) : fkStyle === 'gravel' ? 398 : 370)
  );
  const frameHta = Number((frameOpt.geometry && frameOpt.geometry.headTubeAngle) || (fStyle === 'mtb' ? 68.0 : fStyle === 'estrada' ? 73.0 : 71.5));
  const expectedAtc = fStyle === 'mtb' ? 490 : fStyle === 'estrada' ? 370 : 398;
  const atcDiff = Math.round(fkAtc - expectedAtc);
  const htaShift = (Math.abs(atcDiff) / 20).toFixed(1);

  const isSuspFork = fkStyle === 'suspensao' || fkStyle === 'suspension' || fkTravel >= 40 || fkAtc >= 435;
  const isRigidAeroOrShortFork = fkStyle === 'aero' || fkStyle === 'urbano' || fkStyle === 'straight' || fkAtc <= 415;

  if (fStyle === 'estrada' && isSuspFork) {
    return {
      incompatible: true,
      severity: 'error',
      expectedAtc,
      actualAtc: Math.round(fkAtc),
      message: `Alerta de geometria! O garfo ${forkOpt.brand} ${forkOpt.name} (ATC ${Math.round(fkAtc)}mm${fkTravel ? `, ${fkTravel}mm de curso` : ''}) é alto demais para o quadro Speed ${frameOpt.brand} ${frameOpt.name} (esperado ~${expectedAtc}mm). Isso abre o ângulo de direção (${frameHta.toFixed(1)}°) em ~${htaShift}°, sobe o movimento central e deixa a frente lenta.`
    };
  }

  if (fStyle === 'mtb' && isRigidAeroOrShortFork) {
    return {
      incompatible: true,
      severity: 'error',
      expectedAtc,
      actualAtc: Math.round(fkAtc),
      message: `Alerta de geometria! O garfo rígido ${forkOpt.brand} ${forkOpt.name} (ATC ${Math.round(fkAtc)}mm) é curto demais para o quadro MTB ${frameOpt.brand} ${frameOpt.name} (projetado para ATC ~${expectedAtc}mm). A dianteira afunda, fecha o HTA (${frameHta.toFixed(1)}°) em ~${htaShift}° e aumenta o risco de o pedal raspar no chão!`
    };
  }

  if (Math.abs(atcDiff) >= 65) {
    const dir = atcDiff > 0 ? 'eleva demais a frente e abre' : 'rebaixa demais a frente e fecha';
    return {
      incompatible: true,
      severity: 'warn',
      expectedAtc,
      actualAtc: Math.round(fkAtc),
      message: `Atenção no Axle-to-Crown (ATC): este garfo tem ${Math.round(fkAtc)}mm contra ~${expectedAtc}mm ideais para o quadro ${frameOpt.brand} ${frameOpt.name}. Essa diferença de ${Math.abs(atcDiff)}mm ${dir} o ângulo de direção (${frameHta.toFixed(1)}°) em ~${htaShift}°.`
    };
  }

  return { incompatible: false, severity: 'ok', expectedAtc, actualAtc: Math.round(fkAtc), message: '' };
}

function getOutOfStockWorkshopParts() {
  const activeInstalled = state.workshopMode === 'wizard' ? state.installedParts : null;
  const missing = [];
  PART_CATEGORIES.forEach((cat) => {
    const isInstalled = !activeInstalled || Boolean(activeInstalled[cat.id]);
    const isCurrent = state.selectedCategory === cat.id;
    if (!isInstalled && !isCurrent) return;
    const opt = getOptionData(cat.id, state.build[cat.id].option);
    if (opt && Number(opt.stock) <= 0) {
      missing.push({ cat, opt, isCurrent });
    }
  });
  return missing;
}

function buildOsvaldoTipsForCategory(catId) {
  const frameOpt = getOptionData('quadro', state.build.quadro.option);
  const forkOpt = getOptionData('garfo', state.build.garfo.option);
  const barOpt = getOptionData('guidao', state.build.guidao.option);
  const wheelOpt = getOptionData('rodas', state.build.rodas.option);
  const saddleOpt = getOptionData('selim', state.build.selim.option);
  const driveOpt = getOptionData('transmissao', state.build.transmissao.option);
  const brakeOpt = getOptionData('freios', state.build.freios.option);
  const pedalOpt = getOptionData('pedais', state.build.pedais.option);

  const fg = (frameOpt && frameOpt.geometry) || {};
  const fkg = (forkOpt && forkOpt.geometry) || {};

  switch (catId) {
    case 'quadro': {
      const stack = fg.stackMm ? `${Math.round(fg.stackMm)}mm` : '538mm';
      const reach = fg.reachMm ? `${Math.round(fg.reachMm)}mm` : '387mm';
      const hta = fg.headTubeAngle ? `${Number(fg.headTubeAngle).toFixed(1)}°` : '73.0°';
      return [
        `Fala, ciclista! Você está com o quadro ${frameOpt.brand} ${frameOpt.name} (${frameOpt.weightGrams || 950}g). Ele traz Stack ${stack}, Reach ${reach} e HTA ${hta} — essa é a espinha dorsal da pilotagem!`,
        `Aqui na oficina mantemos o acabamento original de fábrica de cada peça (sem pintura artificial). O ${frameOpt.name} usa ${frameOpt.material || 'liga de alta performance'}.`,
        `Dica de mecânico ciborgue: ative "📐 Cotas: ON" no topo para inspecionar o Stack, Reach e Chainstay reais do Data Lake ETL diretamente sobre o quadro.`,
        `Se busca conforto para longas horas, observe quadros com Stack mais alto e HTA mais relaxado; para sprints, prefira geometria Aero com Reach mais longo.`
      ];
    }
    case 'garfo': {
      const atc = fkg.axleToCrownMm ? `${Math.round(fkg.axleToCrownMm)}mm` : '375mm';
      const rake = fkg.rakeMm ? `${Math.round(fkg.rakeMm)}mm` : '45mm';
      const travelTxt = fkg.travelMm ? ` com ${fkg.travelMm}mm de curso` : ' rígido';
      return [
        `O garfo ${forkOpt.brand} ${forkOpt.name} (${forkOpt.weightGrams || 420}g${travelTxt}) trabalha com Axle-to-Crown de ${atc} e Rake de ${rake}, definindo o trail e a agilidade nas curvas.`,
        `Repare no encaixe por âncoras (sandwich layering): a espiga entra por trás da caixa de direção do ${frameOpt.brand} ${frameOpt.name} pousando a roda dianteira exatamente no piso.`,
        `Para asfalto liso, garfos rígidos de carbono economizam mais de 800g na frente; já em paralelepípedos e terra, uma suspensão a ar salva seus punhos!`,
        `Sempre confira o selo de compatibilidade abaixo de cada garfo: casar o estilo do garfo com o quadro preserva o ângulo de direção original de fábrica.`
      ];
    }
    case 'guidao':
      return [
        `No cockpit, o ${barOpt.brand} ${barOpt.name} (${barOpt.weightGrams || 260}g) define sua postura e aerodinâmica. ${barOpt.dimensions ? `Specs: ${barOpt.dimensions}.` : ''}`,
        `Guidões Drop oferecem 3 pegadas diferentes para enfrentar vento contra; já modelos Flare (abertos) dão controle extra em descidas de cascalho, e Flat mantém a coluna mais ereta na cidade.`,
        `Feito em ${barOpt.material || 'material leve'}, esse guidão mantém a cor original de fábrica e encaixa direto na âncora do topo da direção (headTop).`,
        `Dica de ergonomia: combinar um guidão confortável com a geometria do quadro ${frameOpt.brand} evita dormência nas mãos em pedais acima de 2 horas.`
      ];
    case 'rodas':
      return [
        `Rodas são onde você mais sente o peso! O par ${wheelOpt.brand} ${wheelOpt.name} pesa ${wheelOpt.weightGrams || 1550}g — reduzir massa rotacional faz a bike acelerar bem mais rápido.`,
        `Aros de perfil alto (50mm+) cortam melhor o vento em velocidade de cruzeiro; perfis baixos sobem melhor e sofrem menos com rajadas laterais.`,
        `Pneus mais largos (38c–45c) permitem rodar com menos pressão, aumentando a tração na terra e o conforto em ciclovias irregulares.`,
        `Nossa composição física garante que os cubos traseiro e dianteiro pousem exatamente no eixo da oficina com escala proporcional ao quadro ${frameOpt.brand}.`
      ];
    case 'selim':
      return [
        `O conjunto ${saddleOpt.brand} ${saddleOpt.name} (${saddleOpt.weightGrams || 240}g) em ${saddleOpt.material || 'compósito técnico'} é seu principal ponto de apoio.`,
        `Um selim mais firme e leve favorece transferências longas com bermuda de ciclismo; modelos em gel ou couro absorvem melhor impactos no uso urbano diário.`,
        `O canote é inserido por trás do seatClamp do quadro (sandwich layering) preservando o ângulo real do tubo do selim (${fg.seatTubeAngle ? `${Number(fg.seatTubeAngle).toFixed(1)}°` : '73.5°'}).`,
        `Ajuste fino após receber a bike: com o pedal na posição mais baixa, o joelho deve manter uma leve flexão (~25°–30°) para proteger suas articulações.`
      ];
    case 'transmissao':
      return [
        `Hora da força! O grupo ${driveOpt.brand} ${driveOpt.name} (${driveOpt.weightGrams || 1950}g) comanda suas trocas no lado direito (0°) da bike.`,
        `Índice de facilidade de manutenção deste grupo: ${driveOpt.scores ? driveOpt.scores.maintenance : 80}/100. ${driveOpt.maintenanceNotes || 'Mantenha a corrente limpa e lubrificada a cada 200 km.'}`,
        `Transmissões 1x (coroa única) simplificam a mecânica e evitam quedas de corrente na terra; já grupos 2x oferecem saltos mais suaves entre marchas no asfalto.`,
        `Dica do Osvaldo: não cruze a corrente (coroa grande com pinhão maior) — isso dobra a vida útil do cassete e deixa o pedal silencioso.`
      ];
    case 'freios':
      return [
        `Eu girei sua bike para o lado esquerdo (180°) para você inspecionar os discos e pinças! Equipado agora: ${brakeOpt.brand} ${brakeOpt.name} (${brakeOpt.weightGrams || 420}g).`,
        `Freios a disco hidráulicos entregam frenagem consistente na chuva com apenas um dedo; já modelos mecânicos e ferradura brilham na simplicidade de manutenção.`,
        `Atenção mecânica: nunca aperte a manete do freio hidráulico com a roda fora da bike e evite tocar nos rotores com os dedos para não contaminar as pastilhas.`,
        `Você pode usar o controle "🔄 Girar Bike 180°" ou a tecla R a qualquer momento para comparar o lado dos discos com o lado da transmissão!`
      ];
    case 'pedais':
    default:
      return [
        `Reta final — Etapa 8 de 8! Com os pedais ${pedalOpt.brand} ${pedalOpt.name} (${pedalOpt.weightGrams || 300}g), sua bicicleta está pronta para rodar.`,
        `Pedais de clip (SPD-SL / SPD) aproveitam também a puxada do pedal em subidas e sprints; já plataformas CNC com pinos deixam você sair de tênis comum na hora.`,
        `Antes de clicar em "💾 Salvar na Garagem", aperte "🤖 Analisar Minha Bike" aqui no meu balão para eu fazer o checklist completo de peso, compatibilidade e estoque!`,
        `Quando você salva na Garagem, geramos automaticamente a ficha técnica completa das 8 peças e a Ordem de Serviço (#OS) para a oficina ativa.`
      ];
  }
}

function updateOsvaldoTip(forceRefresh = false, ignoreAlertsForTipCycle = false) {
  const dock = document.getElementById('osvaldo-assistant');
  const badgeEl = document.getElementById('osvaldo-tip-badge');
  const textEl = document.getElementById('osvaldo-tip-text');
  const pingEl = document.getElementById('osvaldo-alert-ping');
  if (!dock || !badgeEl || !textEl || !pingEl) return;

  const activeCatId =
    state.selectedCategory ||
    (PART_CATEGORIES[state.wizardStep] ? PART_CATEGORIES[state.wizardStep].id : 'quadro');
  const catIndex = Math.max(0, PART_CATEGORIES.findIndex((c) => c.id === activeCatId));
  const activeOpt = getOptionData(activeCatId, state.build[activeCatId].option);

  const frameOpt = getOptionData('quadro', state.build.quadro.option);
  const forkOpt = getOptionData('garfo', state.build.garfo.option);
  const forkInstalled = state.workshopMode !== 'wizard' || Boolean(state.installedParts.garfo);
  const compat = forkInstalled
    ? evaluateFrameForkCompatibility(frameOpt, forkOpt)
    : { incompatible: false, severity: 'ok', message: '' };

  const outOfStockParts = getOutOfStockWorkshopParts();
  const hasAlert = outOfStockParts.length > 0 || compat.incompatible;

  dock.classList.toggle('osvaldo-alert', hasAlert);
  pingEl.classList.toggle('hidden', !hasAlert);

  const contextKey = `${activeCatId}|${activeOpt ? activeOpt.id : ''}|${frameOpt ? frameOpt.id : ''}|${forkInstalled && forkOpt ? forkOpt.id : ''}|${outOfStockParts.map((m) => m.opt.id).join(',')}|${compat.incompatible}`;
  const contextChanged = contextKey !== state.osvaldoLastContextKey;

  if (contextChanged) {
    state.osvaldoLastContextKey = contextKey;
    state.osvaldoMode = 'tip';
  } else if (!forceRefresh && state.osvaldoMode === 'analysis') {
    return;
  }

  if (!ignoreAlertsForTipCycle) {
    if (outOfStockParts.length > 0) {
      const currentMissing = outOfStockParts.find((m) => m.isCurrent) || outOfStockParts[0];
      const extraCount = outOfStockParts.length - 1;
      badgeEl.textContent = `⚠️ ALERTA DE ESTOQUE • ETAPA ${catIndex + 1}`;
      textEl.textContent =
        `Ops! A peça ${currentMissing.opt.brand} ${currentMissing.opt.name} (${currentMissing.cat.shortName}) está SEM ESTOQUE nesta oficina` +
        (extraCount > 0 ? ` (+${extraCount} outra${extraCount > 1 ? 's' : ''} peça${extraCount > 1 ? 's' : ''}). ` : '. ') +
        `Você pode trocar por uma opção disponível agora ou manter na montagem para solicitar encomenda especial no pedido #OS!`;
      return;
    }

    if (compat.incompatible) {
      badgeEl.textContent = `⚠️ ALERTA GEOMETRIA QUADRO × GARFO`;
      textEl.textContent = compat.message;
      return;
    }
  }

  const tips = buildOsvaldoTipsForCategory(activeCatId);
  const tipIdx = Number(state.osvaldoTipIndexByCat[activeCatId] || 0) % tips.length;
  state.osvaldoTipIndexByCat[activeCatId] = tipIdx;

  badgeEl.textContent = `🔧 DICA DA ETAPA ${catIndex + 1} (${tipIdx + 1}/${tips.length})`;
  textEl.textContent = tips[tipIdx];
}

function analyzeCurrentBikeWithOsvaldo() {
  const dock = document.getElementById('osvaldo-assistant');
  const badgeEl = document.getElementById('osvaldo-tip-badge');
  const textEl = document.getElementById('osvaldo-tip-text');
  const pingEl = document.getElementById('osvaldo-alert-ping');
  if (!dock || !badgeEl || !textEl || !pingEl) return;

  if (state.osvaldoCollapsed) {
    toggleOsvaldoCollapsed(false);
  }

  const activeInstalled = state.workshopMode === 'wizard' ? state.installedParts : null;
  const metrics = calculateBuildMetrics(state.bikeType, state.build, activeInstalled);

  let hdSpriteCount = 0;
  let installedTotal = 0;
  PART_CATEGORIES.forEach((cat) => {
    if (!activeInstalled || activeInstalled[cat.id]) {
      installedTotal += 1;
      const opt = getOptionData(cat.id, state.build[cat.id].option);
      if (opt && opt.sprite && opt.sprite.url) {
        hdSpriteCount += 1;
      }
    }
  });

  const frameOpt = getOptionData('quadro', state.build.quadro.option);
  const forkOpt = getOptionData('garfo', state.build.garfo.option);
  const forkInstalled = !activeInstalled || Boolean(activeInstalled.garfo);
  const compat = forkInstalled
    ? evaluateFrameForkCompatibility(frameOpt, forkOpt)
    : { incompatible: false, severity: 'ok', message: '' };
  const outOfStockParts = getOutOfStockWorkshopParts();
  const hasAlert = outOfStockParts.length > 0 || compat.incompatible;

  state.osvaldoMode = 'analysis';
  dock.classList.toggle('osvaldo-alert', hasAlert);
  pingEl.classList.toggle('hidden', !hasAlert);

  const compatSummary = !forkInstalled
    ? 'Garfo ainda não montado'
    : compat.incompatible
      ? `⚠️ Quadro × Garfo com desvio de ATC (${compat.actualAtc}mm vs ~${compat.expectedAtc}mm)`
      : '✅ Quadro + Garfo 100% compatíveis';

  const stockSummary =
    outOfStockParts.length > 0
      ? `⚠️ ${outOfStockParts.length} peça(s) sem estoque (${outOfStockParts.map((m) => m.cat.shortName).join(', ')})`
      : '✅ Todas as peças em estoque';

  badgeEl.textContent = hasAlert ? '🤖 DIAGNÓSTICO DO OSVALDO • ATENÇÃO' : '🤖 DIAGNÓSTICO COMPLETO DO OSVALDO';
  textEl.innerHTML =
    `<strong>Peso:</strong> ${metrics.weight} kg • ` +
    `<strong>Estimado:</strong> ${formatBRL(metrics.price)} • ` +
    `<strong>Sprites HD:</strong> ${hdSpriteCount}/${installedTotal} peças. ` +
    `${compatSummary}. ${stockSummary}.`;

  playSfx('install');
}

function toggleOsvaldoCollapsed(forceState) {
  const dock = document.getElementById('osvaldo-assistant');
  const toggleBtn = document.getElementById('btn-osvaldo-toggle');
  if (!dock) return;

  state.osvaldoCollapsed = typeof forceState === 'boolean' ? forceState : !state.osvaldoCollapsed;
  dock.classList.toggle('collapsed', state.osvaldoCollapsed);
  if (toggleBtn) {
    toggleBtn.textContent = state.osvaldoCollapsed ? '+' : '−';
    toggleBtn.title = state.osvaldoCollapsed ? 'Expandir dicas do Osvaldo' : 'Recolher dicas do Osvaldo';
  }
  playSfx('nav');
}

function initOsvaldoAssistant() {
  const toggleBtn = document.getElementById('btn-osvaldo-toggle');
  const avatarBtn = document.getElementById('btn-osvaldo-avatar');
  const nextTipBtn = document.getElementById('btn-osvaldo-next-tip');
  const analyzeBtn = document.getElementById('btn-osvaldo-analyze');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleOsvaldoCollapsed();
    });
  }

  if (avatarBtn) {
    avatarBtn.addEventListener('click', () => {
      toggleOsvaldoCollapsed();
    });
  }

  if (nextTipBtn) {
    nextTipBtn.addEventListener('click', () => {
      const activeCatId =
        state.selectedCategory ||
        (PART_CATEGORIES[state.wizardStep] ? PART_CATEGORIES[state.wizardStep].id : 'quadro');
      const tips = buildOsvaldoTipsForCategory(activeCatId);
      const currentIdx = Number(state.osvaldoTipIndexByCat[activeCatId] || 0);
      state.osvaldoTipIndexByCat[activeCatId] = (currentIdx + 1) % tips.length;
      state.osvaldoMode = 'tip';
      playSfx('nav');
      updateOsvaldoTip(true, true);
    });
  }

  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', () => {
      analyzeCurrentBikeWithOsvaldo();
    });
  }

  updateOsvaldoTip(true);
}

document.addEventListener('DOMContentLoaded', init);
