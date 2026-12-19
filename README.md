# 🚲 VELOCUSTOM — SaaS Multi-Tenant Serverless (AWS Lambda, DynamoDB, S3, SQS, Terraform & LocalStack)

O **VELOCUSTOM** é uma plataforma **Vertical SaaS Multi-Tenant** e oficina interativa (**Point & Click**) para configuração, personalização e comercialização de bicicletas sob medida — inspirada na experiência visual e sonora das oficinas de customização de jogos como *GTA V (Los Santos Customs)*.

O projeto foi arquitetado em modelo **100% Serverless Cloud-Native (AWS)**, utilizando **Docker + LocalStack + Terraform** para permitir desenvolvimento e testes locais com **custo zero** antes do deploy na AWS real.

---

## 📚 Documentação Central & Handoff

Para facilitar a evolução contínua do projeto, a documentação está dividida em 3 guias dedicados dentro da pasta [`docs/`](./docs/):

1. 🤝 **[Handoff & Próximos Passos (`docs/HANDOFF.md`)](./docs/HANDOFF.md)** — Resumo executivo do que já foi construído e checklist das próximas fases (LocalStack, Auth/Multi-Tenant, Analytics e Deploy AWS).
2. 📝 **[Backlog de Melhorias & Ideias (`docs/BACKLOG_MELHORIAS.md`)](./docs/BACKLOG_MELHORIAS.md)** — Caderno vivo onde você pode anotar novas ideias, melhorias visuais e features para implementarmos nas próximas sessões.
3. 📐 **[Diagramas de Arquitetura (`docs/ARQUITETURA.md`)](./docs/ARQUITETURA.md)** — Diagramas Mermaid detalhados da infraestrutura Docker + LocalStack + Terraform, fluxo de eventos `SQS -> Lambda -> DynamoDB/S3` e modelagem de dados Multi-Tenant.

---

## 🏗️ Arquitetura Serverless AWS (LocalStack & Produção)

```
[ Navegador / Frontend SaaS ]
       │
       ▼
[ Amazon API Gateway / Lambda Function URL ]
       │
       ▼
[ AWS Lambda: velocustom-api-handler (Python 3.11 + Boto3) ]
   ├──► [ Amazon DynamoDB ] (4 Tabelas On-Demand / Multi-Tenant por tenantId)
   │       ├── velocustom-tenants  (Oficinas / Bike Shops assinantes do SaaS)
   │       ├── velocustom-catalog  (Catálogo de peças, preços e estoque por oficina)
   │       ├── velocustom-garage   (Bikes customizadas salvas pelos clientes)
   │       └── velocustom-orders   (Ordens de Serviço #OS e faturamento)
   │
   ├──► [ Amazon S3: velocustom-saas-assets ]
   │       └── Armazena fichas técnicas JSON/SVG de bikes e Ordens de Serviço
   │
   └──► [ Amazon SQS: velocustom-orders-queue ] (+ Dead Letter Queue)
           │
           ▼ (Event Source Mapping / Gatilho Assíncrono)
        [ AWS Lambda: velocustom-order-worker ]
           └── Dá baixa automática no estoque das 7 peças no DynamoDB e gera recibo no S3
```

---

## 🚀 Como Subir Tudo com Docker + LocalStack + Terraform

Você só precisa ter o **Docker Desktop** aberto. Não é necessário instalar o Terraform nem a AWS CLI no Windows, pois o próprio `docker-compose.yml` inclui o container oficial do **Terraform** que provisiona tudo automaticamente no **LocalStack**!

### 1. Subir o Ambiente Completo
No terminal, na pasta raiz do projeto, execute:

```bash
docker compose up -d
```

O que acontece automaticamente:
1. **`velocustom-localstack`**: Sobe na porta `4566` emulando `dynamodb`, `s3`, `sqs`, `lambda`, `apigateway`, `iam`, `sts` e `logs`.
2. **`velocustom-terraform`**: Aguarda o LocalStack ficar pronto, empacota as 2 funções Lambda em `.zip`, executa `terraform init` e `terraform apply -auto-approve`, cria as 4 tabelas do DynamoDB, o bucket S3, a fila SQS, o API Gateway e grava os endpoints gerados em `cloud-config.json` / `cloud-config.js`.
3. **`velocustom-web`**: Sobe o servidor web na porta `8080` conectado ao API Gateway / Lambda do LocalStack.

### 2. Acessar o SaaS
Abra no navegador:
👉 **[http://localhost:8080](http://localhost:8080)**

Na barra superior (**SAAS MULTI-TENANT**):
- Troque entre as oficinas clientes (`VeloCustom Flagship SP`, `Gravel Lab & Adventure PR`, `Carioca Commuter Bike Shop RJ`) ou clique em **`+ Nova Oficina`** para provisionar um novo tenant no DynamoDB.
- Clique em **`☁️ Painel AWS / LocalStack & Terraform`** para inspecionar em tempo real as tabelas do DynamoDB e os recibos gerados no bucket S3 pelo Worker Lambda + SQS.

---

## 🛠️ Comandos Úteis para Estudar LocalStack & Terraform

Com os containers rodando, você pode inspecionar os recursos AWS criados dentro do LocalStack diretamente pelo terminal:

### Listar as Tabelas do DynamoDB no LocalStack
```bash
docker exec -it velocustom-localstack awslocal dynamodb list-tables
```

### Consultar as Oficinas (Tenants) salvas no DynamoDB
```bash
docker exec -it velocustom-localstack awslocal dynamodb scan --table-name velocustom-tenants
```

### Listar as Funções AWS Lambda criadas pelo Terraform
```bash
docker exec -it velocustom-localstack awslocal lambda list-functions
```

### Ver os Recibos de Pedidos (`#OS`) salvos no Bucket S3
```bash
docker exec -it velocustom-localstack awslocal s3 ls s3://velocustom-saas-assets/orders/ --recursive
```

### Ver as Filas SQS criadas
```bash
docker exec -it velocustom-localstack awslocal sqs list-queues
```

---

## ☁️ Como Subir para a AWS Real Gastando Quase Nada (Free Tier)

Toda a infraestrutura em `infra/terraform/main.tf` foi desenhada para caber no **AWS Free Tier / Pay-Per-Request**:
- **DynamoDB**: configurado com `billing_mode = "PAY_PER_REQUEST"` (25 GB gratuitos + cobrança apenas por requisição; se ninguém acessar, o custo é **US$ 0,00**).
- **AWS Lambda**: 1 milhão de requisições gratuitas por mês para sempre.
- **Amazon SQS**: 1 milhão de requisições gratuitas por mês.
- **Amazon S3**: 5 GB gratuitos no Free Tier.

Quando quiser apontar o Terraform para a sua conta AWS real em vez do LocalStack:
```bash
terraform -chdir=infra/terraform apply -var="use_localstack=false"
```

---

## 📁 Estrutura de Arquivos

- `index.html` — Interface SaaS Multi-Tenant (Barra Cloud/Tenant, Hero, Quiz, Oficina Point & Click, Garagem, Admin e Painel Cloud AWS).
- `styles.css` — Estilização completa da oficina, cards e barra Multi-Tenant.
- `app.js` — Motor gráfico SVG paramétrico da bike, solver de prioridades e cliente Cloud integrado ao API Gateway / Lambda.
- `docker-compose.yml` — Orquestração do LocalStack, Terraform Provisioner e Gateway Web.
- `backend/lambdas/api_handler/handler.py` — Função AWS Lambda principal da API Multi-Tenant (`DynamoDB`, `S3` e `SQS`).
- `backend/lambdas/order_worker/handler.py` — Função AWS Lambda acionada por gatilho `SQS` para baixa automática de estoque no `DynamoDB` e geração de recibo no `S3`.
- `backend/dev_gateway.py` — Servidor web local (`:8080`) com roteamento reverso para o API Gateway do LocalStack.
- `infra/terraform/` — Infraestrutura como Código (`provider.tf`, `variables.tf`, `main.tf`, `outputs.tf`).
- `etl/` — Pipeline **ETL Medallion (`Bronze → Silver → Gold → DynamoDB`)** para ingestão e validação de geometrias reais de **Quadros e Garfos** (`python etl/run_pipeline.py`), gerando o bundle `etl-catalog-data.js`.
- `docs/` — Documentação de engenharia ([`HANDOFF.md`](./docs/HANDOFF.md), [`BACKLOG_MELHORIAS.md`](./docs/BACKLOG_MELHORIAS.md) e [`ARQUITETURA.md`](./docs/ARQUITETURA.md)).
- `.agents/skills/` — Skills customizadas do repositório (`velocustom-localstack-ops` e `velocustom-handoff`) para automação de diagnóstico no LocalStack e continuidade entre sessões.
