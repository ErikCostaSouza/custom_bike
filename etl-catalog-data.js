// GERADO AUTOMATICAMENTE PELO PIPELINE ETL MEDALLION (python etl/run_pipeline.py)
// Contém o Catálogo Gold de Quadros e Garfos Reais com Geometrias de Fábrica (mm / graus).
window.VELOCUSTOM_ETL_GOLD = {
  "generatedAt": "2026-12-19T02:38:34.201371+00:00",
  "pipelineVersion": "2.1.0-medallion-full-bike-sprites",
  "stats": {
    "totalFrames": 15,
    "totalForks": 10,
    "uniqueBrands": 15,
    "hdFrameSprites": 4,
    "hdForkSprites": 3,
    "hdComponentSprites": 15,
    "totalHdSprites": 22
  },
  "spriteReport": {
    "processedAt": "2026-12-19T02:38:09.459204+00:00",
    "totalSprites": 23,
    "framesSprites": 4,
    "forksSprites": 3,
    "componentSprites": 15,
    "characterSprites": 1,
    "byEntity": {
      "frames": 4,
      "forks": 3,
      "handlebars": 3,
      "wheels": 3,
      "saddles": 3,
      "drivetrains": 2,
      "brakes": 1,
      "pedals": 3,
      "characters": 1
    },
    "rejected": [],
    "s3BronzeKeys": [],
    "s3SilverKeys": [],
    "s3GoldKeys": []
  },
  "frames": [
    {
      "id": "tarmac_sl8",
      "sku": "VC-FRM-SL8",
      "categoryId": "quadro",
      "brand": "SPECIALIZED",
      "name": "S-Works Tarmac SL8",
      "desc": "Quadro de competição ultraleve com frente esculpida Speed Sniffer e triângulo traseiro rebaixado (dropped seatstays).",
      "price": 6400,
      "weightGrams": 685,
      "weightKg": 0.69,
      "stock": 5,
      "material": "Carbono FACT 12r",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "aero_sl8",
      "defaultColor": "#ef4444",
      "defaultDecal": "#f8fafc",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 32,
      "sizeRef": "54 (M)",
      "dimensions": "Tam 54 (M) • Stack 534mm • Reach 387mm • HTA 73.0° • Chainstay 410mm • Pneu até 32mm",
      "geometry": {
        "stackMm": 534.0,
        "reachMm": 387.0,
        "headTubeAngle": 73.0,
        "seatTubeAngle": 74.0,
        "headTubeLengthMm": 131.0,
        "seatTubeLengthMm": 475.0,
        "chainstayMm": 410.0,
        "bbDropMm": 72.0,
        "wheelbaseMm": 978.0,
        "droppedSeatstayRatio": 0.72
      },
      "compatibility": "Estrada / Speed Aero / Competição",
      "maintenanceNotes": "Cabeamento interno completo; usar torquímetro de 4-5 Nm em todos os apertos.",
      "scores": {
        "weight": 77,
        "price": 30,
        "comfort": 62,
        "maintenance": 66
      },
      "stats": {
        "speed": 16,
        "weight": 13,
        "comfort": 2,
        "terrain": 0
      },
      "etlSource": "specialized_official_geo_2026",
      "sprite": {
        "url": "assets/sprites/frames/tarmac_sl8.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/frames/tarmac_sl8.png",
        "width": 917,
        "height": 577,
        "anchors": {
          "rearAxle": {
            "x": 0.032,
            "y": 0.798
          },
          "bottomBracket": {
            "x": 0.483,
            "y": 0.935
          },
          "seatClamp": {
            "x": 0.362,
            "y": 0.132
          },
          "headTop": {
            "x": 0.924,
            "y": 0.025
          },
          "headBottom": {
            "x": 0.958,
            "y": 0.285
          }
        },
        "scaleRef": {
          "anchorA": "rearAxle",
          "anchorB": "bottomBracket",
          "realDistanceMm": 410
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    {
      "id": "cervelo_s5",
      "sku": "VC-FRM-S5",
      "categoryId": "quadro",
      "brand": "CERVÉLO",
      "name": "S5 Disc Aero Carbon",
      "desc": "Ícone aerodinâmico puro com recorte profundo no tubo do selim abraçando a roda traseira e tubos perfil Kamm-Tail.",
      "price": 6900,
      "weightGrams": 940,
      "weightKg": 0.94,
      "stock": 4,
      "material": "Carbono Ultra-High Modulus Aero",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "aero_radical",
      "defaultColor": "#1e293b",
      "defaultDecal": "#fbbf24",
      "steererStandard": "bayonet_aero",
      "brakeMount": "flat_mount",
      "maxTireMm": 34,
      "sizeRef": "54 (M)",
      "dimensions": "Tam 54 (M) • Stack 542mm • Reach 384mm • HTA 73.0° • Chainstay 405mm • Pneu até 34mm",
      "geometry": {
        "stackMm": 542.0,
        "reachMm": 384.0,
        "headTubeAngle": 73.0,
        "seatTubeAngle": 73.0,
        "headTubeLengthMm": 132.0,
        "seatTubeLengthMm": 480.0,
        "chainstayMm": 405.0,
        "bbDropMm": 72.0,
        "wheelbaseMm": 974.0,
        "droppedSeatstayRatio": 0.68
      },
      "compatibility": "Estrada / Aero Sprint / Triatlo",
      "maintenanceNotes": "Geometria agressiva e caixa de direção integrada; revisão anual recomendada.",
      "scores": {
        "weight": 65,
        "price": 24,
        "comfort": 66,
        "maintenance": 66
      },
      "stats": {
        "speed": 16,
        "weight": 11,
        "comfort": 4,
        "terrain": 0
      },
      "etlSource": "cervelo_official_geo_2026",
      "sprite": {
        "url": "assets/sprites/frames/cervelo_s5.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/frames/cervelo_s5.png",
        "width": 1024,
        "height": 678,
        "anchors": {
          "rearAxle": {
            "x": 0.03,
            "y": 0.805
          },
          "bottomBracket": {
            "x": 0.482,
            "y": 0.932
          },
          "seatClamp": {
            "x": 0.315,
            "y": 0.125
          },
          "headTop": {
            "x": 0.922,
            "y": 0.025
          },
          "headBottom": {
            "x": 0.962,
            "y": 0.395
          }
        },
        "scaleRef": {
          "anchorA": "rearAxle",
          "anchorB": "bottomBracket",
          "realDistanceMm": 405
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    {
      "id": "pinarello_dogma_f",
      "sku": "VC-FRM-DOGM",
      "categoryId": "quadro",
      "brand": "PINARELLO",
      "name": "Dogma F TorayCa M40X",
      "desc": "Design italiano inconfundível com tubos assimétricos e linhas onduladas que equilibram rigidez e aerodinâmica.",
      "price": 7500,
      "weightGrams": 820,
      "weightKg": 0.82,
      "stock": 3,
      "material": "Fibra de Carbono TorayCa M40X",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "pinarello_wave",
      "defaultColor": "#06b6d4",
      "defaultDecal": "#f8fafc",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 30,
      "sizeRef": "54 (M)",
      "dimensions": "Tam 54 (M) • Stack 545mm • Reach 386mm • HTA 72.7° • Chainstay 408mm • Pneu até 30mm",
      "geometry": {
        "stackMm": 545.0,
        "reachMm": 386.0,
        "headTubeAngle": 72.7,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 140.0,
        "seatTubeLengthMm": 510.0,
        "chainstayMm": 408.0,
        "bbDropMm": 72.0,
        "wheelbaseMm": 982.0,
        "droppedSeatstayRatio": 0.78
      },
      "compatibility": "Estrada / Escalada & Aero",
      "maintenanceNotes": "Movimento central rosca italiana 70mm de excelente durabilidade contra rangidos.",
      "scores": {
        "weight": 71,
        "price": 22,
        "comfort": 67,
        "maintenance": 66
      },
      "stats": {
        "speed": 16,
        "weight": 12,
        "comfort": 4,
        "terrain": 0
      },
      "etlSource": "pinarello_official_geo_2026"
    },
    {
      "id": "trek_madone_gen8",
      "sku": "VC-FRM-MAD8",
      "categoryId": "quadro",
      "brand": "TREK",
      "name": "Madone SLR Gen 8 IsoFlow",
      "desc": "Quadro aero ultraleve com a exclusiva abertura vazada IsoFlow no tubo do selim para fluxo de ar e conforto vertical.",
      "price": 6600,
      "weightGrams": 796,
      "weightKg": 0.8,
      "stock": 5,
      "material": "Carbono OCLV Série 900",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "aero_isoflow",
      "defaultColor": "#f1f5f9",
      "defaultDecal": "#ef4444",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 32,
      "sizeRef": "M (54)",
      "dimensions": "Tam M (54) • Stack 546mm • Reach 389mm • HTA 73.0° • Chainstay 410mm • Pneu até 32mm",
      "geometry": {
        "stackMm": 546.0,
        "reachMm": 389.0,
        "headTubeAngle": 73.0,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 135.0,
        "seatTubeLengthMm": 490.0,
        "chainstayMm": 410.0,
        "bbDropMm": 72.0,
        "wheelbaseMm": 984.0,
        "droppedSeatstayRatio": 0.74
      },
      "compatibility": "Estrada / Speed Aero / Gran Fondo",
      "maintenanceNotes": "Movimento central T47 roscado fácil de manter e gancheira universal UDH.",
      "scores": {
        "weight": 72,
        "price": 27,
        "comfort": 66,
        "maintenance": 66
      },
      "stats": {
        "speed": 16,
        "weight": 12,
        "comfort": 4,
        "terrain": 0
      },
      "etlSource": "trek_official_geo_2026"
    },
    {
      "id": "cannondale_supersix",
      "sku": "VC-FRM-SSE4",
      "categoryId": "quadro",
      "brand": "CANNONDALE",
      "name": "SuperSix EVO Hi-MOD",
      "desc": "Linhas limpas e tubos truncados de baixíssimo arrasto, famoso pela precisão de pilotagem em descidas técnicas.",
      "price": 5400,
      "weightGrams": 810,
      "weightKg": 0.81,
      "stock": 7,
      "material": "Carbono Hi-MOD BallisTec",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "aero_clean",
      "defaultColor": "#10b981",
      "defaultDecal": "#f8fafc",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 34,
      "sizeRef": "54 (M)",
      "dimensions": "Tam 54 (M) • Stack 555mm • Reach 389mm • HTA 71.2° • Chainstay 410mm • Pneu até 34mm",
      "geometry": {
        "stackMm": 555.0,
        "reachMm": 389.0,
        "headTubeAngle": 71.2,
        "seatTubeAngle": 73.7,
        "headTubeLengthMm": 154.0,
        "seatTubeLengthMm": 498.0,
        "chainstayMm": 410.0,
        "bbDropMm": 73.0,
        "wheelbaseMm": 1004.0,
        "droppedSeatstayRatio": 0.76
      },
      "compatibility": "Estrada / Escalada / All-Road Rápido",
      "maintenanceNotes": "Movimento central BSA roscado 68mm — padrão mais fácil e confiável da oficina.",
      "scores": {
        "weight": 71,
        "price": 41,
        "comfort": 70,
        "maintenance": 66
      },
      "stats": {
        "speed": 16,
        "weight": 12,
        "comfort": 5,
        "terrain": 0
      },
      "etlSource": "cannondale_official_geo_2026"
    },
    {
      "id": "canyon_aeroad_cfr",
      "sku": "VC-FRM-AERO",
      "categoryId": "quadro",
      "brand": "CANYON",
      "name": "Aeroad CFR Aero",
      "desc": "Engenharia alemã de túnel de vento com tubo horizontal reto, frente baixa de corrida e máxima rigidez no central.",
      "price": 5950,
      "weightGrams": 915,
      "weightKg": 0.92,
      "stock": 6,
      "material": "Carbono CFR Toray M40X",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "aero_sl8",
      "defaultColor": "#3b82f6",
      "defaultDecal": "#f8fafc",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 32,
      "sizeRef": "M (54)",
      "dimensions": "Tam M (54) • Stack 539mm • Reach 393mm • HTA 73.0° • Chainstay 410mm • Pneu até 32mm",
      "geometry": {
        "stackMm": 539.0,
        "reachMm": 393.0,
        "headTubeAngle": 73.0,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 136.0,
        "seatTubeLengthMm": 498.0,
        "chainstayMm": 410.0,
        "bbDropMm": 73.0,
        "wheelbaseMm": 989.0,
        "droppedSeatstayRatio": 0.78
      },
      "compatibility": "Estrada / Pro Peloton / Aero",
      "maintenanceNotes": "Rolamentos de direção vedados contra suor e chuva com fácil acesso superior.",
      "scores": {
        "weight": 66,
        "price": 35,
        "comfort": 61,
        "maintenance": 66
      },
      "stats": {
        "speed": 16,
        "weight": 11,
        "comfort": 2,
        "terrain": 0
      },
      "etlSource": "canyon_official_geo_2026"
    },
    {
      "id": "bianchi_oltre_rc",
      "sku": "VC-FRM-OLTR",
      "categoryId": "quadro",
      "brand": "BIANCHI",
      "name": "Oltre RC Hyperbike",
      "desc": "Hiperbike italiana com defletores de ar integrados no head tube e recorte aerodinâmico no triângulo traseiro.",
      "price": 6800,
      "weightGrams": 915,
      "weightKg": 0.92,
      "stock": 4,
      "material": "Carbono HM + Countervail",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "aero_radical",
      "defaultColor": "#10b981",
      "defaultDecal": "#0f172a",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 32,
      "sizeRef": "55 (M)",
      "dimensions": "Tam 55 (M) • Stack 542mm • Reach 391mm • HTA 72.5° • Chainstay 410mm • Pneu até 32mm",
      "geometry": {
        "stackMm": 542.0,
        "reachMm": 391.0,
        "headTubeAngle": 72.5,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 140.0,
        "seatTubeLengthMm": 495.0,
        "chainstayMm": 410.0,
        "bbDropMm": 70.0,
        "wheelbaseMm": 988.0,
        "droppedSeatstayRatio": 0.7
      },
      "compatibility": "Estrada / Speed Aero",
      "maintenanceNotes": "Sistema Countervail reduz vibrações sem partes móveis para revisar.",
      "scores": {
        "weight": 66,
        "price": 25,
        "comfort": 63,
        "maintenance": 66
      },
      "stats": {
        "speed": 16,
        "weight": 11,
        "comfort": 3,
        "terrain": 0
      },
      "etlSource": "bianchi_official_geo_2026"
    },
    {
      "id": "caloi_strada_racing",
      "sku": "VC-FRM-CLST",
      "categoryId": "quadro",
      "brand": "CALOI",
      "name": "Strada Racing Alloy 6061",
      "desc": "Clássico brasileiro de entrada em estrada: quadro em alumínio 6061 leve, geometria equilibrada e ótimo custo-benefício.",
      "price": 1850,
      "weightGrams": 1480,
      "weightKg": 1.48,
      "stock": 18,
      "material": "Alumínio 6061 Tratado T6",
      "categoryStyle": "estrada",
      "geometryType": "estrada",
      "tubeProfile": "classic_alu",
      "defaultColor": "#f59e0b",
      "defaultDecal": "#0f172a",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 30,
      "sizeRef": "M (54)",
      "dimensions": "Tam M (54) • Stack 554mm • Reach 380mm • HTA 72.5° • Chainstay 415mm • Pneu até 30mm",
      "geometry": {
        "stackMm": 554.0,
        "reachMm": 380.0,
        "headTubeAngle": 72.5,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 148.0,
        "seatTubeLengthMm": 505.0,
        "chainstayMm": 415.0,
        "bbDropMm": 70.0,
        "wheelbaseMm": 988.0,
        "droppedSeatstayRatio": 0.88
      },
      "compatibility": "Estrada / Treino Diário / Custo-Benefício",
      "maintenanceNotes": "Peças de reposição baratas e disponíveis em qualquer bicicletaria do Brasil.",
      "scores": {
        "weight": 41,
        "price": 83,
        "comfort": 73,
        "maintenance": 94
      },
      "stats": {
        "speed": 16,
        "weight": 7,
        "comfort": 6,
        "terrain": 0
      },
      "etlSource": "caloi_br_geo_2026"
    },
    {
      "id": "canyon_grail_cf",
      "sku": "VC-FRM-GRAI",
      "categoryId": "quadro",
      "brand": "CANYON",
      "name": "Grail CF SLX Gravel Race",
      "desc": "Gravel de corrida com entre-eixos alongado para estabilidade em alta velocidade na terra e tubos aero-otimizados.",
      "price": 4900,
      "weightGrams": 975,
      "weightKg": 0.97,
      "stock": 7,
      "material": "Carbono CF SLX Aero Gravel",
      "categoryStyle": "gravel",
      "geometryType": "gravel",
      "tubeProfile": "gravel_race",
      "defaultColor": "#d6bfa3",
      "defaultDecal": "#0f172a",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 45,
      "sizeRef": "M",
      "dimensions": "Tam M • Stack 575mm • Reach 411mm • HTA 71.5° • Chainstay 425mm • Pneu até 45mm",
      "geometry": {
        "stackMm": 575.0,
        "reachMm": 411.0,
        "headTubeAngle": 71.5,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 148.0,
        "seatTubeLengthMm": 495.0,
        "chainstayMm": 425.0,
        "bbDropMm": 75.0,
        "wheelbaseMm": 1039.0,
        "droppedSeatstayRatio": 0.8
      },
      "compatibility": "Gravel Race / All-Road / Terra Rápida",
      "maintenanceNotes": "Compartimento interno no tubo inferior e rolamentos selados contra poeira.",
      "scores": {
        "weight": 64,
        "price": 47,
        "comfort": 91,
        "maintenance": 78
      },
      "stats": {
        "speed": 9,
        "weight": 11,
        "comfort": 12,
        "terrain": 16
      },
      "etlSource": "canyon_official_geo_2026",
      "sprite": {
        "url": "assets/sprites/frames/canyon_grail_cf.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/frames/canyon_grail_cf.png",
        "width": 935,
        "height": 631,
        "anchors": {
          "rearAxle": {
            "x": 0.03,
            "y": 0.805
          },
          "bottomBracket": {
            "x": 0.478,
            "y": 0.942
          },
          "seatClamp": {
            "x": 0.345,
            "y": 0.16
          },
          "headTop": {
            "x": 0.938,
            "y": 0.025
          },
          "headBottom": {
            "x": 0.968,
            "y": 0.245
          }
        },
        "scaleRef": {
          "anchorA": "rearAxle",
          "anchorB": "bottomBracket",
          "realDistanceMm": 425
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    {
      "id": "specialized_diverge",
      "sku": "VC-FRM-DIVG",
      "categoryId": "quadro",
      "brand": "SPECIALIZED",
      "name": "Diverge Carbon All-Road",
      "desc": "Referência em aventura gravel: frente mais relaxada, movimento central baixo (80mm drop) e múltiplos pontos para bolsas.",
      "price": 4400,
      "weightGrams": 1040,
      "weightKg": 1.04,
      "stock": 9,
      "material": "Carbono FACT 9r c/ SWAT Storage",
      "categoryStyle": "gravel",
      "geometryType": "gravel",
      "tubeProfile": "gravel_adventure",
      "defaultColor": "#84cc16",
      "defaultDecal": "#0f172a",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 47,
      "sizeRef": "54 (M)",
      "dimensions": "Tam 54 (M) • Stack 592mm • Reach 383mm • HTA 71.25° • Chainstay 425mm • Pneu até 47mm",
      "geometry": {
        "stackMm": 592.0,
        "reachMm": 383.0,
        "headTubeAngle": 71.25,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 145.0,
        "seatTubeLengthMm": 470.0,
        "chainstayMm": 425.0,
        "bbDropMm": 80.0,
        "wheelbaseMm": 1029.0,
        "droppedSeatstayRatio": 0.82
      },
      "compatibility": "Gravel / Expedição / Bikepacking",
      "maintenanceNotes": "Central BSA roscado e porta SWAT de acesso fácil aos cabos internos.",
      "scores": {
        "weight": 61,
        "price": 53,
        "comfort": 96,
        "maintenance": 78
      },
      "stats": {
        "speed": 9,
        "weight": 10,
        "comfort": 14,
        "terrain": 16
      },
      "etlSource": "specialized_official_geo_2026"
    },
    {
      "id": "trek_checkpoint_slr",
      "sku": "VC-FRM-CHKP",
      "categoryId": "quadro",
      "brand": "TREK",
      "name": "Checkpoint SLR Gravel",
      "desc": "Geometria progressiva de gravel com 6 pontos de fixação de bagagem, protetor de carbono no downtube e IsoSpeed.",
      "price": 4650,
      "weightGrams": 1080,
      "weightKg": 1.08,
      "stock": 6,
      "material": "Carbono OCLV Série 700",
      "categoryStyle": "gravel",
      "geometryType": "gravel",
      "tubeProfile": "gravel_adventure",
      "defaultColor": "#f97316",
      "defaultDecal": "#f8fafc",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 45,
      "sizeRef": "54 (M)",
      "dimensions": "Tam 54 (M) • Stack 567mm • Reach 405mm • HTA 72.0° • Chainstay 425mm • Pneu até 45mm",
      "geometry": {
        "stackMm": 567.0,
        "reachMm": 405.0,
        "headTubeAngle": 72.0,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 135.0,
        "seatTubeLengthMm": 485.0,
        "chainstayMm": 425.0,
        "bbDropMm": 78.0,
        "wheelbaseMm": 1024.0,
        "droppedSeatstayRatio": 0.84
      },
      "compatibility": "Gravel / Longa Distância / Terra",
      "maintenanceNotes": "Central T47 e proteção contra pedras integrada no tubo inferior.",
      "scores": {
        "weight": 59,
        "price": 50,
        "comfort": 90,
        "maintenance": 78
      },
      "stats": {
        "speed": 9,
        "weight": 10,
        "comfort": 12,
        "terrain": 16
      },
      "etlSource": "trek_official_geo_2026"
    },
    {
      "id": "sense_versa_evo",
      "sku": "VC-FRM-VERS",
      "categoryId": "quadro",
      "brand": "SENSE BIKE",
      "name": "Versa Evo Gravel (Brasil)",
      "desc": "A gravel brasileira mais querida: alumínio 6061 hidroformado de dupla espessura pronto para estradões e ciclovias.",
      "price": 2150,
      "weightGrams": 1620,
      "weightKg": 1.62,
      "stock": 15,
      "material": "Alumínio 6061 T4/T6 Double Butted",
      "categoryStyle": "gravel",
      "geometryType": "gravel",
      "tubeProfile": "gravel_alu",
      "defaultColor": "#8b5cf6",
      "defaultDecal": "#fbbf24",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 45,
      "sizeRef": "M (53)",
      "dimensions": "Tam M (53) • Stack 572mm • Reach 382mm • HTA 71.0° • Chainstay 430mm • Pneu até 45mm",
      "geometry": {
        "stackMm": 572.0,
        "reachMm": 382.0,
        "headTubeAngle": 71.0,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 145.0,
        "seatTubeLengthMm": 490.0,
        "chainstayMm": 430.0,
        "bbDropMm": 72.0,
        "wheelbaseMm": 1030.0,
        "droppedSeatstayRatio": 0.88
      },
      "compatibility": "Gravel / Urbano / Cicloturismo",
      "maintenanceNotes": "Altíssima durabilidade, gancheira nacional fácil de achar e zero frescura.",
      "scores": {
        "weight": 35,
        "price": 80,
        "comfort": 96,
        "maintenance": 94
      },
      "stats": {
        "speed": 9,
        "weight": 6,
        "comfort": 14,
        "terrain": 16
      },
      "etlSource": "sense_br_geo_2026"
    },
    {
      "id": "cannondale_badboy_urban",
      "sku": "VC-FRM-BADB",
      "categoryId": "quadro",
      "brand": "CANNONDALE",
      "name": "Bad Boy / Quick Urban C1",
      "desc": "Quadro urbano estiloso em alumínio SmartForm com postura ereta, para-choque integrado no top tube e furação p/ bagageiro.",
      "price": 2200,
      "weightGrams": 1540,
      "weightKg": 1.54,
      "stock": 14,
      "material": "Alumínio SmartForm C1 6069",
      "categoryStyle": "trabalho",
      "geometryType": "trabalho",
      "tubeProfile": "urban_commuter",
      "defaultColor": "#1e293b",
      "defaultDecal": "#38bdf8",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 42,
      "sizeRef": "M",
      "dimensions": "Tam M • Stack 592mm • Reach 395mm • HTA 71.0° • Chainstay 435mm • Pneu até 42mm",
      "geometry": {
        "stackMm": 592.0,
        "reachMm": 395.0,
        "headTubeAngle": 71.0,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 165.0,
        "seatTubeLengthMm": 480.0,
        "chainstayMm": 435.0,
        "bbDropMm": 65.0,
        "wheelbaseMm": 1052.0,
        "droppedSeatstayRatio": 0.9
      },
      "compatibility": "Urbano / Trabalho / Mobilidade Diária",
      "maintenanceNotes": "Protetor de encosto no tubo superior contra arranhões em bicicletários.",
      "scores": {
        "weight": 38,
        "price": 79,
        "comfort": 96,
        "maintenance": 94
      },
      "stats": {
        "speed": 5,
        "weight": 6,
        "comfort": 14,
        "terrain": 8
      },
      "etlSource": "cannondale_official_geo_2026"
    },
    {
      "id": "oggi_velloce_urban",
      "sku": "VC-FRM-OGGI",
      "categoryId": "quadro",
      "brand": "OGGI BIKES",
      "name": "Velloce Urban Disc (Brasil)",
      "desc": "Projeto nacional versátil para ir trabalhar com rapidez e conforto, combinando geometria endurance e resistência urbana.",
      "price": 1690,
      "weightGrams": 1590,
      "weightKg": 1.59,
      "stock": 20,
      "material": "Alumínio 6061 T6 Hidroformado",
      "categoryStyle": "trabalho",
      "geometryType": "trabalho",
      "tubeProfile": "urban_commuter",
      "defaultColor": "#06b6d4",
      "defaultDecal": "#f8fafc",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 40,
      "sizeRef": "M (54)",
      "dimensions": "Tam M (54) • Stack 580mm • Reach 378mm • HTA 71.5° • Chainstay 428mm • Pneu até 40mm",
      "geometry": {
        "stackMm": 580.0,
        "reachMm": 378.0,
        "headTubeAngle": 71.5,
        "seatTubeAngle": 73.5,
        "headTubeLengthMm": 158.0,
        "seatTubeLengthMm": 495.0,
        "chainstayMm": 428.0,
        "bbDropMm": 70.0,
        "wheelbaseMm": 1028.0,
        "droppedSeatstayRatio": 0.9
      },
      "compatibility": "Urbano / Trabalho / Ciclovias",
      "maintenanceNotes": "Manutenção super barata com padrão roscado BSA e furação para bagageiro.",
      "scores": {
        "weight": 36,
        "price": 85,
        "comfort": 96,
        "maintenance": 94
      },
      "stats": {
        "speed": 5,
        "weight": 6,
        "comfort": 14,
        "terrain": 8
      },
      "etlSource": "oggi_br_geo_2026"
    },
    {
      "id": "specialized_chisel_mtb",
      "sku": "VC-FRM-CHIS",
      "categoryId": "quadro",
      "brand": "SPECIALIZED",
      "name": "Chisel Hardtail XC (MTB)",
      "desc": "Um dos quadros MTB Hardtail de alumínio mais leves do mundo com soldas D'Aluisio Smartweld, sloping acentuado e ângulo 68°.",
      "price": 3650,
      "weightGrams": 1350,
      "weightKg": 1.35,
      "stock": 8,
      "material": "Alumínio M5 D'Aluisio Smartweld",
      "categoryStyle": "mtb",
      "geometryType": "gravel",
      "tubeProfile": "mtb_hardtail",
      "defaultColor": "#ef4444",
      "defaultDecal": "#fbbf24",
      "steererStandard": "tapered_1_5",
      "brakeMount": "post_mount",
      "maxTireMm": 60,
      "sizeRef": "M (17\")",
      "dimensions": "Tam M (17\") • Stack 605mm • Reach 430mm • HTA 68.0° • Chainstay 432mm • Pneu até 60mm",
      "geometry": {
        "stackMm": 605.0,
        "reachMm": 430.0,
        "headTubeAngle": 68.0,
        "seatTubeAngle": 74.0,
        "headTubeLengthMm": 100.0,
        "seatTubeLengthMm": 430.0,
        "chainstayMm": 432.0,
        "bbDropMm": 60.0,
        "wheelbaseMm": 1138.0,
        "droppedSeatstayRatio": 0.92
      },
      "compatibility": "MTB / Trilhas XC / Terra Pesada",
      "maintenanceNotes": "Projetado para suspensões de 100mm; central BSA roscado super resistente à lama.",
      "scores": {
        "weight": 47,
        "price": 62,
        "comfort": 96,
        "maintenance": 94
      },
      "stats": {
        "speed": 5,
        "weight": 8,
        "comfort": 14,
        "terrain": 20
      },
      "etlSource": "specialized_official_geo_2026",
      "sprite": {
        "url": "assets/sprites/frames/specialized_chisel_mtb.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/frames/specialized_chisel_mtb.png",
        "width": 1024,
        "height": 605,
        "anchors": {
          "rearAxle": {
            "x": 0.055,
            "y": 0.765
          },
          "bottomBracket": {
            "x": 0.464,
            "y": 0.945
          },
          "seatClamp": {
            "x": 0.372,
            "y": 0.205
          },
          "headTop": {
            "x": 0.948,
            "y": 0.02
          },
          "headBottom": {
            "x": 0.972,
            "y": 0.215
          }
        },
        "scaleRef": {
          "anchorA": "rearAxle",
          "anchorB": "bottomBracket",
          "realDistanceMm": 432
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    }
  ],
  "forks": [
    {
      "id": "enve_aero_road",
      "sku": "VC-FRK-ENVE",
      "categoryId": "garfo",
      "brand": "ENVE",
      "name": "Aero Road Disc Carbon",
      "desc": "Lâminas perfiladas em túnel de vento feitas em carbono monocoque para máxima precisão em alta velocidade.",
      "price": 1650,
      "weightGrams": 375,
      "weightKg": 0.38,
      "stock": 10,
      "material": "Carbono Monocoque HM",
      "categoryStyle": "aero",
      "forkStyle": "aero_blade",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 32,
      "dimensions": "Axle-to-Crown 370mm • Rake/Offset 43mm • Rígido • Pneu até 32mm",
      "geometry": {
        "axleToCrownMm": 370.0,
        "rakeMm": 43.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Estrada / Speed Aero",
      "maintenanceNotes": "Rígido sem partes móveis; inspecionar caixa de direção semestralmente.",
      "scores": {
        "weight": 89,
        "price": 70,
        "comfort": 62,
        "maintenance": 92
      },
      "stats": {
        "speed": 12,
        "weight": 14,
        "comfort": 4,
        "terrain": 2
      },
      "etlSource": "enve_official_geo_2026",
      "sprite": {
        "url": "assets/sprites/forks/enve_aero_road.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/forks/enve_aero_road.png",
        "width": 234,
        "height": 695,
        "anchors": {
          "crownMount": {
            "x": 0.21,
            "y": 0.075
          },
          "frontAxle": {
            "x": 0.88,
            "y": 0.958
          }
        },
        "scaleRef": {
          "anchorA": "crownMount",
          "anchorB": "frontAxle",
          "realDistanceMm": 370
        },
        "naturalAngleDeg": 75.6,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    {
      "id": "pinarello_onda_fork",
      "sku": "VC-FRK-ONDA",
      "categoryId": "garfo",
      "brand": "PINARELLO",
      "name": "ONDA Wave Carbon Fork",
      "desc": "O icônico garfo italiano com curvatura ondulada em S que combina estabilidade direcional com absorção de micro-vibrações.",
      "price": 1890,
      "weightGrams": 385,
      "weightKg": 0.39,
      "stock": 6,
      "material": "Carbono TorayCa T1100 1K",
      "categoryStyle": "aero",
      "forkStyle": "onda_wave",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 32,
      "dimensions": "Axle-to-Crown 370mm • Rake/Offset 43mm • Rígido • Pneu até 32mm",
      "geometry": {
        "axleToCrownMm": 370.0,
        "rakeMm": 43.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Estrada / Pinarello / Speed",
      "maintenanceNotes": "Aletas ForkFlap reduzem turbulência na pinça do freio a disco.",
      "scores": {
        "weight": 89,
        "price": 65,
        "comfort": 62,
        "maintenance": 92
      },
      "stats": {
        "speed": 12,
        "weight": 14,
        "comfort": 4,
        "terrain": 2
      },
      "etlSource": "pinarello_official_geo_2026"
    },
    {
      "id": "cervelo_bayonet_aero",
      "sku": "VC-FRK-BAYO",
      "categoryId": "garfo",
      "brand": "CERVÉLO",
      "name": "Bayonet V-Aero Integrated",
      "desc": "Garfo de lâmina profunda estilo baioneta que integra diretamente à frente do head tube para corte aerodinâmico extremo.",
      "price": 1950,
      "weightGrams": 410,
      "weightKg": 0.41,
      "stock": 5,
      "material": "Carbono Ultra-High Modulus",
      "categoryStyle": "aero",
      "forkStyle": "aero_bayonet",
      "steererStandard": "bayonet_aero",
      "brakeMount": "flat_mount",
      "maxTireMm": 34,
      "dimensions": "Axle-to-Crown 368mm • Rake/Offset 45mm • Rígido • Pneu até 34mm",
      "geometry": {
        "axleToCrownMm": 368.0,
        "rakeMm": 45.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Aero Sprint / Speed",
      "maintenanceNotes": "Cabeamento 100% interno pela frente da espiga.",
      "scores": {
        "weight": 88,
        "price": 63,
        "comfort": 62,
        "maintenance": 92
      },
      "stats": {
        "speed": 12,
        "weight": 14,
        "comfort": 4,
        "terrain": 2
      },
      "etlSource": "cervelo_official_geo_2026"
    },
    {
      "id": "cannondale_delta_carbon",
      "sku": "VC-FRK-DELT",
      "categoryId": "garfo",
      "brand": "CANNONDALE",
      "name": "Delta Steerer Carbon Aero",
      "desc": "Coroa integrada e espiga triangular Delta que libera espaço interno para cabos sem engrossar a frente da bike.",
      "price": 1480,
      "weightGrams": 395,
      "weightKg": 0.4,
      "stock": 9,
      "material": "Carbono Hi-MOD",
      "categoryStyle": "aero",
      "forkStyle": "aero_blade",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 34,
      "dimensions": "Axle-to-Crown 372mm • Rake/Offset 45mm • Rígido • Pneu até 34mm",
      "geometry": {
        "axleToCrownMm": 372.0,
        "rakeMm": 45.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Estrada / All-Road",
      "maintenanceNotes": "Excelente rigidez lateral para sprints fora do selim.",
      "scores": {
        "weight": 88,
        "price": 73,
        "comfort": 62,
        "maintenance": 92
      },
      "stats": {
        "speed": 12,
        "weight": 14,
        "comfort": 4,
        "terrain": 2
      },
      "etlSource": "cannondale_official_geo_2026"
    },
    {
      "id": "enve_adventure_gravel",
      "sku": "VC-FRK-ADV3",
      "categoryId": "garfo",
      "brand": "ENVE",
      "name": "Adventure Gravel 3-Bolt Carbon",
      "desc": "Garfo gravel de expedição com 3 parafusos laterais de carga (anything cage), clearance até 50mm e flip-chip de rake.",
      "price": 1590,
      "weightGrams": 485,
      "weightKg": 0.48,
      "stock": 11,
      "material": "Carbono Reforçado Adventure",
      "categoryStyle": "gravel",
      "forkStyle": "gravel_3bolt",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 50,
      "dimensions": "Axle-to-Crown 398mm • Rake/Offset 49mm • Rígido • Pneu até 50mm",
      "geometry": {
        "axleToCrownMm": 398.0,
        "rakeMm": 49.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Gravel / Expedição / Bikepacking",
      "maintenanceNotes": "Passagem interna pronta para dínamo de cubo dianteiro.",
      "scores": {
        "weight": 84,
        "price": 71,
        "comfort": 86,
        "maintenance": 92
      },
      "stats": {
        "speed": 6,
        "weight": 8,
        "comfort": 12,
        "terrain": 14
      },
      "etlSource": "enve_official_geo_2026"
    },
    {
      "id": "ritchey_wcs_gravel",
      "sku": "VC-FRK-RITC",
      "categoryId": "garfo",
      "brand": "RITCHEY",
      "name": "WCS Carbon Adventure Gravel",
      "desc": "Leveza e conformidade vertical clássica da Ritchey para longos estradões de terra sem cansar os braços.",
      "price": 1240,
      "weightGrams": 445,
      "weightKg": 0.45,
      "stock": 13,
      "material": "Fibra de Carbono Monocoque",
      "categoryStyle": "gravel",
      "forkStyle": "gravel_clean",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 48,
      "dimensions": "Axle-to-Crown 395mm • Rake/Offset 48mm • Rígido • Pneu até 48mm",
      "geometry": {
        "axleToCrownMm": 395.0,
        "rakeMm": 48.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Gravel / All-Road",
      "maintenanceNotes": "Instalação simples e alta resistência a vibrações contínuas.",
      "scores": {
        "weight": 86,
        "price": 78,
        "comfort": 86,
        "maintenance": 92
      },
      "stats": {
        "speed": 6,
        "weight": 8,
        "comfort": 12,
        "terrain": 14
      },
      "etlSource": "ritchey_official_geo_2026"
    },
    {
      "id": "columbus_futura_cross",
      "sku": "VC-FRK-COLU",
      "categoryId": "garfo",
      "brand": "COLUMBUS",
      "name": "Futura Cross+ Curvado",
      "desc": "Clássico fabricante italiano de tubos: lâminas levemente curvadas com sistema de offset ajustável (47mm / 52mm).",
      "price": 1320,
      "weightGrams": 475,
      "weightKg": 0.47,
      "stock": 8,
      "material": "Carbono Toray T700S & HFM",
      "categoryStyle": "gravel",
      "forkStyle": "curved_classic",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 47,
      "dimensions": "Axle-to-Crown 395mm • Rake/Offset 47mm • Rígido • Pneu até 47mm",
      "geometry": {
        "axleToCrownMm": 395.0,
        "rakeMm": 47.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Gravel / Estrada Clássica / Urbano",
      "maintenanceNotes": "Sistema multi-rake permite ajustar agilidade vs estabilidade.",
      "scores": {
        "weight": 84,
        "price": 76,
        "comfort": 86,
        "maintenance": 92
      },
      "stats": {
        "speed": 6,
        "weight": 8,
        "comfort": 12,
        "terrain": 14
      },
      "etlSource": "columbus_official_geo_2026"
    },
    {
      "id": "cannondale_city_alloy",
      "sku": "VC-FRK-CITY",
      "categoryId": "garfo",
      "brand": "CANNONDALE",
      "name": "City Alloy Straight Blade",
      "desc": "Garfo reto em alumínio 6061 indestrutível para o trânsito urbano, com furação pronta para para-lamas e bagageiro frontal.",
      "price": 580,
      "weightGrams": 710,
      "weightKg": 0.71,
      "stock": 20,
      "material": "Alumínio 6061 Hidroformado",
      "categoryStyle": "urbano",
      "forkStyle": "urban_straight",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 42,
      "dimensions": "Axle-to-Crown 400mm • Rake/Offset 45mm • Rígido • Pneu até 42mm",
      "geometry": {
        "axleToCrownMm": 400.0,
        "rakeMm": 45.0,
        "travelMm": 0.0
      },
      "compatibility": "Quadros Urbanos / Trabalho / Custo-Benefício",
      "maintenanceNotes": "Zero manutenção periódica; suporta impactos urbanos severos.",
      "scores": {
        "weight": 72,
        "price": 92,
        "comfort": 78,
        "maintenance": 98
      },
      "stats": {
        "speed": 6,
        "weight": 8,
        "comfort": 4,
        "terrain": 2
      },
      "etlSource": "cannondale_official_geo_2026"
    },
    {
      "id": "rockshox_rudy_xplr",
      "sku": "VC-FRK-RUDY",
      "categoryId": "garfo",
      "brand": "ROCKSHOX",
      "name": "Rudy Ultimate XPLR Air 40mm",
      "desc": "Suspensão pneumática projetada para Gravel com 40mm de curso, bengalas de 30mm pretas, arco rígido e trava Charger Race Day.",
      "price": 2650,
      "weightGrams": 1240,
      "weightKg": 1.24,
      "stock": 6,
      "material": "Coroa Alumínio CNC + Bengalas 30mm Fast Black",
      "categoryStyle": "suspensao",
      "forkStyle": "suspension_gravel",
      "steererStandard": "tapered_1_5",
      "brakeMount": "flat_mount",
      "maxTireMm": 50,
      "dimensions": "Axle-to-Crown 435mm • Rake/Offset 45mm • Curso 40mm • Pneu até 50mm",
      "geometry": {
        "axleToCrownMm": 435.0,
        "rakeMm": 45.0,
        "travelMm": 40.0
      },
      "compatibility": "Quadros Gravel / Urbano Conforto",
      "maintenanceNotes": "Revisão básica de retentores a cada 50-100h; calibragem de ar conforme peso do ciclista.",
      "scores": {
        "weight": 46,
        "price": 49,
        "comfort": 98,
        "maintenance": 64
      },
      "stats": {
        "speed": -2,
        "weight": -4,
        "comfort": 20,
        "terrain": 20
      },
      "etlSource": "sram_rockshox_geo_2026",
      "sprite": {
        "url": "assets/sprites/forks/rockshox_rudy_xplr.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/forks/rockshox_rudy_xplr.png",
        "width": 335,
        "height": 887,
        "anchors": {
          "crownMount": {
            "x": 0.15,
            "y": 0.042
          },
          "frontAxle": {
            "x": 0.9,
            "y": 0.965
          }
        },
        "scaleRef": {
          "anchorA": "crownMount",
          "anchorB": "frontAxle",
          "realDistanceMm": 435
        },
        "naturalAngleDeg": 73.0,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    {
      "id": "fox_32_kashima",
      "sku": "VC-FRK-FOX32",
      "categoryId": "garfo",
      "brand": "FOX RACING SHOX",
      "name": "32 Step-Cast Factory Kashima 100mm",
      "desc": "Suspensão de competição MTB/XC com o icônico revestimento dourado Kashima Coat, canelas Step-Cast ultraleves e trava FIT4.",
      "price": 3950,
      "weightGrams": 1387,
      "weightKg": 1.39,
      "stock": 4,
      "material": "Magnésio Step-Cast + Bengalas Alumínio Kashima Coat",
      "categoryStyle": "suspensao",
      "forkStyle": "suspension_kashima",
      "steererStandard": "tapered_1_5",
      "brakeMount": "post_mount",
      "maxTireMm": 60,
      "dimensions": "Axle-to-Crown 495mm • Rake/Offset 44mm • Curso 100mm • Pneu até 60mm",
      "geometry": {
        "axleToCrownMm": 495.0,
        "rakeMm": 44.0,
        "travelMm": 100.0
      },
      "compatibility": "Quadros MTB Hardtail / Terra Pesada",
      "maintenanceNotes": "Revestimento Kashima reduz atrito; revisão anual de óleo e selos SKF.",
      "scores": {
        "weight": 42,
        "price": 24,
        "comfort": 98,
        "maintenance": 64
      },
      "stats": {
        "speed": -2,
        "weight": -4,
        "comfort": 20,
        "terrain": 20
      },
      "etlSource": "fox_official_geo_2026",
      "sprite": {
        "url": "assets/sprites/forks/fox_32_kashima.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/forks/fox_32_kashima.png",
        "width": 628,
        "height": 1003,
        "anchors": {
          "crownMount": {
            "x": 0.11,
            "y": 0.042
          },
          "frontAxle": {
            "x": 0.945,
            "y": 0.955
          }
        },
        "scaleRef": {
          "anchorA": "crownMount",
          "anchorB": "frontAxle",
          "realDistanceMm": 495
        },
        "naturalAngleDeg": 60.3,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    }
  ],
  "componentSprites": {
    "handlebars": {
      "drop_aero": {
        "url": "assets/sprites/handlebars/drop_aero.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/handlebars/drop_aero.png",
        "width": 910,
        "height": 539,
        "anchors": {
          "stemClamp": {
            "x": 0.078,
            "y": 0.365
          }
        },
        "scaleRef": {
          "widthMm": 260
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "drop_flare": {
        "url": "assets/sprites/handlebars/drop_flare.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/handlebars/drop_flare.png",
        "width": 906,
        "height": 607,
        "anchors": {
          "stemClamp": {
            "x": 0.082,
            "y": 0.425
          }
        },
        "scaleRef": {
          "widthMm": 268
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "flat_urban": {
        "url": "assets/sprites/handlebars/flat_urban.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/handlebars/flat_urban.png",
        "width": 509,
        "height": 167,
        "anchors": {
          "stemClamp": {
            "x": 0.115,
            "y": 0.605
          }
        },
        "scaleRef": {
          "widthMm": 210
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    "wheels": {
      "carbon_aero55": {
        "url": "assets/sprites/wheels/carbon_aero55.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/wheels/carbon_aero55.png",
        "width": 841,
        "height": 841,
        "anchors": {
          "centerHub": {
            "x": 0.5,
            "y": 0.5
          }
        },
        "scaleRef": {
          "outerDiameterMm": 690
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "trispoke_carbon": {
        "url": "assets/sprites/wheels/trispoke_carbon.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/wheels/trispoke_carbon.png",
        "width": 1008,
        "height": 1005,
        "anchors": {
          "centerHub": {
            "x": 0.5,
            "y": 0.5
          }
        },
        "scaleRef": {
          "outerDiameterMm": 690
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "gravel_heavy": {
        "url": "assets/sprites/wheels/gravel_heavy.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/wheels/gravel_heavy.png",
        "width": 852,
        "height": 852,
        "anchors": {
          "centerHub": {
            "x": 0.5,
            "y": 0.5
          }
        },
        "scaleRef": {
          "outerDiameterMm": 706
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    "saddles": {
      "saddle_carbon": {
        "url": "assets/sprites/saddles/saddle_carbon.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/saddles/saddle_carbon.png",
        "width": 530,
        "height": 477,
        "anchors": {
          "postInsert": {
            "x": 0.625,
            "y": 0.835
          }
        },
        "scaleRef": {
          "widthMm": 268
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "saddle_gel": {
        "url": "assets/sprites/saddles/saddle_gel.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/saddles/saddle_gel.png",
        "width": 542,
        "height": 490,
        "anchors": {
          "postInsert": {
            "x": 0.625,
            "y": 0.835
          }
        },
        "scaleRef": {
          "widthMm": 274
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "saddle_brooks": {
        "url": "assets/sprites/saddles/saddle_brooks.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/saddles/saddle_brooks.png",
        "width": 538,
        "height": 488,
        "anchors": {
          "postInsert": {
            "x": 0.625,
            "y": 0.835
          }
        },
        "scaleRef": {
          "widthMm": 278
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    "drivetrains": {
      "shimano_road": {
        "url": "assets/sprites/drivetrains/shimano_road.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/drivetrains/shimano_road.png",
        "width": 903,
        "height": 800,
        "anchors": {
          "bbCenter": {
            "x": 0.445,
            "y": 0.5
          },
          "pedalSpindle": {
            "x": 0.928,
            "y": 0.885
          }
        },
        "scaleRef": {
          "anchorA": "bbCenter",
          "anchorB": "pedalSpindle",
          "realDistanceMm": 172.5
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "sram_gravel": {
        "url": "assets/sprites/drivetrains/sram_gravel.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/drivetrains/sram_gravel.png",
        "width": 894,
        "height": 605,
        "anchors": {
          "bbCenter": {
            "x": 0.325,
            "y": 0.505
          },
          "pedalSpindle": {
            "x": 0.935,
            "y": 0.892
          }
        },
        "scaleRef": {
          "anchorA": "bbCenter",
          "anchorB": "pedalSpindle",
          "realDistanceMm": 172.5
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    "brakes": {
      "disc_hydro_pro": {
        "url": "assets/sprites/brakes/disc_hydro_pro.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/brakes/disc_hydro_pro.png",
        "width": 598,
        "height": 587,
        "anchors": {
          "axleCenter": {
            "x": 0.5,
            "y": 0.5
          }
        },
        "scaleRef": {
          "outerDiameterMm": 160
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    },
    "pedals": {
      "pedal_road_clipless": {
        "url": "assets/sprites/pedals/pedal_road_clipless.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/pedals/pedal_road_clipless.png",
        "width": 382,
        "height": 84,
        "anchors": {
          "spindleMount": {
            "x": 0.5,
            "y": 0.5
          }
        },
        "scaleRef": {
          "widthMm": 96
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "pedal_gravel_spd": {
        "url": "assets/sprites/pedals/pedal_gravel_spd.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/pedals/pedal_gravel_spd.png",
        "width": 309,
        "height": 137,
        "anchors": {
          "spindleMount": {
            "x": 0.5,
            "y": 0.5
          }
        },
        "scaleRef": {
          "widthMm": 86
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      },
      "pedal_flat_cnc": {
        "url": "assets/sprites/pedals/pedal_flat_cnc.png",
        "s3GoldUri": "s3://velocustom-saas-assets/datalake/gold/sprites/pedals/pedal_flat_cnc.png",
        "width": 373,
        "height": 117,
        "anchors": {
          "spindleMount": {
            "x": 0.5,
            "y": 0.5
          }
        },
        "scaleRef": {
          "widthMm": 106
        },
        "naturalAngleDeg": 72.5,
        "processedAt": "2026-12-19T02:38:09.459204+00:00"
      }
    }
  }
};
