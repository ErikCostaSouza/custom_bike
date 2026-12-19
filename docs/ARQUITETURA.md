# 📐 Diagramas de Arquitetura — VELOCUSTOM SaaS

Este documento apresenta os diagramas visuais de como o projeto **VELOCUSTOM** está estruturado atualmente, cobrindo **Containers Docker**, **Infraestrutura Serverless AWS no LocalStack (via Terraform)**, **Fluxo de Eventos com SQS/Lambda** e **Modelagem Multi-Tenant no DynamoDB**.

---

## 1. Arquitetura Geral (Docker + LocalStack + Terraform + Serverless AWS)

```mermaid
flowchart TB
    subgraph Host["💻 Máquina Local (Windows / Navegador)"]
        Browser["🌐 Navegador do Usuário\n(index.html + styles.css + app.js)"]
    end

    subgraph Docker["🐳 Rede Docker Compose (docker-compose.yml)"]
        WebGateway["🐍 Container: velocustom-web (:8080)\n(backend/dev_gateway.py)"]
        Terraform["🏗️ Container: velocustom-terraform\n(infra/terraform/*.tf)"]

        subgraph LocalStack["☁️ Container: velocustom-localstack (:4566)"]
            APIGW["🚪 Amazon API Gateway\n(velocustom-rest-api)"]
            LambdaAPI["⚡ AWS Lambda: velocustom-api-handler\n(Python 3.11 + Boto3)"]
            LambdaWorker["⚙️ AWS Lambda: velocustom-order-worker\n(Consumidor SQS)"]
            SQS["📨 Amazon SQS\n(velocustom-orders-queue + DLQ)"]
            S3["🪣 Amazon S3 Bucket\n(velocustom-saas-assets)"]

            subgraph DynamoDB["🗄️ Amazon DynamoDB (Multi-Tenant / PAY_PER_REQUEST)"]
                T_Tenants[("velocustom-tenants\nPK: tenantId")]
                T_Catalog[("velocustom-catalog\nPK: tenantId | SK: sku")]
                T_Garage[("velocustom-garage\nPK: tenantId | SK: bikeId")]
                T_Orders[("velocustom-orders\nPK: tenantId | SK: orderId")]
            end
        end
    end

    Terraform -->|"1. terraform apply (Cria Recursos)"| LocalStack
    Terraform -->|"2. Gera cloud-config.js"| WebGateway
    Browser -->|"HTTP :8080"| WebGateway
    WebGateway -->|"Proxy /api/*"| APIGW
    Browser -.->|"Ou Direto :4566"| APIGW
    APIGW -->|"AWS_PROXY"| LambdaAPI
    LambdaAPI -->|"CRUD por tenantId"| T_Tenants
    LambdaAPI -->|"CRUD por tenantId"| T_Catalog
    LambdaAPI -->|"CRUD por tenantId"| T_Garage
    LambdaAPI -->|"CRUD por tenantId"| T_Orders
    LambdaAPI -->|"Salva Ficha JSON"| S3
    LambdaAPI -->|"Envia Evento ORDER_CREATED"| SQS
    SQS -->|"Event Source Mapping (Trigger)"| LambdaWorker
    LambdaWorker -->|"Desconta -1 Estoque (stock)"| T_Catalog
    LambdaWorker -->|"Marca workerProcessed = true"| T_Orders
    LambdaWorker -->|"Grava Manifesto #OS JSON"| S3
```

---

## 2. Fluxo Completo de um Pedido (`#OS`) com Fila SQS e Lambda Worker

Quando o cliente finaliza a montagem da bike e clica em **"Salvar na Garagem & Gerar Pedido"**, o sistema executa tanto o fluxo síncrono (resposta rápida na tela) quanto o fluxo assíncrono (baixa de estoque e geração de recibo no S3 via SQS):

```mermaid
sequenceDiagram
    autonumber
    actor User as 👤 Cliente / Lojista
    participant UI as 🌐 Frontend (app.js)
    participant APIGW as 🚪 API Gateway (:4566)
    participant API as ⚡ Lambda: api_handler
    participant DDB as 🗄️ DynamoDB (4 Tabelas)
    participant SQS as 📨 SQS (orders-queue)
    participant Worker as ⚙️ Lambda: order_worker
    participant S3 as 🪣 S3 (velocustom-saas-assets)

    User->>UI: Clica em "Salvar na Garagem & Gerar Pedido"
    UI->>APIGW: POST /api/orders (tenantId + dados da Bike)
    APIGW->>API: Invoca lambda_handler(event)
    API->>DDB: PutItem em velocustom-orders (status = "aberto")
    API->>SQS: SendMessage (Evento ORDER_CREATED)
    API-->>UI: 201 Created (Retorna #OS imediatamente)

    Note over SQS,Worker: Processamento Assíncrono em Background (Serverless Trigger)
    SQS->>Worker: Aciona lambda_handler(Records)
    Worker->>DDB: Query catálogo da oficina (velocustom-catalog)
    Worker->>DDB: UpdateItem (-1 unidade no stock de cada uma das 7 peças)
    Worker->>DDB: UpdateItem em velocustom-orders (workerProcessed = true)
    Worker->>S3: PutObject s3://velocustom-saas-assets/orders/{tenantId}/{orderId}.json
```

---

## 3. Modelagem de Dados Multi-Tenant no DynamoDB

Todas as 4 tabelas no DynamoDB utilizam `tenantId` (identificador da oficina cliente do SaaS) como **Partition Key (`HASH`)**, garantindo isolamento total entre diferentes lojas de bicicletas:

```mermaid
erDiagram
    VELOCUSTOM_TENANTS ||--o{ VELOCUSTOM_CATALOG : "possui estoque"
    VELOCUSTOM_TENANTS ||--o{ VELOCUSTOM_GARAGE : "guarda projetos"
    VELOCUSTOM_TENANTS ||--o{ VELOCUSTOM_ORDERS : "recebe chamados"

    VELOCUSTOM_TENANTS {
        string tenantId PK "Ex: oficina-matriz-sp"
        string name "Nome da Bike Shop"
        string city "Cidade / UF"
        string plan "STARTER | PRO | ENTERPRISE"
        number markupMultiplier "Multiplicador de margem"
        string createdAt "Data de cadastro"
    }

    VELOCUSTOM_CATALOG {
        string tenantId PK "ID da Oficina"
        string sku SK "Ex: VC-FRM-001"
        string categoryId "quadro | rodas | pneus | etc"
        string id "optionId interno"
        string brand "Fabricante (SHIMANO, ZIPP...)"
        string name "Nome do modelo"
        number price "Preço em R$"
        number weightGrams "Peso em gramas"
        number stock "Saldo em estoque"
        string material "Material principal"
    }

    VELOCUSTOM_GARAGE {
        string tenantId PK "ID da Oficina"
        string bikeId SK "Ex: bike_1731100000"
        string name "Nome dado pelo cliente"
        string bikeType "estrada | trabalho | gravel"
        number price "Valor total calculado"
        string weight "Peso total em kg"
        map build "JSON com as 8 peças e cores"
        string s3SpecKey "Caminho da ficha no S3"
    }

    VELOCUSTOM_ORDERS {
        string tenantId PK "ID da Oficina"
        string orderId SK "Ex: OS-1045"
        string customerName "Nome do cliente"
        string bikeName "Modelo personalizado"
        string status "aberto | feito"
        number price "Valor da venda (R$)"
        boolean workerProcessed "Processado pela Lambda SQS"
        string s3ReceiptKey "Recibo JSON no S3"
        string createdAt "Data de abertura"
        string closedAt "Data de encerramento"
    }
```

---

## 4. Fluxo de Telas do Frontend (`index.html` + `app.js`)

```mermaid
flowchart LR
    TopBar["🏪 Barra Global SaaS Multi-Tenant\n(Oficina + Perfil Cliente/Operador/Admin + Cloud AWS)"]
    Hero["🏠 Tela 1: Hero / Landing\n(#hero-screen)"]
    WorkshopWizard["🧩 Tela 2A: Oficina Minimalista Passo a Passo\n(1.Quadro → 2.Garfo → 3.Guidão → 4.Rodas → 5.Selim → 6.Grupo → 7.Freios → 8.Pedais)"]
    PresetsModal["⚡ Atalho Opcional: Modelos Prontos\n(Estrada, Trabalho ou Gravel • 4 perfis)"]
    WorkshopEdit["🎨 Tela 2B: Mesma Oficina (Visão Livre)\n(Prioridades & Point & Click das 8 Peças)"]
    SummaryModal["🧾 Modal Resumo / Ordem de Serviço\n(#summary-modal)"]
    Garage["🏎️ Tela 3: Minha Garagem\n(Lista + Ficha Técnica das 8 Peças)"]
    AdminInv["📦 Tela 4A: Painel Admin/Operador\n(Aba 1: Inventário, Edição Preço/Estoque & Cadastro SKU)"]
    AdminOrd["📋 Tela 4B: Painel Admin/Operador\n(Aba 2: Faturamento & Chamados #OS)"]

    Hero -->|"🔧 Montar Minha Bike (Direto)"| WorkshopWizard
    Hero -.->|"⚡ Modelos Prontos (Opcional)"| PresetsModal
    WorkshopWizard -.->|"⚡ Prefere modelo pronto?"| PresetsModal
    PresetsModal -->|"Carrega 8 peças"| WorkshopEdit
    WorkshopWizard <-->|"Alternar Visão Livre"| WorkshopEdit
    WorkshopWizard -->|"✓ Finalizar / Salvar"| SummaryModal
    WorkshopEdit -->|"💾 Salvar na Garagem"| SummaryModal
    SummaryModal -->|"Grava DynamoDB + S3 + SQS"| Garage
    Garage -->|"🛒 Enviar Pedido"| AdminOrd
    AdminInv <-->|"Alternar Aba Admin"| AdminOrd
    TopBar -.->|"Sincroniza tenantId no DynamoDB"| WorkshopWizard
    TopBar -.->|"Sincroniza tenantId no DynamoDB"| Garage
    TopBar -.->|"Sincroniza tenantId no DynamoDB"| AdminInv
```

---

## 5. Arquitetura do Pipeline ETL Medallion (`etl/` — Quadros & Garfos Reais)

O pipeline ETL roda em Python (`python etl/run_pipeline.py`) e organiza os dados de geometria real em 3 camadas (**Bronze → Silver → Gold**), gravando simultaneamente no **LocalStack (S3 + DynamoDB)** e no espelho local (`etl/output/` + `etl-catalog-data.js`):

```mermaid
flowchart TB
    subgraph Trigger["⏰ Gatilho de Execução"]
        Manual["💻 Hoje: Sob Demanda (Terminal)\npython etl/run_pipeline.py"]
        Cron["☁️ Futuro (AWS / LocalStack): Agendado\nEventBridge Cron (Ex: todo dia 03:00)"]
    end

    subgraph Sources["📥 Fontes de Entrada (etl/sources/)"]
        JSONs["📄 real_frames_raw.json (15 Quadros)\n📄 real_forks_raw.json (10 Garfos)"]
        CSV["📊 etl/sources/dropzone/\n(Qualquer frames_*.csv ou forks_*.csv)"]
        HTTP["🌐 Conector HTTP JSON Plugável\n(APIs/Feeds de Marcas)"]
    end

    subgraph Pipeline["🐍 Orquestrador: etl/run_pipeline.py"]
        Bronze["🥉 1. EXTRACT (catalog_extractor.py)\nLê fontes brutas sem alterar nada"]
        Silver["🥈 2. TRANSFORM (geometry_normalizer.py)\nValida ranges físicos (HTA, Stack, Reach, ATC)\nCalcula scores + gera quality_report.json"]
        Gold["🥇 3. LOAD & PUBLISH (gold_publisher.py)\nConsolida Master Catalog de produção"]
    end

    subgraph Storage["☁️ Destinos (LocalStack + Espelho Local)"]
        S3Bronze[("🪣 S3 Bronze\ndatalake/bronze/{entity}/dt=YYYY-MM-DD/raw.json")]
        S3Silver[("🪣 S3 Silver\ndatalake/silver/frames_normalized.json\nquality_report.json")]
        S3Gold[("🪣 S3 Gold\ndatalake/gold/catalog_master.json")]
        DDB[("🗄️ DynamoDB\nvelocustom-catalog\n(Batch Write por tenantId)")]
        FrontJS["⚡ etl-catalog-data.js\n(Carregado pela Oficina no Navegador)"]
    end

    Manual --> Bronze
    Cron -.-> Bronze
    JSONs --> Bronze
    CSV --> Bronze
    HTTP -.-> Bronze

    Bronze --> S3Bronze
    Bronze --> Silver
    Silver --> S3Silver
    Silver --> Gold
    Gold --> S3Gold
    Gold --> DDB
    Gold --> FrontJS
```
