---
name: velocustom-localstack-ops
description: >-
  Use this skill when the user asks to start, test, debug, inspect, or update
  the VeloCustom SaaS infrastructure on Docker, LocalStack, Terraform, AWS Lambda,
  DynamoDB, S3, or SQS, or when preparing to deploy to real AWS.
---

# VeloCustom LocalStack & Terraform Operations Skill

This skill provides the runbook for managing the VeloCustom Serverless SaaS stack (`Docker Compose` + `LocalStack` + `Terraform` + `AWS Lambda` + `DynamoDB` + `S3` + `SQS`).

## 1. Starting or Rebuilding the Environment

Because `terraform` may not be installed directly on the host Windows machine, the project runs Terraform automatically inside the `velocustom-terraform` container defined in [docker-compose.yml](../../../docker-compose.yml).

1. Start all containers (LocalStack, Terraform provisioner, and Web Gateway):
   ```powershell
   docker compose up -d
   ```
2. Check that the Terraform container finished provisioning and wrote [cloud-config.json](../../../cloud-config.json) and [cloud-config.js](../../../cloud-config.js):
   ```powershell
   docker logs velocustom-terraform
   ```
3. Whenever you modify Python Lambda code in [backend/lambdas/api_handler/handler.py](../../../backend/lambdas/api_handler/handler.py), [backend/lambdas/order_worker/handler.py](../../../backend/lambdas/order_worker/handler.py), or Terraform files in [infra/terraform/main.tf](../../../infra/terraform/main.tf), re-run the Terraform provisioner container to re-zip and update the Lambdas in LocalStack:
   ```powershell
   docker compose up terraform-provisioner
   ```

## 2. Inspecting LocalStack Resources (DynamoDB, S3, SQS, Lambda)

Run the helper script [inspect-localstack.ps1](./scripts/inspect-localstack.ps1) to inspect the health of LocalStack, list DynamoDB tables, S3 objects, SQS queues, and Lambda functions:

```powershell
powershell -ExecutionPolicy Bypass -File .agents/skills/velocustom-localstack-ops/scripts/inspect-localstack.ps1
```

Or run targeted `awslocal` commands inside the `velocustom-localstack` container:
* **Scan Tenants:** `docker exec velocustom-localstack awslocal dynamodb scan --table-name velocustom-tenants`
* **List S3 Order Receipts:** `docker exec velocustom-localstack awslocal s3 ls s3://velocustom-saas-assets/orders/ --recursive`
* **View Lambda Logs:** `docker exec velocustom-localstack awslocal logs describe-log-groups`

## 3. Validation Checklist After Code Changes

1. Validate Python and JavaScript syntax before re-applying Terraform:
   ```powershell
   python -m py_compile backend/lambdas/api_handler/handler.py backend/lambdas/order_worker/handler.py backend/dev_gateway.py
   node --check app.js
   ```
2. Verify `/api/health` responds with `200 OK`:
   ```powershell
   curl http://localhost:8080/api/health
   ```
