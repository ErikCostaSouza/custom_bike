Write-Host "=========================================================" -ForegroundColor Cyan
Write-Host " 🚲 VELOCUSTOM SAAS - INSPEÇÃO DO LOCALSTACK (AWS LOCAL) " -ForegroundColor Cyan
Write-Host "=========================================================" -ForegroundColor Cyan

Write-Host "`n[1/5] Status de Saúde do LocalStack (:4566)..." -ForegroundColor Yellow
Invoke-RestMethod -Uri "http://localhost:4566/_localstack/health" | ConvertTo-Json -Depth 2

Write-Host "`n[2/5] Tabelas DynamoDB Provisionadas pelo Terraform..." -ForegroundColor Yellow
docker exec velocustom-localstack awslocal dynamodb list-tables

Write-Host "`n[3/5] Funções AWS Lambda Ativas..." -ForegroundColor Yellow
docker exec velocustom-localstack awslocal lambda list-functions --query "Functions[].{Name:FunctionName,Runtime:Runtime,Timeout:Timeout}"

Write-Host "`n[4/5] Filas Amazon SQS..." -ForegroundColor Yellow
docker exec velocustom-localstack awslocal sqs list-queues

Write-Host "`n[5/5] Objetos Salvos no Bucket S3 (velocustom-saas-assets)..." -ForegroundColor Yellow
docker exec velocustom-localstack awslocal s3 ls s3://velocustom-saas-assets/ --recursive
