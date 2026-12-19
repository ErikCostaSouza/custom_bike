# 🤝 Handoff do Projeto — VELOCUSTOM SaaS

> **Última atualização:** 18/12/2026  
> **Objetivo deste documento:** Resumir tudo o que já foi construído, como o sistema funciona hoje e quais são os próximos passos imediatos para qualquer sessão futura retomar o trabalho sem perder contexto.

---

## ✅ 1. Resumo do que já fizemos

Transformamos o **VELOCUSTOM** (que antes era uma aplicação 100% estática em HTML/CSS/JS usando apenas `localStorage`) em uma arquitetura **Vertical SaaS Multi-Tenant 100% Serverless (AWS)** rodando gratuitamente em ambiente local com **Docker + LocalStack + Terraform**:

### A. Infraestrutura como Código (`infra/terraform/`)
* Criamos os arquivos [provider.tf](../infra/terraform/provider.tf), [variables.tf](../infra/terraform/variables.tf), [main.tf](../infra/terraform/main.tf) e [outputs.tf](../infra/terraform/outputs.tf).
* **Chaveamento LocalStack ↔ AWS Real**: A variável `use_localstack` (padrão `true`) aponta todos os endpoints para o LocalStack (`http://localhost:4566` / `http://localstack:4566`). Quando alterada para `false`, o mesmo código Terraform provisiona na AWS real usando recursos do **Free Tier / On-Demand (`PAY_PER_REQUEST`)**.
* **Recursos AWS Provisionados**:
  1. **4 Tabelas no Amazon DynamoDB (`PAY_PER_REQUEST`)**:
     * `velocustom-tenants` (`PK: tenantId`) — Cadastro das oficinas assinantes do SaaS.
     * `velocustom-catalog` (`PK: tenantId`, `SK: sku`) — Catálogo e estoque de peças de cada oficina.
     * `velocustom-garage` (`PK: tenantId`, `SK: bikeId`) — Bikes customizadas e salvas pelos clientes daquela oficina.
     * `velocustom-orders` (`PK: tenantId`, `SK: orderId`) — Ordens de Serviço (`#OS`) e faturamento da oficina.
  2. **1 Bucket Amazon S3 (`velocustom-saas-assets`)**: Armazena os manifestos/recibos JSON das bikes e das Ordens de Serviço (`orders/{tenantId}/{orderId}.json`).
  3. **1 Fila Amazon SQS (`velocustom-orders-queue`) + DLQ (`velocustom-orders-dlq`)**: Fila assíncrona para processamento de novos pedidos.
  4. **2 Funções AWS Lambda (`python3.11`) + IAM Role + API Gateway REST**:
     * `velocustom-api-handler` ([backend/lambdas/api_handler/handler.py](../backend/lambdas/api_handler/handler.py))
     * `velocustom-order-worker` ([backend/lambdas/order_worker/handler.py](../backend/lambdas/order_worker/handler.py)) integrada via gatilho `aws_lambda_event_source_mapping` à fila SQS.

### B. Containerização & Automação (`docker-compose.yml`)
* Configuramos o [docker-compose.yml](../docker-compose.yml) com 3 serviços:
  1. `velocustom-localstack`: Emula os serviços AWS na porta `4566`.
  2. `velocustom-terraform`: Container `hashicorp/terraform:1.9` que aguarda o healthcheck do LocalStack, roda `terraform init` + `terraform apply -auto-approve` e gera automaticamente os arquivos [cloud-config.json](../cloud-config.json) e [cloud-config.js](../cloud-config.js).
  3. `velocustom-web` ([backend/dev_gateway.py](../backend/dev_gateway.py)): Servidor web na porta `8080` que entrega o frontend e faz proxy de `/api/*` para o API Gateway do LocalStack.

### C. Evolução do Frontend para SaaS Multi-Tenant (`index.html`, `styles.css`, `app.js`)
* Adicionamos a **Barra Global SaaS Multi-Tenant (`#saas-cloud-bar`)** permitindo alternar em tempo real entre oficinas clientes (*VeloCustom Flagship SP*, *Gravel Lab & Adventure PR*, *Carioca Commuter RJ*) ou criar uma nova oficina.
* Adicionamos o **Modal de Inspeção Cloud (`#cloud-saas-modal`)** para visualizar o status do LocalStack, contagem de registros no DynamoDB e recibos gerados no S3.
* **Seletor de Visão / Perfil (`#saas-role-select` — Cliente, Operador e Admin)**: Caixa suspensa global que adapta as permissões da interface:
  * **👤 Cliente**: Acessa apenas Início, Quiz, Oficina e Garagem (oculta todos os acessos ao Admin e edição de modelos base).
  * **🔧 Operador**: Acessa a fila de chamados `#OS` e o controle de estoque físico, mas tem o campo de Preço (`R$`) e o cadastro de novos SKUs/Oficinas bloqueados.
  * **👑 Admin**: Acesso total (edição de preços e estoque, cadastro de peças, criação de novas oficinas e atualização de presets).
* **Alerta Visual de Peça Sem Estoque na Oficina**: Peças com `stock <= 0` exibem destaque vermelho (`🚨 SEM ESTOQUE / SOB ENCOMENDA`) na lista de equipamentos, selo `🚨 ESGOTADO` na categoria e um banner de alerta na oficina caso estejam equipadas na bike.
* **Edição Rápida de Preço e Estoque no Inventário Admin**: Gaveta lateral de detalhes da peça agora permite editar Preço (`R$`) e Saldo em Estoque (`unid.`) com botões rápidos (`🚨 Zerar Estoque` e `+5 un.`) sincronizando direto no DynamoDB (e removemos o botão antigo *"Equipar esta Peça na Oficina Agora"*).
* **Nova Experiência Minimalista de Montagem Passo a Passo do Zero (8 Etapas)**:
  * Ao clicar em **"MONTAR MINHA BIKE"** na Home, o usuário entra direto na Oficina no **Passo 1 / 8 (Quadro)** sem modal bloqueante.
  * A bike é montada **progressivamente no SVG** (começando só com o Quadro sobre um cavalete de oficina) na ordem: `1. Quadro → 2. Garfo → 3. Guidão → 4. Rodas & Pneus → 5. Selim & Canote → 6. Grupo (Marchas/Corrente/STI) → 7. Freios → 8. Pedais`.
  * A geometria (`Estrada`, `Urbana`, `Gravel`) é inferida automaticamente do Quadro escolhido, o giro 180° foca os discos no passo de Freios e retorna nos Pedais, e os **4 Modelos Prontos** permanecem disponíveis como atalho opcional (`⚡ Ou prefere começar de um modelo pronto?`).
* **Motor Gráfico Cartoon Pro + Geometria Real Paramétrica (Etapas 1 e 2)**:
  * [`computeRealBikeGeometry`](../app.js) calcula as coordenadas reais do quadro e garfo a partir das medidas em `mm` e `°` (`Stack`, `Reach`, `HTA`, `STA`, `Chainstay`, `BB Drop`, `Axle-to-Crown`, `Rake`).
  * Perfis visuais cel-shaded fiéis aos reais: *Tarmac SL8 (Speed Sniffer)*, *Cervélo S5 (Wheel Cutout + Bayonet)*, *Trek Madone Gen 8 (IsoFlow vazado)*, *Pinarello Dogma F + ONDA Wave*, *Gravel 3-Bolt / Frame Bosses*, *RockShox Rudy Air* e *Fox 32 Step-Cast Kashima 100mm* (bengalas douradas + trava azul).
  * Overlay técnico **`📐 Cotas: ON/OFF`** exibindo as medidas reais do ETL diretamente sobre o quadro/garfo + filtros por estilo e badge de compatibilidade Quadro ↔ Garfo.

### D. Pipeline ETL Medallion de Quadros & Garfos Reais (`etl/`)
* Criamos o pipeline completo **Bronze → Silver → Gold → DynamoDB** em Python:
  * **🥉 Bronze (`etl/extractors/catalog_extractor.py`)**: ingere fontes JSON oficiais ([real_frames_raw.json](../etl/sources/real_frames_raw.json) com 15 quadros e [real_forks_raw.json](../etl/sources/real_forks_raw.json) com 10 garfos), CSVs jogados em `etl/sources/dropzone/` e feeds JSON HTTP, salvando em `s3://velocustom-saas-assets/datalake/bronze/`.
  * **🥈 Silver (`etl/transformers/geometry_normalizer.py`)**: valida ranges físicos de Data Quality, calcula scores e normaliza para o schema canônico em `datalake/silver/`.
  * **🥇 Gold (`etl/loaders/gold_publisher.py`)**: publica `datalake/gold/catalog_master.json`, gera o bundle [etl-catalog-data.js](../etl-catalog-data.js) e carrega em lote na tabela `velocustom-catalog` do DynamoDB no LocalStack via `python etl/run_pipeline.py`.
  * **🧬 Página `Data Lake & ETL` no Painel Admin**: 3ª aba no Admin (`#admin-pane-etl`) com fluxo visual interativo **Bronze → Silver → Sprites HD → Gold → DynamoDB**, botão **`⚡ RODAR PIPELINE ETL AGORA`** conectado às rotas reais `/api/etl/status`, `/api/etl/run`, `/api/etl/dropzone` e `/api/etl/anchors` do [backend/dev_gateway.py](../backend/dev_gateway.py), terminal de logs ao vivo, histórico de execuções e formulário para ingerir novos quadros reais via CSV Dropzone.
* **🖼️ Pipeline de Sprites PNG HD Transparentes + Sistema de Âncoras (`etl/transformers/sprite_processor.py`)**:
  * **Foco em Cor Original de Fábrica**: removemos os seletores de repintura da Oficina — cada peça é exibida no seu acabamento autêntico do fabricante.
  * **Processamento Medallion de Imagens (`Pillow`)**: recorta automaticamente fundo branco externo e vazados internos (triângulo principal, traseiro, BB e gancheiras), remove halos de borda, ajusta `cropSteererRatio`, faz trim do bounding box, redimensiona em HD (`max_width=1024`) e valida todas as âncoras obrigatórias em [sprite_anchors.json](../etl/sources/sprite_anchors.json), publicando os PNGs transparentes em `assets/sprites/{frames,forks}/` e no S3 (`datalake/gold/sprites/`).
  * **22 Sprites HD em Produção (Todas as 8 Etapas da Bike)**:
    * `frames` (4): `tarmac_sl8`, `cervelo_s5`, `canyon_grail_cf`, `specialized_chisel_mtb`
    * `forks` (3): `enve_aero_road`, `rockshox_rudy_xplr`, `fox_32_kashima`
    * `handlebars` (3): `drop_aero`, `drop_flare`, `flat_urban`
    * `wheels` (3): `carbon_aero55`, `trispoke_carbon`, `gravel_heavy`
    * `saddles` (3): `saddle_carbon`, `saddle_gel`, `saddle_brooks`
    * `drivetrains` (2): `shimano_road`, `sram_gravel` (pedivela/coroa HD ancorado no BB + corrente dinâmica SVG + âncora `pedalSpindle` para encaixar o pedal)
    * `brakes` (1): `disc_hydro_pro` (rotor 160mm Ice-Tech ancorado nos 2 eixos)
    * `pedals` (3): `pedal_road_clipless`, `pedal_gravel_spd`, `pedal_flat_cnc`
    * Todos gerados sem logotipos registrados (*unbranded*) + fallback automático para o motor vetorial Cartoon Pro nos demais itens.
  * **Motor de Composição por Âncoras + Sandwich Layering (`buildBikeSVG`)**: posiciona todas as 8 camadas da bike pelas âncoras reais normalizadas `[0..1]` (`rearAxle`, `bottomBracket`, `seatClamp`, `headTop`, `headBottom`, `crownMount`, `frontAxle`, `stemClamp`, `centerHub`, `postInsert`, `bbCenter`, `pedalSpindle`, `axleCenter`, `spindleMount`), com contador vivo de Sprites HD no overlay `📐 Cotas`.
  * **Calibrador Interativo de Âncoras no Admin**: sub-aba **`⚓ Sprites HD & Âncoras`** dentro de `Data Lake & ETL` com filtro pelas 8 categorias, permitindo clicar sobre qualquer um dos 22 PNGs transparentes para recalibrar âncoras e republicar a Camada Gold via `POST /api/etl/anchors`.
* **🤖 Squad de 6 Agentes Especialistas (`.agents/plugins/velocustom-squad/`)**:
  * Plugin versionado no repositório reunindo regras comuns (`rules/AGENTS.md`) e 6 subagentes: `velocustom-data` (ETL/Sprites), `velocustom-backend` (Lambdas/API/DynamoDB), `velocustom-frontend` (HTML/JS/Motor SVG), `velocustom-designer` (CSS/UI/Arte), `velocustom-infra` (Terraform/Docker/LocalStack/AWS) e `velocustom-qa` (Revisão/Testes).
* **📢 Pôster Virtual de Anúncios & 🤖 Osvaldo (Mecânico Ciborgue) na Oficina** *(primeira entrega da Squad: Designer + Dados + Frontend + QA)*:
  * **Pôster Virtual na Parede (`#workshop-ad-poster` + `#ad-poster-modal`)**: quadro iluminado com luminária spot na parede da oficina exibindo 4 campanhas padrão em carrossel automático (12s) + modal de detalhes com publicação/remoção de anúncios customizados por oficina (`tenantId`) restrita ao perfil `admin`.
  * **Osvaldo, o Mecânico Ciborgue (`#osvaldo-assistant` + `assets/sprites/characters/osvaldo.png`)**: sprite HD RGBA (`512×780`) processado via `etl/transformers/sprite_processor.py` (agora com suporte nativo a `characters/`), balão glassmorphism recolhível/expandível, 32 dicas contextuais nas 8 etapas, botão **`🤖 Analisar Minha Bike`** e alertas visuais automáticos (`.osvaldo-alert` + `#osvaldo-alert-ping`) para peça sem estoque e incompatibilidade Quadro × Garfo.
* Mantivemos fallback automático para `localStorage` particionado por `tenantId` caso o usuário abra o frontend com o Docker desligado.

---

## 🚀 2. Próximos Passos Recomendados (Roadmap)

### Fase 1: Validação Prática no Docker + LocalStack (Imediato)
- [ ] Subir a stack com `docker compose up -d` e validar os logs do container `velocustom-terraform`.
- [ ] Testar o fluxo completo em `http://localhost:8080`:
  1. Criar uma peça nova no Painel Admin e verificar no DynamoDB (`velocustom-catalog`).
  2. Montar uma bike, salvar na Garagem e gerar um Pedido `#OS`.
  3. Verificar se a fila SQS acionou a Lambda `velocustom-order-worker`, descontou `-1` do estoque no DynamoDB e criou o arquivo `.json` no bucket S3 (`velocustom-saas-assets`).

### Fase 2: Autenticação, Segurança & Multi-Tenancy Real
- [x] Separar a visão pública do **Cliente Final (Ciclista)**, **Operador da Oficina** e **Admin (Dono da Oficina)** via seletor de perfil na interface.
- [ ] Adicionar autenticação no backend (JWT / Amazon Cognito ou Login por Oficina) para proteger as rotas `POST /api/catalog` e `PATCH /api/orders`.
- [ ] Permitir URLs personalizadas por oficina (ex: `?loja=gravel-lab-cwb` abre a loja direto no catálogo daquela oficina).

### Fase 3: Engenharia de Dados & Analytics (Medallion Architecture no S3)
- [ ] Capturar eventos de *Clickstream* na oficina (quais peças e cores os clientes mais testam antes de comprar) e enviar via SQS/Firehose para um bucket S3 Data Lake (`bronze/`, `silver/`, `gold/`).
- [ ] Criar painel analítico de conversão, margem por peça e peças com estoque crítico.

### Fase 4: Deploy na AWS Real (Custo Controlado / Free Tier)
- [ ] Configurar AWS Budgets / Billing Alarm (alerta de US$ 1,00) na conta AWS antes de subir qualquer recurso.
- [ ] Executar o deploy via Terraform (`use_localstack = false`) usando CloudFront + S3 para o frontend e Lambda + DynamoDB On-Demand para o backend.

---

## 🔗 Documentos Relacionados
* 📐 **[Diagramas de Arquitetura (`docs/ARQUITETURA.md`)](./ARQUITETURA.md)**
* 📝 **[Backlog de Melhorias & Ideias (`docs/BACKLOG_MELHORIAS.md`)](./BACKLOG_MELHORIAS.md)**
* 📖 **[Guia Principal (`README.md`)](../README.md)**
