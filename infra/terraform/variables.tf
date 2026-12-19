variable "aws_region" {
  description = "Região da AWS (no LocalStack o padrão é us-east-1)"
  type        = string
  default     = "us-east-1"
}

variable "use_localstack" {
  description = "Se true, aponta todos os serviços para o LocalStack gratuito. Quando quiser subir na AWS real, mude para false!"
  type        = bool
  default     = true
}

variable "localstack_endpoint" {
  description = "URL do endpoint do LocalStack (http://localhost:4566 no host ou http://localstack:4566 dentro da rede Docker)"
  type        = string
  default     = "http://localhost:4566"
}

variable "project_name" {
  description = "Prefixo dos recursos do SaaS VeloCustom"
  type        = string
  default     = "velocustom"
}
