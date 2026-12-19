window.VELOCUSTOM_CLOUD_CONFIG = {
  provider: "LocalStack + Terraform",
  region: "us-east-1",
  localstackEndpoint: "http://localhost:4566",
  apiGatewayId: "59ttmvdezr",
  apiGatewayUrl: "http://localhost:4566/restapis/59ttmvdezr/prod/_user_request_",
  lambdaFunctionUrl: "http://joyjttm23t8vx05gzvqj3hflja8x272x.lambda-url.us-east-1.localhost.localstack.cloud:4566/",
  tables: {
    tenants: "velocustom-tenants",
    catalog: "velocustom-catalog",
    garage: "velocustom-garage",
    orders: "velocustom-orders"
  },
  s3Bucket: "velocustom-saas-assets",
  sqsQueue: "velocustom-orders-queue"
};
