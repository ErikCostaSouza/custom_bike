// ============================================================================
// VELOCUSTOM - Oficina Reaproveitada (4 Modelos + Editar Modelo), Garagem c/ Specs & Admin
// ============================================================================

const STORAGE_GARAGE_KEY = 'velocustom_saved_garage_v1';
const STORAGE_ORDERS_KEY = 'velocustom_orders_v1';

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

// Catálogo Completo de Peças e Inventário com Especificações Técnicas Detalhadas
const PART_CATEGORIES = [
  {
    id: 'quadro',
    name: 'Quadro & Garfo',
    icon: '🚲',
    focus: { zoom: 1.35, panX: 0, panY: 10 },
    colorLabel: 'Pintura Principal do Quadro',
    secondaryColorLabel: 'Cor dos Decalques / Detalhes',
    options: [
      {
        id: 'aero_carbon',
        sku: 'VC-FRM-001',
        brand: 'VELOCUSTOM LAB',
        name: 'Carbon Pro Aero SL',
        desc: 'Tubos aerodinâmicos esculpidos em fibra de carbono Toray T1100 de alto módulo.',
        price: 3800,
        weightGrams: 890,
        stock: 6,
        material: 'Fibra de Carbono UD T1100',
        dimensions: 'Eixo Passante 12x142mm • Movimento Central T47 • Canote Aero',
        compatibility: 'Estrada / Speed Aero',
        maintenanceNotes: 'Requer torquímetro para aperto de componentes e inspeção anual.',
        scores: { weight: 96, price: 35, comfort: 55, maintenance: 60 },
        stats: { speed: 15, weight: 16, comfort: -4, terrain: 0 },
        weightKg: -0.6
      },
      {
        id: 'endurance_alu',
        sku: 'VC-FRM-002',
        brand: 'CANNONDALE / ALX',
        name: 'SmartForm Alloy C1',
        desc: 'Alumínio 6069 hidroformado com soldas polidas, altíssima durabilidade e baixa manutenção.',
        price: 2200,
        weightGrams: 1380,
        stock: 14,
        material: 'Alumínio 6069 Triple-Butted',
        dimensions: 'Eixo 12x142mm • BSA Rosca Inglesa 68mm • Furação p/ Bagageiro',
        compatibility: 'Urbano / Estrada Endurance / Gravel Leve',
        maintenanceNotes: 'Altíssima resistência a impactos urbanos e manutenção extremamente simples.',
        scores: { weight: 68, price: 92, comfort: 82, maintenance: 95 },
        stats: { speed: 4, weight: 6, comfort: 10, terrain: 8 },
        weightKg: 0.2
      },
      {
        id: 'gravel_adv',
        sku: 'VC-FRM-003',
        brand: 'SPECIALIZED / ADV',
        name: 'Terra Carbon All-Road',
        desc: 'Quadro com absorção vertical de vibrações, protetor de tubo inferior e clearance para pneus 50c.',
        price: 3400,
        weightGrams: 1050,
        stock: 9,
        material: 'Carbono FACT 10r c/ Elastômero',
        dimensions: 'Clearance até 700x50c • 6 Pontos de Fixação Bikepacking • UDH',
        compatibility: 'Gravel / Expedição / All-Road',
        maintenanceNotes: 'Gancheira universal UDH fácil de encontrar e rolamentos vedados contra lama.',
        scores: { weight: 86, price: 55, comfort: 90, maintenance: 78 },
        stats: { speed: 8, weight: 10, comfort: 12, terrain: 16 },
        weightKg: -0.25
      }
    ]
  },
  {
    id: 'rodas',
    name: 'Rodas & Aros',
    icon: '🛞',
    focus: { zoom: 1.55, panX: -130, panY: -55 },
    colorLabel: 'Cor dos Detalhes de Aro & Cubo',
    options: [
      {
        id: 'alloy_low',
        sku: 'VC-WHL-101',
        brand: 'DT SWISS',
        name: 'P1800 Spline 28mm Alloy',
        desc: 'Aro de perfil baixo em alumínio anodizado, fácil centragem e cubos DT Swiss 370.',
        price: 1200,
        weightGrams: 1650,
        stock: 18,
        material: 'Alumínio Sleeve-Joint + Raios Inox',
        dimensions: 'Perfil 28mm • Largura Interna 20mm • Centerlock',
        compatibility: 'Universal (Estrada, Urbano e Gravel)',
        maintenanceNotes: 'Raios externos padrão J-Bend fáceis de substituir em qualquer oficina.',
        rimDepth: 14,
        spokes: 'classic',
        scores: { weight: 72, price: 94, comfort: 84, maintenance: 96 },
        stats: { speed: 4, weight: 8, comfort: 8, terrain: 6 },
        weightKg: 0.0
      },
      {
        id: 'carbon_aero55',
        sku: 'VC-WHL-102',
        brand: 'ZIPP',
        name: '404 Firecrest Carbon 55mm',
        desc: 'Perfil alto aerodinâmico com textura ABLC que corta o vento e economiza watts.',
        price: 2600,
        weightGrams: 1410,
        stock: 7,
        material: 'Fibra de Carbono Hookless Aero',
        dimensions: 'Perfil 55mm • Largura Interna 23mm • Tubeless Ready',
        compatibility: 'Estrada Aero / Gravel Rápido',
        maintenanceNotes: 'Exige uso de selante tubeless e verificação periódica de tensão dos raios aero.',
        rimDepth: 28,
        spokes: 'aero',
        scores: { weight: 92, price: 48, comfort: 64, maintenance: 65 },
        stats: { speed: 15, weight: 12, comfort: -2, terrain: -2 },
        weightKg: -0.35
      },
      {
        id: 'trispoke_carbon',
        sku: 'VC-WHL-103',
        brand: 'HED / ENVE',
        name: 'Tri-Spoke Carbon Track Pro',
        desc: 'Roda monobloco de 3 pás em carbono para visual agressivo e rigidez extrema.',
        price: 3200,
        weightGrams: 1490,
        stock: 4,
        material: 'Carbono Monocoque 3K Moldado',
        dimensions: 'Perfil 60mm • 3 Pás Estruturais • Rolamentos Cerâmicos',
        compatibility: 'Estrada / Urbano Performance',
        maintenanceNotes: 'Não possui raios para empenar, mas exige cuidado com rolamentos cerâmicos.',
        rimDepth: 24,
        spokes: 'trispoke',
        scores: { weight: 85, price: 30, comfort: 45, maintenance: 74 },
        stats: { speed: 18, weight: 8, comfort: -6, terrain: -6 },
        weightKg: -0.2
      },
      {
        id: 'gravel_heavy',
        sku: 'VC-WHL-104',
        brand: 'MAVIC',
        name: 'Allroad S Gravel 35mm',
        desc: 'Aros largos reforçados com 24 raios duplamente conificados para impactos severos.',
        price: 1650,
        weightGrams: 1760,
        stock: 11,
        material: 'Maxtal Alloy UST Sem Furos',
        dimensions: 'Perfil 35mm • Largura Interna 25mm • Cubos Instant Drive 360',
        compatibility: 'Gravel / Urbano Pesado / Cicloturismo',
        maintenanceNotes: 'Aro selado sem necessidade de fita tubeless; cubos desmontáveis sem ferramentas.',
        rimDepth: 19,
        spokes: 'dense',
        scores: { weight: 65, price: 78, comfort: 90, maintenance: 92 },
        stats: { speed: 5, weight: 5, comfort: 12, terrain: 15 },
        weightKg: 0.15
      }
    ]
  },
  {
    id: 'pneus',
    name: 'Pneus',
    icon: '🍩',
    focus: { zoom: 1.65, panX: 145, panY: -55 },
    colorLabel: 'Cor da Faixa Lateral do Pneu',
    options: [
      {
        id: 'slick_race',
        sku: 'VC-TIR-201',
        brand: 'PIRELLI',
        name: 'P Zero Race Slick 700x28c',
        desc: 'Composto SmartEVO de competição para mínima resistência ao rolamento no asfalto.',
        price: 580,
        weightGrams: 460,
        stock: 22,
        material: 'Borracha SmartEVO 120 TPI',
        dimensions: '700x28c (28-622) • Pressão 75–100 PSI',
        compatibility: 'Estrada / Asfalto Liso',
        maintenanceNotes: 'Composto macio de alta performance; calibrar antes de cada pedal.',
        tread: 'slick',
        thickness: 13,
        scores: { weight: 95, price: 68, comfort: 55, maintenance: 62 },
        stats: { speed: 14, weight: 10, comfort: 0, terrain: -8 },
        weightKg: -0.2
      },
      {
        id: 'tanwall_allroad',
        sku: 'VC-TIR-202',
        brand: 'VITTORIA',
        name: 'Corsa Control Tanwall 700x32c',
        desc: 'Lateral clássica bege em algodão Corespun com grafeno para conforto e aderência.',
        price: 640,
        weightGrams: 540,
        stock: 15,
        material: 'Algodão 320 TPI + Grafeno 2.0',
        dimensions: '700x32c (32-622) • Pressão 60–85 PSI',
        compatibility: 'Estrada / All-Road / Urbano',
        maintenanceNotes: 'Excelente equilíbrio entre rodagem macia e proteção contra furos.',
        tread: 'semi',
        thickness: 15,
        forceSidewall: '#d4a373',
        scores: { weight: 84, price: 62, comfort: 84, maintenance: 76 },
        stats: { speed: 11, weight: 8, comfort: 8, terrain: 5 },
        weightKg: -0.1
      },
      {
        id: 'gravel_knobby',
        sku: 'VC-TIR-203',
        brand: 'CONTINENTAL',
        name: 'Terra Trail Cravudo 700x45c',
        desc: 'Cravos pronunciados com proteção ProTection nas laterais para cascalho e terra.',
        price: 690,
        weightGrams: 920,
        stock: 13,
        material: 'BlackChili Compound + ProTection',
        dimensions: '700x45c (45-622) • Pressão 35–55 PSI',
        compatibility: 'Gravel / Terra / Urbano Esburacado',
        maintenanceNotes: 'Grande volume de ar que absorve buracos e reduz drasticamente pinch-flats.',
        tread: 'knobby',
        thickness: 19,
        scores: { weight: 60, price: 58, comfort: 96, maintenance: 86 },
        stats: { speed: -2, weight: -2, comfort: 14, terrain: 20 },
        weightKg: 0.3
      },
      {
        id: 'urban_reflex',
        sku: 'VC-TIR-204',
        brand: 'SCHWALBE',
        name: 'Marathon Plus Urbano Antifuro',
        desc: 'Camada SmartGuard de 5mm impenetrável a cacos de vidro com faixa refletiva.',
        price: 480,
        weightGrams: 1180,
        stock: 25,
        material: 'Composto Endurance + SmartGuard 5mm',
        dimensions: '700x38c (38-622) • Faixa Refletiva 3M',
        compatibility: 'Urbano / Trabalho / Cicloturismo',
        maintenanceNotes: 'Praticamente à prova de furos por até 10.000 km de uso urbano.',
        tread: 'urban',
        thickness: 16,
        scores: { weight: 48, price: 95, comfort: 88, maintenance: 99 },
        stats: { speed: 3, weight: 0, comfort: 12, terrain: 8 },
        weightKg: 0.25
      }
    ]
  },
  {
    id: 'guidao',
    name: 'Guidão & Cockpit',
    icon: '🕹️',
    focus: { zoom: 1.85, panX: -125, panY: 95 },
    colorLabel: 'Cor da Fita de Guidão / Manopla',
    options: [
      {
        id: 'drop_aero',
        sku: 'VC-BAR-301',
        brand: 'ENVE',
        name: 'SES Aero Road Drop Carbon',
        desc: 'Guidão curvo de estrada com topo achatado aerodinâmico para sprints.',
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
        weightKg: -0.15
      },
      {
        id: 'drop_flare',
        sku: 'VC-BAR-302',
        brand: 'RITCHEY',
        name: 'VentureMax Gravel Flare 24°',
        desc: 'Drop com abertura lateral ergonômica para estabilidade e múltiplas pegadas.',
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
        weightKg: -0.05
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
        weightKg: 0.05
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
        weightKg: -0.1
      }
    ]
  },
  {
    id: 'selim',
    name: 'Selim & Canote',
    icon: '💺',
    focus: { zoom: 1.9, panX: 95, panY: 105 },
    colorLabel: 'Cor do Revestimento do Selim',
    options: [
      {
        id: 'saddle_carbon',
        sku: 'VC-SDL-401',
        brand: 'FIZIK',
        name: 'Vento Argo R1 Carbon',
        desc: 'Selim curto ultraleve com trilhos em carbono trançado para máxima potência.',
        price: 780,
        weightGrams: 179,
        stock: 9,
        material: 'Base Nylon-Carbono + Trilhos Carbono 7x9mm',
        dimensions: '265mm x 140mm • Nariz Curto Performance',
        compatibility: 'Estrada / Gravel Competição',
        maintenanceNotes: 'Impermeável e fácil de limpar; exige castanha compatível com trilhos ovais.',
        shape: 'racing',
        scores: { weight: 98, price: 52, comfort: 60, maintenance: 82 },
        stats: { speed: 8, weight: 12, comfort: 0, terrain: 0 },
        weightKg: -0.2
      },
      {
        id: 'saddle_gel',
        sku: 'VC-SDL-402',
        brand: 'SELLE ITALIA',
        name: 'Novus Boost Evo Gel Superflow',
        desc: 'Canal central amplo de alívio perineal e camada de Silicon Gel que absorve impactos.',
        price: 490,
        weightGrams: 265,
        stock: 19,
        material: 'Fibra-Tek Sintético Impermeável + Gel',
        dimensions: '248mm x 145mm • Trilhos Manganês 7mm',
        compatibility: 'Universal (Estrada, Trabalho e Gravel)',
        maintenanceNotes: 'Zero manutenção: material sintético resistente a sol e chuva.',
        shape: 'comfort',
        scores: { weight: 78, price: 90, comfort: 95, maintenance: 96 },
        stats: { speed: 2, weight: 4, comfort: 16, terrain: 6 },
        weightKg: 0.1
      },
      {
        id: 'saddle_brooks',
        sku: 'VC-SDL-403',
        brand: 'BROOKS ENGLAND',
        name: 'B17 Carved Couro Clássico',
        desc: 'Couro legítimo vegetal artesanal com rebites em cobre que se molda à sua anatomia.',
        price: 890,
        weightGrams: 510,
        stock: 6,
        material: 'Couro Vegetal 5mm + Estrutura em Aço',
        dimensions: '275mm x 175mm • Feito à mão na Inglaterra',
        compatibility: 'Urbano / Gravel / Cicloturismo',
        maintenanceNotes: 'Dura décadas, mas requer hidratação periódica com cera Proofide e proteção contra chuva forte.',
        shape: 'classic',
        scores: { weight: 50, price: 46, comfort: 98, maintenance: 65 },
        stats: { speed: 0, weight: -2, comfort: 18, terrain: 8 },
        weightKg: 0.25
      }
    ]
  },
  {
    id: 'transmissao',
    name: 'Transmissão & Freios',
    icon: '⚙️',
    focus: { zoom: 1.85, panX: 35, panY: -75 },
    colorLabel: 'Cor das Pinças de Freio & Detalhes',
    options: [
      {
        id: 'shimano_road',
        sku: 'VC-DRV-501',
        brand: 'SHIMANO',
        name: 'Ultegra Di2 R8100 2x12v Disc',
        desc: 'Trocas eletrônicas sem fio ultrarrápidas com coroa dupla 52/36t e freios hidráulicos.',
        price: 2900,
        weightGrams: 2420,
        stock: 5,
        material: 'Alumínio Forjado Hollowtech II + Carbono',
        dimensions: '2x12 Velocidades • Coroa 52/36t • Cassete 11-30t',
        compatibility: 'Bike de Estrada / Speed',
        maintenanceNotes: 'Trocas eletrônicas não desregulam cabos; recarga de bateria a cada 1.000 km.',
        gearing: '2x_road',
        scores: { weight: 90, price: 42, comfort: 75, maintenance: 72 },
        stats: { speed: 15, weight: 10, comfort: 4, terrain: 2 },
        weightKg: -0.25
      },
      {
        id: 'sram_gravel',
        sku: 'VC-DRV-502',
        brand: 'SRAM',
        name: 'Force XPLR AXS 1x12v Mullet',
        desc: 'Coroa única Narrow-Wide com embreagem Orbit que impede a queda da corrente na terra.',
        price: 3100,
        weightGrams: 2290,
        stock: 7,
        material: 'Braços de Pedivela em Carbono + Cassete X-Glide',
        dimensions: '1x12 Velocidades • Coroa 40t • Cassete 10-44t',
        compatibility: 'Gravel / Estrada 1x',
        maintenanceNotes: 'Sem câmbio dianteiro (menos peças para acumular barro) e bateria removível.',
        gearing: '1x_mullet',
        scores: { weight: 94, price: 38, comfort: 82, maintenance: 80 },
        stats: { speed: 10, weight: 12, comfort: 6, terrain: 16 },
        weightKg: -0.3
      },
      {
        id: 'shimano_urban',
        sku: 'VC-DRV-503',
        brand: 'SHIMANO',
        name: 'CUES LinkGlide 1x11v c/ Protetor',
        desc: 'Tecnologia LinkGlide com dentes 3x mais espessos e protetor integrado para uso diário.',
        price: 1350,
        weightGrams: 2780,
        stock: 16,
        material: 'Aço Tratado LinkGlide + Alumínio',
        dimensions: '1x11 Velocidades • Coroa 42t c/ Chainguard • 11-45t',
        compatibility: 'Bike p/ Trabalho / Gravel / Urbano',
        maintenanceNotes: 'Campeão de baixa manutenção: dura até 3x mais que transmissões comuns e não suja a roupa.',
        gearing: '1x_urban',
        scores: { weight: 65, price: 96, comfort: 90, maintenance: 99 },
        stats: { speed: 4, weight: 4, comfort: 12, terrain: 8 },
        weightKg: 0.15
      }
    ]
  },
  {
    id: 'acessorios',
    name: 'Acessórios & Kits',
    icon: '🎒',
    focus: { zoom: 1.35, panX: 0, panY: 20 },
    colorLabel: 'Cor das Bolsas / Acessórios',
    options: [
      {
        id: 'clean',
        sku: 'VC-ACC-601',
        brand: 'PURE BUILD',
        name: 'Visual Limpo (Sem Acessórios)',
        desc: 'Estética minimalista, menor peso possível e zero peças extras para limpar.',
        price: 0,
        weightGrams: 0,
        stock: 99,
        material: 'N/A',
        dimensions: 'Sem acessórios adicionais instalados',
        compatibility: 'Universal',
        maintenanceNotes: 'Zero manutenção adicional.',
        kit: 'none',
        scores: { weight: 100, price: 100, comfort: 55, maintenance: 100 },
        stats: { speed: 6, weight: 10, comfort: 0, terrain: 0 },
        weightKg: 0.0
      },
      {
        id: 'bottles_gps',
        sku: 'VC-ACC-602',
        brand: 'ELITE + GARMIN',
        name: 'Caramanholas Duplas + GPS Aero',
        desc: '2 suportes em compósito com garrafas térmicas e ciclocomputador GPS no guidão.',
        price: 490,
        weightGrams: 250,
        stock: 17,
        material: 'Poliamida Reforçada c/ Fibra + Polímero BPA-Free',
        dimensions: '2x Garrafas 550ml + Suporte Out-Front Aero',
        compatibility: 'Estrada / Gravel / Urbano',
        maintenanceNotes: 'Apenas higienização das garrafas e recarga USB do GPS.',
        kit: 'bottles',
        scores: { weight: 88, price: 78, comfort: 78, maintenance: 90 },
        stats: { speed: 5, weight: 6, comfort: 6, terrain: 6 },
        weightKg: 0.25
      },
      {
        id: 'urban_commuter',
        sku: 'VC-ACC-603',
        brand: 'TOPEAK URBAN',
        name: 'Kit Commuter (Para-lamas + Bagageiro + Farol)',
        desc: 'Para-lamas completos contra chuva, bagageiro traseiro c/ alforge e farol LED 800 lm.',
        price: 780,
        weightGrams: 950,
        stock: 12,
        material: 'Alumínio Tubular 6061 + Policarbonato Inquebrável',
        dimensions: 'Capacidade de Carga 25 kg • Farol USB-C IPX6',
        compatibility: 'Bike p/ Ir pro Trabalho / Urbana',
        maintenanceNotes: 'Protege a transmissão e o ciclista da água e lama da rua, reduzindo desgaste.',
        kit: 'commuter',
        scores: { weight: 55, price: 72, comfort: 98, maintenance: 92 },
        stats: { speed: -3, weight: -6, comfort: 18, terrain: 8 },
        weightKg: 0.95
      },
      {
        id: 'bikepacking',
        sku: 'VC-ACC-604',
        brand: 'APIDURA',
        name: 'Kit Bikepacking Expedition (3 Bolsas)',
        desc: 'Bolsa de quadro, bolsa de selim e bolsa de guidão 100% impermeáveis com costura selada.',
        price: 960,
        weightGrams: 850,
        stock: 8,
        material: 'Laminado Triplo Impermeável Hexalon',
        dimensions: 'Volume Total 24 Litros (Quadro 4.5L + Selim 11L + Guidão 8.5L)',
        compatibility: 'Gravel / Estrada Longa Distância',
        maintenanceNotes: 'Fixação por fitas de velcro Hypalon sem parafusos.',
        kit: 'bikepacking',
        scores: { weight: 62, price: 54, comfort: 88, maintenance: 85 },
        stats: { speed: -4, weight: -8, comfort: 12, terrain: 18 },
        weightKg: 0.85
      }
    ]
  }
];

// ============================================================================
// 4 MODELOS PRÉ-MONTADOS PARA CADA TIPO DE BIKE:
// 1) Meio Termo (Equilibrado) | 2) Mais Leve | 3) Mais Barato | 4) Mais Confortável
// ============================================================================
const BIKE_TYPE_PRESETS = {
  estrada: {
    id: 'estrada',
    title: 'BIKE DE ESTRADA',
    subtitle: 'Road Aero Performance',
    baseWeight: 7.8,
    baseStats: { speed: 62, weight: 60, comfort: 42, terrain: 30 },
    geometry: 'estrada',
    models: [
      {
        id: 'meio_termo',
        shortLabel: 'Meio Termo',
        name: 'EQUILIBRADO (MEIO TERMO)',
        desc: 'O balanço ideal entre velocidade, peso competitivo e preço justo para estrada.',
        priorities: { weight: 2, price: 2, comfort: 2, maintenance: 2 },
        build: {
          quadro: { option: 'aero_carbon', color: '#ef4444', secondaryColor: '#f8fafc' },
          rodas: { option: 'carbon_aero55', color: '#f59e0b' },
          pneus: { option: 'tanwall_allroad', color: '#d4a373' },
          guidao: { option: 'drop_aero', color: '#0f172a' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_road', color: '#ef4444' },
          acessorios: { option: 'bottles_gps', color: '#1e293b' }
        }
      },
      {
        id: 'mais_leve',
        shortLabel: 'Mais Leve',
        name: 'ULTRALEVE PRO (MAIS LEVE)',
        desc: 'Configuração de peso mínimo em carbono puro e sem acessórios extras para subidas e sprints.',
        priorities: { weight: 3, price: 3, comfort: 1, maintenance: 1 },
        build: {
          quadro: { option: 'aero_carbon', color: '#1e293b', secondaryColor: '#fbbf24' },
          rodas: { option: 'trispoke_carbon', color: '#fbbf24' },
          pneus: { option: 'slick_race', color: '#0f172a' },
          guidao: { option: 'drop_aero', color: '#0f172a' },
          selim: { option: 'saddle_carbon', color: '#0f172a' },
          transmissao: { option: 'sram_gravel', color: '#fbbf24' },
          acessorios: { option: 'clean', color: '#0f172a' }
        }
      },
      {
        id: 'mais_barato',
        shortLabel: 'Mais Barato',
        name: 'ECONÔMICO (MAIS BARATO)',
        desc: 'Entrada inteligente no ciclismo de estrada com quadro em alumínio e baixíssimo custo de oficina.',
        priorities: { weight: 1, price: 1, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'endurance_alu', color: '#3b82f6', secondaryColor: '#f8fafc' },
          rodas: { option: 'alloy_low', color: '#38bdf8' },
          pneus: { option: 'slick_race', color: '#1e293b' },
          guidao: { option: 'bullhorn', color: '#0f172a' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_urban', color: '#38bdf8' },
          acessorios: { option: 'clean', color: '#1e293b' }
        }
      },
      {
        id: 'mais_confortavel',
        shortLabel: 'Confortável',
        name: 'GRAN FONDO (MAIS CONFORTÁVEL)',
        desc: 'Preparada para pedais longos sem dor nas costas: pneus 32c macios, guidão flare e selim em gel.',
        priorities: { weight: 2, price: 2, comfort: 3, maintenance: 2 },
        build: {
          quadro: { option: 'gravel_adv', color: '#f1f5f9', secondaryColor: '#0f172a' },
          rodas: { option: 'alloy_low', color: '#ef4444' },
          pneus: { option: 'tanwall_allroad', color: '#d4a373' },
          guidao: { option: 'drop_flare', color: '#c28e5c' },
          selim: { option: 'saddle_gel', color: '#c28e5c' },
          transmissao: { option: 'shimano_road', color: '#ef4444' },
          acessorios: { option: 'bottles_gps', color: '#1e293b' }
        }
      }
    ]
  },
  trabalho: {
    id: 'trabalho',
    title: 'BIKE P/ IR PRO TRABALHO',
    subtitle: 'Urban Commuter & Mobilidade',
    baseWeight: 9.6,
    baseStats: { speed: 44, weight: 46, comfort: 68, terrain: 50 },
    geometry: 'trabalho',
    models: [
      {
        id: 'meio_termo',
        shortLabel: 'Meio Termo',
        name: 'COMMUTER EQUILIBRADA (MEIO TERMO)',
        desc: 'Pronta para o dia a dia: para-lamas, bagageiro, farol LED, pneus antifuro e baixa manutenção.',
        priorities: { weight: 2, price: 2, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'endurance_alu', color: '#06b6d4', secondaryColor: '#f8fafc' },
          rodas: { option: 'alloy_low', color: '#38bdf8' },
          pneus: { option: 'urban_reflex', color: '#334155' },
          guidao: { option: 'flat_urban', color: '#c28e5c' },
          selim: { option: 'saddle_gel', color: '#c28e5c' },
          transmissao: { option: 'shimano_urban', color: '#fbbf24' },
          acessorios: { option: 'urban_commuter', color: '#1e293b' }
        }
      },
      {
        id: 'mais_leve',
        shortLabel: 'Mais Leve',
        name: 'URBAN EXPRESS (MAIS LEVE)',
        desc: 'Fácil de subir escadas de apartamento e ágil no trânsito: quadro de carbono e cockpit bullhorn.',
        priorities: { weight: 3, price: 3, comfort: 1, maintenance: 2 },
        build: {
          quadro: { option: 'aero_carbon', color: '#64748b', secondaryColor: '#38bdf8' },
          rodas: { option: 'carbon_aero55', color: '#38bdf8' },
          pneus: { option: 'slick_race', color: '#0f172a' },
          guidao: { option: 'bullhorn', color: '#0f172a' },
          selim: { option: 'saddle_carbon', color: '#0f172a' },
          transmissao: { option: 'sram_gravel', color: '#38bdf8' },
          acessorios: { option: 'clean', color: '#0f172a' }
        }
      },
      {
        id: 'mais_barato',
        shortLabel: 'Mais Barato',
        name: 'CITY SMART (MAIS BARATO)',
        desc: 'O menor investimento para ir trabalhar todos os dias sem gastar com combustível ou oficina.',
        priorities: { weight: 1, price: 1, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'endurance_alu', color: '#10b981', secondaryColor: '#0f172a' },
          rodas: { option: 'alloy_low', color: '#10b981' },
          pneus: { option: 'urban_reflex', color: '#1e293b' },
          guidao: { option: 'flat_urban', color: '#0f172a' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_urban', color: '#10b981' },
          acessorios: { option: 'clean', color: '#0f172a' }
        }
      },
      {
        id: 'mais_confortavel',
        shortLabel: 'Confortável',
        name: 'LOUNGE CRUISER (MAIS CONFORTÁVEL)',
        desc: 'Postura 100% ereta, selim clássico de couro Brooks, pneus largos que engolem buracos e kit completo.',
        priorities: { weight: 1, price: 2, comfort: 3, maintenance: 3 },
        build: {
          quadro: { option: 'gravel_adv', color: '#d6bfa3', secondaryColor: '#0f172a' },
          rodas: { option: 'gravel_heavy', color: '#fbbf24' },
          pneus: { option: 'gravel_knobby', color: '#d4a373' },
          guidao: { option: 'flat_urban', color: '#c28e5c' },
          selim: { option: 'saddle_brooks', color: '#c28e5c' },
          transmissao: { option: 'shimano_urban', color: '#fbbf24' },
          acessorios: { option: 'urban_commuter', color: '#1e293b' }
        }
      }
    ]
  },
  gravel: {
    id: 'gravel',
    title: 'GRAVEL',
    subtitle: 'All-Road & Terra / Aventura',
    baseWeight: 8.6,
    baseStats: { speed: 52, weight: 54, comfort: 58, terrain: 66 },
    geometry: 'gravel',
    models: [
      {
        id: 'meio_termo',
        shortLabel: 'Meio Termo',
        name: 'ALL-ROAD EQUILIBRADA (MEIO TERMO)',
        desc: 'Pronta tanto para o asfalto quanto para estradões de terra, com bolsas impermeáveis e grupo 1x12.',
        priorities: { weight: 2, price: 2, comfort: 2, maintenance: 2 },
        build: {
          quadro: { option: 'gravel_adv', color: '#84cc16', secondaryColor: '#fbbf24' },
          rodas: { option: 'gravel_heavy', color: '#fbbf24' },
          pneus: { option: 'gravel_knobby', color: '#d4a373' },
          guidao: { option: 'drop_flare', color: '#c28e5c' },
          selim: { option: 'saddle_gel', color: '#c28e5c' },
          transmissao: { option: 'sram_gravel', color: '#fbbf24' },
          acessorios: { option: 'bottles_gps', color: '#1e293b' }
        }
      },
      {
        id: 'mais_leve',
        shortLabel: 'Mais Leve',
        name: 'GRAVEL RACE (MAIS LEVE)',
        desc: 'Focada em provas de Gravel rápido: quadro e rodas de carbono 55mm com pneus semi-slick.',
        priorities: { weight: 3, price: 3, comfort: 1, maintenance: 2 },
        build: {
          quadro: { option: 'aero_carbon', color: '#f97316', secondaryColor: '#f8fafc' },
          rodas: { option: 'carbon_aero55', color: '#f97316' },
          pneus: { option: 'tanwall_allroad', color: '#d4a373' },
          guidao: { option: 'drop_aero', color: '#0f172a' },
          selim: { option: 'saddle_carbon', color: '#0f172a' },
          transmissao: { option: 'sram_gravel', color: '#f97316' },
          acessorios: { option: 'clean', color: '#0f172a' }
        }
      },
      {
        id: 'mais_barato',
        shortLabel: 'Mais Barato',
        name: 'GRAVEL TRILHA (MAIS BARATO)',
        desc: 'Alumínio indestrutível e mecânica simples para explorar estradões sem gastar muito.',
        priorities: { weight: 1, price: 1, comfort: 2, maintenance: 3 },
        build: {
          quadro: { option: 'endurance_alu', color: '#d6bfa3', secondaryColor: '#0f172a' },
          rodas: { option: 'alloy_low', color: '#f59e0b' },
          pneus: { option: 'gravel_knobby', color: '#1e293b' },
          guidao: { option: 'drop_flare', color: '#0f172a' },
          selim: { option: 'saddle_gel', color: '#0f172a' },
          transmissao: { option: 'shimano_urban', color: '#f59e0b' },
          acessorios: { option: 'clean', color: '#1e293b' }
        }
      },
      {
        id: 'mais_confortavel',
        shortLabel: 'Confortável',
        name: 'EXPEDITION TOUR (MAIS CONFORTÁVEL)',
        desc: 'Conforto absoluto para viagens de vários dias: selim Brooks em couro, pneus 45c e kit Bikepacking.',
        priorities: { weight: 1, price: 2, comfort: 3, maintenance: 2 },
        build: {
          quadro: { option: 'gravel_adv', color: '#8b5cf6', secondaryColor: '#fbbf24' },
          rodas: { option: 'gravel_heavy', color: '#fbbf24' },
          pneus: { option: 'gravel_knobby', color: '#d4a373' },
          guidao: { option: 'drop_flare', color: '#c28e5c' },
          selim: { option: 'saddle_brooks', color: '#c28e5c' },
          transmissao: { option: 'shimano_urban', color: '#fbbf24' },
          acessorios: { option: 'bikepacking', color: '#8c7355' }
        }
      }
    ]
  }
};

// ============================================================================
// ESTADO GLOBAL DA APLICAÇÃO
// ============================================================================
const state = {
  bikeType: 'estrada',
  presetModelIndex: 0, // 0: Meio Termo, 1: Mais Leve, 2: Mais Barato, 3: Mais Confortável
  // workshopMode:
  // 'models' = vendo os 4 modelos pré-feitos na oficina com setas ❮ ❯ e botão "Editar Modelo"
  // 'edit'   = editando o modelo selecionado dentro da MESMA oficina (Prioridades + Point & Click por peça)
  workshopMode: 'models',
  priorities: {
    weight: 2,
    price: 2,
    comfort: 2,
    maintenance: 2
  },
  selectedCategory: null,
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
  adminActiveTab: 'inventory', // 'inventory' | 'orders'
  adminCategoryFilter: 'all',
  adminSearchQuery: '',
  adminSelectedSku: 'VC-FRM-001',
  orders: [],
  adminOrderStatusFilter: 'all', // 'all' | 'aberto' | 'feito'
  adminOrderSearchQuery: '',
  selectedOrderId: null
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

function buildBikeSVG(bikeType, buildConfig, options = {}) {
  const {
    interactive = true,
    isFlippedLeftSide = false,
    selectedCategory = null
  } = options;

  const preset = BIKE_TYPE_PRESETS[bikeType] || BIKE_TYPE_PRESETS.estrada;
  const geom = preset.geometry;

  const frameData = getOptionData('quadro', buildConfig.quadro.option);
  const wheelData = getOptionData('rodas', buildConfig.rodas.option);
  const tireData = getOptionData('pneus', buildConfig.pneus.option);
  const barData = getOptionData('guidao', buildConfig.guidao.option);
  const saddleData = getOptionData('selim', buildConfig.selim.option);
  const driveData = getOptionData('transmissao', buildConfig.transmissao.option);
  const accData = getOptionData('acessorios', buildConfig.acessorios.option);

  const frameColor = buildConfig.quadro.color || '#ef4444';
  const decalColor = buildConfig.quadro.secondaryColor || '#f8fafc';
  const wheelAccent = buildConfig.rodas.color || '#f59e0b';
  const tireSidewall = tireData.forceSidewall || buildConfig.pneus.color || '#1e293b';
  const barColor = buildConfig.guidao.color || '#0f172a';
  const saddleColor = buildConfig.selim.color || '#0f172a';
  const driveAccent = buildConfig.transmissao.color || '#fbbf24';
  const accColor = buildConfig.acessorios.color || '#1e293b';

  const rearWheel = { x: 230, y: 340 };
  const frontWheel = { x: 650, y: 340 };
  const wheelRadius = 118;
  const bb = { x: 405, y: 345 };

  let seatCluster = { x: 340, y: 175 };
  let headTop = { x: 585, y: 162 };
  let headBottom = { x: 602, y: 222 };
  let seatStayJoin = { x: 352, y: 205 };
  let aeroMultiplier = frameData.id === 'aero_carbon' ? 1.28 : 1.0;

  if (geom === 'estrada') {
    seatCluster = { x: 342, y: 170 };
    headTop = { x: 590, y: 166 };
    headBottom = { x: 606, y: 226 };
    seatStayJoin = { x: 358, y: 218 };
  } else if (geom === 'trabalho') {
    seatCluster = { x: 335, y: 186 };
    headTop = { x: 574, y: 144 };
    headBottom = { x: 595, y: 215 };
    seatStayJoin = { x: 340, y: 194 };
  } else if (geom === 'gravel') {
    seatCluster = { x: 338, y: 180 };
    headTop = { x: 582, y: 155 };
    headBottom = { x: 602, y: 220 };
    seatStayJoin = { x: 346, y: 198 };
  }

  const partClass = (catId) => {
    if (!interactive) return '';
    return `bike-part-group ${selectedCategory === catId ? 'part-selected' : ''}`;
  };

  const partAttr = (catId) => (interactive ? `data-part="${catId}"` : '');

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
    const tread = tireData.tread || 'slick';
    const thickness = tireData.thickness || 15;
    if (tread === 'knobby') {
      const knobs = 36;
      const rOuter = wheelRadius + thickness / 2 + 2;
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

  const tireThickness = tireData.thickness || 15;
  const rimDepth = wheelData.rimDepth || 18;
  const rimRadius = wheelRadius - tireThickness / 2 - rimDepth / 2 + 2;
  const spokeInnerRadius = wheelRadius - tireThickness / 2 - rimDepth;

  const renderDiscBrakes = (opacity = 1) => `
    <g opacity="${opacity}">
      <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="28" fill="none" stroke="#cbd5e1" stroke-width="5" stroke-dasharray="6 3" />
      <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="18" fill="none" stroke="#64748b" stroke-width="2" />
      <rect x="${rearWheel.x - 10}" y="${rearWheel.y - 34}" width="16" height="12" rx="3" fill="${driveAccent}" stroke="#0f172a" stroke-width="1.5" />
      <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="28" fill="none" stroke="#cbd5e1" stroke-width="5" stroke-dasharray="6 3" />
      <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="18" fill="none" stroke="#64748b" stroke-width="2" />
      <rect x="${frontWheel.x - 32}" y="${frontWheel.y - 18}" width="15" height="13" rx="3" fill="${driveAccent}" stroke="#0f172a" stroke-width="1.5" />
    </g>
  `;

  const gearing = driveData.gearing || '2x_road';
  const cassetteRadius = gearing === '1x_mullet' ? 34 : 25;
  const chainringRadius = gearing === '2x_road' ? 35 : 30;

  const renderDrivetrain = (opacity = 1) => `
    <g class="${partClass('transmissao')}" ${partAttr('transmissao')} opacity="${opacity}">
      <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${cassetteRadius}" fill="#334155" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 2" />
      <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${cassetteRadius * 0.65}" fill="#1e293b" stroke="#cbd5e1" stroke-width="2" />
      <path d="M ${rearWheel.x} ${rearWheel.y + 8} L ${rearWheel.x + 12} ${rearWheel.y + 44} L ${rearWheel.x - 4} ${rearWheel.y + 52} Z" fill="#1e293b" stroke="${driveAccent}" stroke-width="2" />
      <circle cx="${rearWheel.x + 8}" cy="${rearWheel.y + 44}" r="6" fill="${driveAccent}" />
      <line x1="${rearWheel.x}" y1="${rearWheel.y - cassetteRadius + 2}" x2="${bb.x}" y2="${bb.y - chainringRadius + 2}" stroke="#cbd5e1" stroke-width="3.5" stroke-dasharray="5 2" />
      <line x1="${rearWheel.x + 8}" y1="${rearWheel.y + 46}" x2="${bb.x}" y2="${bb.y + chainringRadius - 2}" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="5 2" />
      <circle cx="${bb.x}" cy="${bb.y}" r="${chainringRadius}" fill="#0f172a" stroke="${driveAccent}" stroke-width="4" stroke-dasharray="8 3" />
      ${
        gearing === '1x_urban'
          ? `<circle cx="${bb.x}" cy="${bb.y}" r="${chainringRadius + 5}" fill="none" stroke="#334155" stroke-width="4" />`
          : `<circle cx="${bb.x}" cy="${bb.y}" r="${chainringRadius - 9}" fill="none" stroke="#64748b" stroke-width="2" />`
      }
      <circle cx="${bb.x}" cy="${bb.y}" r="9" fill="${driveAccent}" />
      <line x1="${bb.x}" y1="${bb.y}" x2="${bb.x + 32}" y2="${bb.y + 42}" stroke="#0f172a" stroke-width="9" stroke-linecap="round" />
      <line x1="${bb.x}" y1="${bb.y}" x2="${bb.x + 32}" y2="${bb.y + 42}" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
      <rect x="${bb.x + 20}" y="${bb.y + 39}" width="26" height="8" rx="3" fill="${driveAccent}" stroke="#0f172a" stroke-width="1.5" />
    </g>
  `;

  function renderHandlebar() {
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

  function renderSaddle() {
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

  function renderAccessories() {
    const kit = accData.kit || 'none';
    if (kit === 'none') {
      return `<g class="${partClass('acessorios')}" ${partAttr('acessorios')}></g>`;
    }

    if (kit === 'bottles') {
      return `
        <g class="${partClass('acessorios')}" ${partAttr('acessorios')}>
          <g transform="translate(462, 255) rotate(-40)">
            <rect x="-12" y="-26" width="24" height="50" rx="6" fill="${accColor}" stroke="${decalColor}" stroke-width="2" />
            <rect x="-7" y="-33" width="14" height="7" rx="2" fill="#ef4444" />
          </g>
          <g transform="translate(388, 255) rotate(-18)">
            <rect x="-11" y="-24" width="22" height="46" rx="6" fill="${accColor}" stroke="${decalColor}" stroke-width="2" />
            <rect x="-6" y="-31" width="12" height="7" rx="2" fill="#ef4444" />
          </g>
          <rect x="${headTop.x + 28}" y="${headTop.y - 34}" width="22" height="10" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
        </g>
      `;
    }

    if (kit === 'commuter') {
      const rFender = wheelRadius + tireThickness / 2 + 7;
      return `
        <g class="${partClass('acessorios')}" ${partAttr('acessorios')}>
          <path d="M ${rearWheel.x - rFender} ${rearWheel.y} A ${rFender} ${rFender} 0 0 1 ${rearWheel.x + rFender * 0.85} ${rearWheel.y - rFender * 0.52}"
                fill="none" stroke="${accColor}" stroke-width="7" stroke-linecap="round" />
          <path d="M ${frontWheel.x - rFender * 0.85} ${frontWheel.y - rFender * 0.52} A ${rFender} ${rFender} 0 0 1 ${frontWheel.x + rFender * 0.45} ${frontWheel.y - rFender * 0.88}"
                fill="none" stroke="${accColor}" stroke-width="7" stroke-linecap="round" />
          <line x1="${rearWheel.x - 75}" y1="${seatCluster.y + 18}" x2="${seatCluster.x - 4}" y2="${seatCluster.y + 18}" stroke="${accColor}" stroke-width="6" stroke-linecap="round" />
          <line x1="${rearWheel.x}" y1="${rearWheel.y}" x2="${rearWheel.x - 55}" y2="${seatCluster.y + 18}" stroke="#64748b" stroke-width="3.5" />
          <line x1="${rearWheel.x}" y1="${rearWheel.y}" x2="${rearWheel.x - 15}" y2="${seatCluster.y + 18}" stroke="#64748b" stroke-width="3.5" />
          <rect x="${rearWheel.x - 68}" y="${seatCluster.y - 16}" width="46" height="32" rx="6" fill="${accColor}" stroke="${decalColor}" stroke-width="2" />
          <rect x="${headTop.x + 12}" y="${headTop.y - 6}" width="18" height="12" rx="4" fill="#0f172a" stroke="#fbbf24" stroke-width="2" />
          <polygon points="${headTop.x + 30},${headTop.y} ${headTop.x + 115},${headTop.y + 18} ${headTop.x + 115},${headTop.y + 52}" fill="url(#headlightBeam)" opacity="0.55" />
        </g>
      `;
    }

    if (kit === 'bikepacking') {
      return `
        <g class="${partClass('acessorios')}" ${partAttr('acessorios')}>
          <polygon points="${seatCluster.x + 12},${seatCluster.y + 12} ${headTop.x - 20},${headTop.y + 12} ${headBottom.x - 34},${headBottom.y + 10} ${bb.x - 8},${bb.y - 70}"
                   fill="${accColor}" stroke="#0f172a" stroke-width="3" opacity="0.95" />
          <line x1="${seatCluster.x + 28}" y1="${seatCluster.y + 28}" x2="${headTop.x - 45}" y2="${headTop.y + 26}" stroke="${decalColor}" stroke-width="3" stroke-linecap="round" />
          <path d="M ${seatCluster.x - 24} ${seatCluster.y - 36} L ${seatCluster.x - 92} ${seatCluster.y - 54} L ${seatCluster.x - 84} ${seatCluster.y - 16} L ${seatCluster.x - 20} ${seatCluster.y - 14} Z"
                fill="${accColor}" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="${headTop.x + 36}" cy="${headTop.y - 2}" r="18" fill="${accColor}" stroke="${decalColor}" stroke-width="2.5" />
        </g>
      `;
    }

    return '';
  }

  const downTubePoly = createSculptedTubePolygon(
    bb.x,
    bb.y,
    headBottom.x,
    headBottom.y,
    24 * aeroMultiplier,
    28 * aeroMultiplier
  );
  const topTubePoly = createSculptedTubePolygon(
    seatCluster.x,
    seatCluster.y,
    headTop.x,
    headTop.y,
    18 * aeroMultiplier,
    22 * aeroMultiplier
  );
  const seatTubePoly = createSculptedTubePolygon(
    bb.x,
    bb.y,
    seatCluster.x,
    seatCluster.y,
    22 * aeroMultiplier,
    18 * aeroMultiplier
  );
  const headTubePoly = createSculptedTubePolygon(
    headTop.x,
    headTop.y - 6,
    headBottom.x,
    headBottom.y + 6,
    24 * aeroMultiplier,
    26 * aeroMultiplier
  );
  const chainStayPoly = createSculptedTubePolygon(rearWheel.x, rearWheel.y, bb.x, bb.y, 11, 19);
  const seatStayPoly = createSculptedTubePolygon(rearWheel.x, rearWheel.y, seatStayJoin.x, seatStayJoin.y, 9, 14);
  const forkPoly = createSculptedTubePolygon(headBottom.x, headBottom.y, frontWheel.x, frontWheel.y, 22 * aeroMultiplier, 11);

  const downTubeCenterX = (bb.x + headBottom.x) / 2 + 2;
  const downTubeCenterY = (bb.y + headBottom.y) / 2 + 1;
  const downTubeAngle = Math.atan2(headBottom.y - bb.y, headBottom.x - bb.x) * (180 / Math.PI);
  const textFlipTransform = isFlippedLeftSide ? 'scale(-1, 1)' : '';

  return `
    <svg viewBox="0 0 880 500" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="headlightBeam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.75" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="${rearWheel.x}" cy="${rearWheel.y + wheelRadius + 14}" rx="85" ry="10" fill="rgba(0,0,0,0.45)" />
      <ellipse cx="${frontWheel.x}" cy="${frontWheel.y + wheelRadius + 14}" rx="85" ry="10" fill="rgba(0,0,0,0.45)" />

      ${isFlippedLeftSide ? renderDrivetrain(0.35) : renderDiscBrakes(0.55)}

      <!-- CAMADA 1: PNEUS -->
      <g class="${partClass('pneus')}" ${partAttr('pneus')}>
        ${renderTireDetails(rearWheel.x, rearWheel.y)}
        ${renderTireDetails(frontWheel.x, frontWheel.y)}
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${wheelRadius}" fill="none" stroke="#111827" stroke-width="${tireThickness}" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${wheelRadius - tireThickness * 0.28}" fill="none" stroke="${tireSidewall}" stroke-width="${tireThickness * 0.38}" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${wheelRadius}" fill="none" stroke="#111827" stroke-width="${tireThickness}" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${wheelRadius - tireThickness * 0.28}" fill="none" stroke="${tireSidewall}" stroke-width="${tireThickness * 0.38}" />
      </g>

      <!-- CAMADA 2: RODAS & AROS -->
      <g class="${partClass('rodas')}" ${partAttr('rodas')}>
        ${renderWheelSpokes(rearWheel.x, rearWheel.y, spokeInnerRadius)}
        ${renderWheelSpokes(frontWheel.x, frontWheel.y, spokeInnerRadius)}
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${rimRadius}" fill="none" stroke="#0f172a" stroke-width="${rimDepth}" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="${rimRadius}" fill="none" stroke="${wheelAccent}" stroke-width="3" stroke-dasharray="32 160" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${rimRadius}" fill="none" stroke="#0f172a" stroke-width="${rimDepth}" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="${rimRadius}" fill="none" stroke="${wheelAccent}" stroke-width="3" stroke-dasharray="32 160" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="12" fill="${wheelAccent}" stroke="#0f172a" stroke-width="3" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="12" fill="${wheelAccent}" stroke="#0f172a" stroke-width="3" />
      </g>

      <!-- CAMADA 3: ACESSÓRIOS -->
      ${renderAccessories()}

      <!-- CAMADA 4: QUADRO & GARFO ESCULPIDO -->
      <g class="${partClass('quadro')}" ${partAttr('quadro')}>
        <polygon points="${chainStayPoly}" fill="${frameColor}" stroke="#090d16" stroke-width="2" stroke-linejoin="round" />
        <polygon points="${seatStayPoly}" fill="${frameColor}" stroke="#090d16" stroke-width="2" stroke-linejoin="round" />
        <polygon points="${seatTubePoly}" fill="${frameColor}" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />
        <polygon points="${downTubePoly}" fill="${frameColor}" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />
        <polygon points="${topTubePoly}" fill="${frameColor}" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />
        <polygon points="${headTubePoly}" fill="${frameColor}" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />
        <polygon points="${forkPoly}" fill="${frameColor}" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />

        <circle cx="${bb.x}" cy="${bb.y}" r="${15 * aeroMultiplier}" fill="${frameColor}" />
        <circle cx="${seatCluster.x}" cy="${seatCluster.y}" r="11" fill="${frameColor}" />
        <circle cx="${headTop.x}" cy="${headTop.y}" r="12" fill="${frameColor}" />
        <circle cx="${headBottom.x}" cy="${headBottom.y}" r="13" fill="${frameColor}" />
        <circle cx="${rearWheel.x}" cy="${rearWheel.y}" r="9" fill="${frameColor}" stroke="#090d16" stroke-width="2" />
        <circle cx="${frontWheel.x}" cy="${frontWheel.y}" r="8" fill="${frameColor}" stroke="#090d16" stroke-width="2" />

        <line x1="${seatCluster.x + 22}" y1="${seatCluster.y - 2}" x2="${headTop.x - 28}" y2="${headTop.y - 2}"
              stroke="${decalColor}" stroke-width="4" stroke-linecap="round" />
        <line x1="${headBottom.x + 10}" y1="${headBottom.y + 26}" x2="${frontWheel.x - 10}" y2="${frontWheel.y - 26}"
              stroke="${decalColor}" stroke-width="3.5" stroke-linecap="round" opacity="0.9" />
        <line x1="${bb.x + 18}" y1="${bb.y - 16}" x2="${headBottom.x - 18}" y2="${headBottom.y + 4}"
              stroke="rgba(255,255,255,0.22)" stroke-width="2.5" stroke-linecap="round" />

        <g transform="translate(${downTubeCenterX}, ${downTubeCenterY}) rotate(${downTubeAngle}) ${textFlipTransform}">
          <text x="0" y="4" text-anchor="middle" fill="${decalColor}" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="12.5" letter-spacing="2.8">
            VELOCUSTOM
          </text>
        </g>
      </g>

      <!-- CAMADA 5: SELIM & GUIDÃO -->
      ${renderSaddle()}
      ${renderHandlebar()}

      <!-- CAMADA 6: TRANSMISSÃO OU FREIOS EM PRIMEIRO PLANO -->
      ${isFlippedLeftSide ? renderDiscBrakes(1) : renderDrivetrain(1)}
    </svg>
  `;
}

// ============================================================================
// NAVEGAÇÃO ENTRE OS 4 MODELOS PRÉ-MONTADOS NA OFICINA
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
  state.workshopMode = 'edit';
  state.selectedCategory = null;
  playSfx('install');
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
}

function updatePresetModelUI() {
  const preset = BIKE_TYPE_PRESETS[state.bikeType];
  if (!preset || !preset.models) return;

  const models = preset.models;
  const total = models.length;
  const idx = state.presetModelIndex;
  const currentModel = models[idx];
  const prevModel = models[(idx - 1 + total) % total];
  const nextModel = models[(idx + 1) % total];

  const isModelsMode = state.workshopMode === 'models';

  document.getElementById('workshop-mode-badge').textContent = isModelsMode
    ? 'OFICINA // ESCOLHA UM DOS 4 MODELOS'
    : `OFICINA // EDITANDO: ${currentModel.shortLabel.toUpperCase()}`;

  document.getElementById('preset-model-counter').textContent = isModelsMode
    ? `MODELO PRÉ-MONTADO ${idx + 1} / ${total}`
    : `EDITANDO MODELO BASE ${idx + 1} / ${total}`;
  document.getElementById('preset-model-name').textContent = currentModel.name;
  document.getElementById('preset-model-desc').textContent = currentModel.desc;

  document.getElementById('prev-model-label').textContent = prevModel.shortLabel;
  document.getElementById('next-model-label').textContent = nextModel.shortLabel;

  // Mostra o botão "Editar Este Modelo" no banner quando estiver no modo 4 Modelos
  const btnBannerEdit = document.getElementById('btn-banner-edit-model');
  if (btnBannerEdit) {
    btnBannerEdit.textContent = isModelsMode ? '🔧 Editar Este Modelo' : '✓ Modo Edição Ativo';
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
      if (opt.id === currentModelBuild[cat.id].option) typeAffinity = 10;

      const totalScore = 400 - (distWeight + distPrice + distComfort + distMaint) + typeAffinity;
      if (totalScore > bestScore) {
        bestScore = totalScore;
        bestOption = opt;
      }
    });

    state.build[cat.id].option = bestOption.id;
  });
}

// ============================================================================
// CÁLCULO DE MÉTRICAS E BARRAS DE ATRIBUTOS
// ============================================================================
function calculateBuildMetrics(bikeType = state.bikeType, buildConfig = state.build) {
  const preset = BIKE_TYPE_PRESETS[bikeType] || BIKE_TYPE_PRESETS.estrada;
  let totalPrice = 0;
  let totalWeight = preset.baseWeight;
  let sumComfort = 0;
  let sumMaint = 0;
  let sumWeightScore = 0;
  let sumPriceScore = 0;
  let speedScore = preset.baseStats.speed;

  PART_CATEGORIES.forEach((cat) => {
    const sel = buildConfig[cat.id];
    const opt = getOptionData(cat.id, sel.option);
    if (opt) {
      totalPrice += opt.price;
      totalWeight += opt.weightKg || 0;
      speedScore += (opt.stats && opt.stats.speed) || 0;

      const sc = opt.scores || { weight: 75, price: 75, comfort: 75, maintenance: 75 };
      sumWeightScore += sc.weight;
      sumPriceScore += sc.price;
      sumComfort += sc.comfort;
      sumMaint += sc.maintenance;
    }
  });

  const count = PART_CATEGORIES.length;
  const clamp = (v) => Math.max(15, Math.min(100, Math.round(v)));

  return {
    price: totalPrice,
    weight: Math.max(6.2, totalWeight).toFixed(1),
    weightStat: clamp(sumWeightScore / count),
    priceStat: clamp(sumPriceScore / count),
    comfort: clamp(sumComfort / count),
    maintenance: clamp(sumMaint / count),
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

  container.innerHTML = buildBikeSVG(state.bikeType, state.build, {
    interactive: true,
    isFlippedLeftSide,
    selectedCategory: state.selectedCategory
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
      // Clicar em uma peça entra no Modo Edição na mesma oficina!
      state.workshopMode = 'edit';
      selectCategory(partId);
    });
  });

  updateStatsAndPriceUI();
  renderQuickPartPills();
}

function updateStatsAndPriceUI() {
  const metrics = calculateBuildMetrics();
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
  container.innerHTML = PART_CATEGORIES.map((cat) => `
    <button class="quick-pill-btn ${state.workshopMode === 'edit' && state.selectedCategory === cat.id ? 'active' : ''}" data-quick-cat="${cat.id}">
      ${cat.icon} ${cat.name}
    </button>
  `).join('');

  container.querySelectorAll('[data-quick-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.workshopMode = 'edit';
      selectCategory(btn.dataset.quickCat);
    });
  });
}

// ============================================================================
// MENU DA OFICINA REAPROVEITADA:
// MODO 1 ('models'): Os 4 Modelos dos 4 Tipos + Botão "Editar Modelo"
// MODO 2 ('edit'):   Edição do Modelo na mesma Oficina (Prioridades + Peça por Peça)
// ============================================================================
function setWorkshopMode(mode) {
  state.workshopMode = mode;
  if (mode === 'models') {
    state.selectedCategory = null;
    if (state.autoFocusPart) resetCamera();
  }
  playSfx('nav');
  updatePresetModelUI();
  renderGTAMenu();
  renderWorkshopBike();
}

function renderGTAMenu() {
  const menuContent = document.getElementById('gta-menu-content');
  const submenuNav = document.getElementById('submenu-nav');
  const bannerSub = document.getElementById('menu-banner-sub');
  const categoryTitle = document.getElementById('menu-category-title');
  const menuCounter = document.getElementById('menu-counter');
  const selectedPill = document.getElementById('selected-part-pill');
  const tabModels = document.getElementById('tab-mode-models');
  const tabEdit = document.getElementById('tab-mode-edit');

  tabModels.classList.toggle('active', state.workshopMode === 'models');
  tabEdit.classList.toggle('active', state.workshopMode === 'edit');

  const preset = BIKE_TYPE_PRESETS[state.bikeType];
  const models = preset.models;

  // ---------------- MODO 1: OS 4 MODELOS PRÉ-MONTADOS + OPÇÃO DE EDITAR ----------------
  if (state.workshopMode === 'models') {
    submenuNav.classList.add('hidden');
    bannerSub.textContent = `${preset.title} // 4 PERFIS`;
    categoryTitle.textContent = 'ESCOLHA OU EDITE UM MODELO';
    menuCounter.textContent = `${state.presetModelIndex + 1} / ${models.length}`;

    let html = `
      <p class="priority-intro">
        Navegue pelos <strong>4 modelos</strong> usando as setas <strong>❮ ❯</strong> na bike ou clique em <strong>"🔧 Editar Modelo"</strong> para customizar esse modelo aqui mesmo na oficina:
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
              🔧 Editar Modelo →
            </button>
          </div>
        </div>
      `;
      })
      .join('');

    menuContent.innerHTML = html;

    // Clicar no card seleciona e mostra o modelo na oficina
    menuContent.querySelectorAll('[data-select-model]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-edit-model]')) return;
        applyPresetModel(Number(card.dataset.selectModel));
      });
    });

    // Clicar em "Editar Modelo" abre o modo de edição na MESMA oficina
    menuContent.querySelectorAll('[data-edit-model]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        enterEditModeForModel(Number(btn.dataset.editModel));
      });
    });

    return;
  }

  // ---------------- MODO 2: EDITAR O MODELO NA MESMA OFICINA ----------------
  const currentModel = models[state.presetModelIndex];

  if (!state.selectedCategory) {
    submenuNav.classList.remove('hidden');
    document.getElementById('btn-back-categories').textContent = '← Voltar para os 4 Modelos';
    selectedPill.textContent = `Editando: ${currentModel.shortLabel}`;

    bannerSub.textContent = `EDITANDO // ${currentModel.name}`;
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

    html += `<div class="submenu-section-title" style="margin-top: 0.7rem;">Entrar no Detalhe de Cada Equipamento</div>`;

    html += PART_CATEGORIES.map((cat) => {
      const currentOpt = getOptionData(cat.id, state.build[cat.id].option);
      return `
        <button class="gta-category-item" data-cat="${cat.id}">
          <div class="cat-item-left">
            <div class="cat-icon">${cat.icon}</div>
            <div class="cat-info">
              <strong>${cat.name}</strong>
              <small>${currentOpt.brand} • ${currentOpt.name}</small>
            </div>
          </div>
          <span class="cat-arrow">›</span>
        </button>
      `;
    }).join('');

    html += `
      <button id="btn-save-preset-model" class="btn-enter-details-cta" style="margin-top: 0.6rem;">
        <span>💾 ATUALIZAR ESTE MODELO (${currentModel.shortLabel.toUpperCase()})</span>
        <span>✓</span>
      </button>
    `;

    menuContent.innerHTML = html;

    menuContent.querySelectorAll('.priority-lvl-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pillarId = btn.dataset.pillar;
        const val = Number(btn.dataset.val);
        state.priorities[pillarId] = val;
        applyPriorityProfileToBuild();
        playSfx('install');
        renderGTAMenu();
        renderWorkshopBike();
      });
    });

    menuContent.querySelectorAll('.gta-category-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCategory(btn.dataset.cat);
      });
    });

    document.getElementById('btn-save-preset-model').addEventListener('click', () => {
      // Atualiza o modelo pré-feito na memória para refletir as edições feitas na oficina
      currentModel.build = JSON.parse(JSON.stringify(state.build));
      currentModel.priorities = { ...state.priorities };
      playSfx('install');
      const btn = document.getElementById('btn-save-preset-model');
      btn.innerHTML = `<span>✓ MODELO "${currentModel.shortLabel.toUpperCase()}" ATUALIZADO!</span><span>✓</span>`;
      setTimeout(() => {
        setWorkshopMode('models');
      }, 900);
    });

    return;
  }

  // Submenu de uma peça específica dentro do Modo Edição
  const cat = PART_CATEGORIES.find((c) => c.id === state.selectedCategory);
  if (!cat) return;

  const currentSelection = state.build[cat.id];
  submenuNav.classList.remove('hidden');
  document.getElementById('btn-back-categories').textContent = '← Voltar para Peças do Modelo';
  bannerSub.textContent = `EDITANDO PEÇA // ${currentModel.shortLabel.toUpperCase()}`;
  categoryTitle.textContent = cat.name.toUpperCase();
  selectedPill.textContent = `${cat.icon} ${cat.name}`;
  const currentIndex = cat.options.findIndex((o) => o.id === currentSelection.option) + 1;
  menuCounter.textContent = `${currentIndex} / ${cat.options.length}`;

  let html = `<div class="submenu-section-title">Equipamento &amp; Marca</div>`;

  html += cat.options.map((opt) => {
    const isInstalled = currentSelection.option === opt.id;
    return `
      <button class="equipment-option-btn ${isInstalled ? 'installed' : ''}" data-opt-id="${opt.id}">
        <div class="eq-main">
          <span class="eq-brand">${opt.brand}</span>
          <strong>${opt.name}</strong>
          <span class="eq-desc">${opt.desc}</span>
          <div class="eq-meta-tags">
            <span class="eq-mini-tag">⚖️ ${opt.weightGrams || 500}g</span>
            <span class="eq-mini-tag">🔧 Manut: ${(opt.scores && opt.scores.maintenance) || 80}%</span>
          </div>
        </div>
        <div class="eq-right">
          ${isInstalled ? '<span class="installed-badge">INSTALADO</span>' : ''}
          <span class="eq-price">${opt.price === 0 ? 'Incluso' : formatBRL(opt.price)}</span>
        </div>
      </button>
    `;
  }).join('');

  html += `<div class="submenu-section-title">${cat.colorLabel}</div>`;
  html += `<div class="color-palette-grid">`;
  html += COLOR_PALETTE.map((c) => `
    <button
      class="color-swatch-btn ${currentSelection.color === c.hex ? 'selected' : ''}"
      style="background: ${c.hex};"
      title="${c.name}"
      data-color-hex="${c.hex}"
    ></button>
  `).join('');
  html += `</div>`;

  if (cat.secondaryColorLabel) {
    html += `<div class="submenu-section-title">${cat.secondaryColorLabel}</div>`;
    html += `<div class="color-palette-grid">`;
    html += ACCENT_COLORS.map((c) => `
      <button
        class="color-swatch-btn ${currentSelection.secondaryColor === c.hex ? 'selected' : ''}"
        style="background: ${c.hex};"
        title="${c.name}"
        data-sec-color-hex="${c.hex}"
      ></button>
    `).join('');
    html += `</div>`;
  }

  menuContent.innerHTML = html;

  menuContent.querySelectorAll('[data-opt-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.build[cat.id].option = btn.dataset.optId;
      playSfx('install');
      renderGTAMenu();
      renderWorkshopBike();
    });
  });

  menuContent.querySelectorAll('[data-color-hex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.build[cat.id].color = btn.dataset.colorHex;
      playSfx('install');
      renderGTAMenu();
      renderWorkshopBike();
    });
  });

  menuContent.querySelectorAll('[data-sec-color-hex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.build[cat.id].secondaryColor = btn.dataset.secColorHex;
      playSfx('install');
      renderGTAMenu();
      renderWorkshopBike();
    });
  });
}

function selectCategory(catId) {
  state.selectedCategory = catId;
  if (catId) {
    state.workshopMode = 'edit';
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
  try {
    const raw = localStorage.getItem(STORAGE_GARAGE_KEY);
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
      id: 'garage_sample_1',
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
    localStorage.setItem(STORAGE_GARAGE_KEY, JSON.stringify(state.garage));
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
      state.garage = state.garage.filter((g) => g.id !== btn.dataset.delId);
      saveGarageToStorage();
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

  const metrics = calculateBuildMetrics(entry.bikeType, entry.build);
  const svgPreview = buildBikeSVG(entry.bikeType, entry.build, {
    interactive: false,
    isFlippedLeftSide: state.garageSpecFlipped
  });

  const partsSpecHtml = PART_CATEGORIES.map((cat) => {
    const sel = entry.build[cat.id];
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
      Especificações de Cada Peça Instalada (7 Componentes)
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
        return `
        <div class="inv-item-card ${isSelected ? 'selected' : ''}" data-sku="${item.sku}">
          <div class="inv-card-top">
            <span class="inv-sku">${item.sku}</span>
            <span class="inv-stock-pill">${item.stock} em estoque</span>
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
            🔍 Ver Detalhes &amp; Especificações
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

function renderAdminSpecDrawer(allItems) {
  const drawer = document.getElementById('admin-spec-drawer');
  const item = allItems.find((i) => i.sku === state.adminSelectedSku) || allItems[0];
  if (!item) return;

  const sc = item.scores || { weight: 75, price: 75, comfort: 75, maintenance: 75 };

  drawer.innerHTML = `
    <div class="spec-drawer-header">
      <span class="spec-cat-badge">${item.categoryIcon} ${item.categoryName} • ${item.sku}</span>
      <h3>${item.brand} ${item.name}</h3>
      <p>${item.desc}</p>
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
        <strong>${item.stock} unidades disponíveis</strong>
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

    <button id="btn-equip-from-admin" class="btn-finish-gta" style="width: 100%; margin-top: auto;">
      🔧 Equipar esta Peça na Oficina Agora →
    </button>
  `;

  document.getElementById('btn-equip-from-admin').addEventListener('click', () => {
    state.build[item.categoryId].option = item.id;
    state.workshopMode = 'edit';
    state.selectedCategory = item.categoryId;
    switchScreen('workshop-screen');
    updatePresetModelUI();
    renderGTAMenu();
    renderWorkshopBike();
    playSfx('install');
  });
}

// ============================================================================
// ABA DE ADMIN: PEDIDOS, FATURAMENTO (QUANTO VENDEU) & CHAMADOS (FEITO = ENCERRADO)
// ============================================================================
function loadOrdersFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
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
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(state.orders));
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
  playSfx('install');
  renderAdminOrders();
}

function switchAdminTab(tabName) {
  state.adminActiveTab = tabName === 'orders' ? 'orders' : 'inventory';

  const tabInvBtn = document.getElementById('btn-admin-tab-inventory');
  const tabOrdBtn = document.getElementById('btn-admin-tab-orders');
  const paneInv = document.getElementById('admin-pane-inventory');
  const paneOrd = document.getElementById('admin-pane-orders');
  const headerTitle = document.getElementById('admin-header-title');
  const btnNewPart = document.getElementById('btn-open-new-part-modal');

  const isOrders = state.adminActiveTab === 'orders';
  tabInvBtn.classList.toggle('active', !isOrders);
  tabOrdBtn.classList.toggle('active', isOrders);
  paneInv.classList.toggle('hidden', isOrders);
  paneOrd.classList.toggle('hidden', !isOrders);

  if (headerTitle) {
    headerTitle.textContent = isOrders
      ? 'CENTRAL DE PEDIDOS, VENDAS & CHAMADOS'
      : 'INVENTÁRIO DE PEÇAS CADASTRADAS';
  }

  if (btnNewPart) {
    btnNewPart.style.display = isOrders ? 'none' : 'inline-flex';
  }

  if (isOrders) {
    renderAdminOrders();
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
  const svgPreview = buildBikeSVG(order.bikeType, order.build, { interactive: false });

  const partsChecklistHtml = PART_CATEGORIES.map((cat) => {
    const sel = order.build[cat.id];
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
      Checklist de Peças da Ordem de Serviço (7 Itens)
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
      e.target.closest('.preset-model-banner')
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
    const workshopActive = document.getElementById('workshop-screen').classList.contains('active');
    if (!workshopActive) return;

    if (e.key === 'r' || e.key === 'R') {
      toggleRotate180();
    } else if (e.key === 'ArrowLeft') {
      applyPresetModel(state.presetModelIndex - 1);
    } else if (e.key === 'ArrowRight') {
      applyPresetModel(state.presetModelIndex + 1);
    } else if (e.key === 'Escape' && state.selectedCategory) {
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
  state.workshopMode = 'models'; // Começa na visão dos 4 Modelos com opção de Editar Modelo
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
  PART_CATEGORIES.forEach((cat) => {
    const randomOpt = cat.options[Math.floor(Math.random() * cat.options.length)];
    const randomColor = COLOR_PALETTE[Math.floor(Math.random() * COLOR_PALETTE.length)];
    state.build[cat.id].option = randomOpt.id;
    state.build[cat.id].color = randomColor.hex;
    if (cat.secondaryColorLabel) {
      const randomSec = ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)];
      state.build[cat.id].secondaryColor = randomSec.hex;
    }
  });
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

  const preset = BIKE_TYPE_PRESETS[state.bikeType];
  const currentModel = preset.models[state.presetModelIndex];
  const metrics = calculateBuildMetrics();

  titleEl.textContent = `${preset.title} (${metrics.weight} kg)`;
  nameInput.value = `${preset.title} • ${currentModel.shortLabel} #${state.garage.length + 1}`;

  preview.innerHTML = buildBikeSVG(state.bikeType, state.build, {
    interactive: false,
    isFlippedLeftSide: state.rotationDeg > 90
  });

  list.innerHTML = PART_CATEGORIES.map((cat) => {
    const sel = state.build[cat.id];
    const opt = getOptionData(cat.id, sel.option);
    return `
      <li>
        <span>${cat.icon} ${cat.name}</span>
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

  const openQuiz = () => {
    playSfx('nav');
    document.getElementById('quiz-modal').classList.remove('hidden');
  };

  // Botões de Início e Quiz
  document.getElementById('btn-start-custom').addEventListener('click', openQuiz);
  document.getElementById('hero-preview-trigger').addEventListener('click', openQuiz);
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
  document.getElementById('btn-garage-new-bike').addEventListener('click', openQuiz);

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

  // Abas internas do Painel Admin (1. Inventário de Peças | 2. Pedidos & Vendas / Chamados)
  document.getElementById('btn-admin-tab-inventory').addEventListener('click', () => {
    playSfx('nav');
    switchAdminTab('inventory');
  });
  document.getElementById('btn-admin-tab-orders').addEventListener('click', () => {
    playSfx('nav');
    switchAdminTab('orders');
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
      newPartModal.classList.add('hidden');
      e.target.reset();
      playSfx('install');
      renderAdminInventory();
    }
  });

  // Cards de escolha "Qual tipo você quer?"
  document.querySelectorAll('.type-card').forEach((card) => {
    card.addEventListener('click', () => {
      selectBikeTypeAndEnterWorkshop(card.dataset.type);
    });
  });

  // Abas na mesma Oficina (1. 4 Modelos Base vs 2. Editar Modelo)
  document.getElementById('tab-mode-models').addEventListener('click', () => {
    setWorkshopMode('models');
  });
  document.getElementById('tab-mode-edit').addEventListener('click', () => {
    setWorkshopMode('edit');
  });

  // Botão Voltar no Submenu da Oficina
  document.getElementById('btn-back-type').addEventListener('click', openQuiz);
  document.getElementById('btn-back-categories').addEventListener('click', () => {
    if (state.selectedCategory) {
      selectCategory(null);
    } else {
      setWorkshopMode('models');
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
}

document.addEventListener('DOMContentLoaded', init);
