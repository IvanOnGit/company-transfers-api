# AWS Lambda - Diseño Teórico

## Descripción

Diseño de una Lambda Function que recibe solicitudes de adhesión de empresas, valida los datos y los almacena en DynamoDB.

## Arquitectura
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Cliente   │────▶│ API Gateway │────▶│   Lambda   │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │  DynamoDB   │
                                        └─────────────┘
```

## Integración con el sistema

1. **API Gateway**: Expone el endpoint `POST /companies/adhesion` públicamente
2. **Lambda**: Procesa la solicitud, valida datos y almacena en DynamoDB
3. **DynamoDB**: Tabla `Companies` para persistir las empresas

### Configuración de API Gateway

- Método: `POST`
- Ruta: `/companies/adhesion`
- Integración: Lambda Proxy
- CORS: Habilitado

### Configuración de DynamoDB

Tabla: `Companies`
- Partition Key: `id` (String)
- GSI: `type-index` en campo `type` para consultas por tipo de empresa

## Input esperado
```json
{
  "type": "PYME",
  "name": "Nueva Empresa SRL",
  "cuit": "30-12345678-9",
  "sector": "Tecnología"
}
```
```json
{
  "type": "CORPORATE",
  "name": "Gran Corporación SA",
  "cuit": "30-98765432-1",
  "subsidiaries": 5
}
```

## Output esperado

### Éxito (201)
```json
{
  "statusCode": 201,
  "body": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "type": "PYME",
    "name": "Nueva Empresa SRL",
    "cuit": "30-12345678-9",
    "sector": "Tecnología",
    "adhesionDate": "2026-01-12T20:00:00.000Z"
  }
}
```

### Error de validación (400)
```json
{
  "statusCode": 400,
  "body": {
    "error": "Bad Request",
    "message": "El campo sector es requerido para empresas PYME"
  }
}
```

### Error interno (500)
```json
{
  "statusCode": 500,
  "body": {
    "error": "Internal Server Error",
    "message": "Error al procesar la solicitud"
  }
}
```

## Código fuente

Ver [`lambda-handler.ts`](./lambda-handler.ts)