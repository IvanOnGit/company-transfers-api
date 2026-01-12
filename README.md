# Company Transfers API

API REST para gestión de empresas y sus transferencias, desarrollada con NestJS y arquitectura hexagonal.

## Tecnologías

- **NestJS** - Framework de Node.js
- **TypeScript** - Lenguaje de programación
- **Arquitectura Hexagonal** - Separación de responsabilidades
- **Jest** - Testing unitario
- **Swagger** - Documentación de API

## Requisitos

- Node.js >= 18
- npm >= 9

## Instalación
```bash
# Clonar el repositorio
git clone <url-del-repo>
cd company-transfers-api

# Instalar dependencias
npm install
```

## Ejecución
```bash
# Desarrollo
npm run start:dev

# Producción
npm run start:prod
```

La API estará disponible en `http://localhost:3000`

## Documentación API

Swagger UI disponible en: `http://localhost:3000/api/docs`

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/companies/with-transfers` | Empresas con transferencias en el último mes |
| GET | `/companies/recent-adhesions` | Empresas adheridas en el último mes |
| POST | `/companies/adhesion` | Registrar adhesión de nueva empresa |

### Ejemplos de uso

#### Obtener empresas con transferencias recientes
```bash
curl http://localhost:3000/companies/with-transfers
```

#### Obtener empresas adheridas recientemente
```bash
curl http://localhost:3000/companies/recent-adhesions
```

#### Registrar empresa PYME
```bash
curl -X POST http://localhost:3000/companies/adhesion \
  -H "Content-Type: application/json" \
  -d '{
    "type": "PYME",
    "name": "Nueva Empresa SRL",
    "cuit": "30-12345678-9",
    "sector": "Tecnología"
  }'
```

#### Registrar empresa CORPORATE
```bash
curl -X POST http://localhost:3000/companies/adhesion \
  -H "Content-Type: application/json" \
  -d '{
    "type": "CORPORATE",
    "name": "Gran Corporación SA",
    "cuit": "30-98765432-1",
    "subsidiaries": 5
  }'
```

## Tests
```bash
# Ejecutar tests unitarios
npm run test

# Ejecutar tests con coverage
npm run test:cov
```

## Arquitectura

El proyecto sigue una **arquitectura hexagonal** (ports & adapters):
```
src/
├── domain/                    # Núcleo de negocio (sin dependencias externas)
│   ├── entities/              # Entidades del dominio
│   ├── ports/                 # Interfaces (contratos)
│   │   ├── in/                # Casos de uso
│   │   └── out/               # Repositorios
│   └── services/              # Implementación de casos de uso
│
├── infrastructure/            # Adaptadores externos
│   └── adapters/
│       ├── in/                # Controllers HTTP
│       └── out/               # Persistencia (in-memory)
│
└── application/               # DTOs y mappers
    └── dtos/
```

### Decisiones de diseño

1. **Arquitectura Hexagonal**: Permite desacoplar la lógica de negocio de los detalles de infraestructura. Los repositorios in-memory pueden reemplazarse fácilmente por una base de datos real.

2. **Programación Orientada a Objetos**: Las entidades `Company`, `PymeCompany` y `CorporateCompany` demuestran herencia y polimorfismo.

3. **Persistencia In-Memory**: Para simplificar la ejecución local sin necesidad de configurar bases de datos.

4. **Inyección de dependencias**: Uso de Symbols como tokens para inyectar las implementaciones de los puertos.

## AWS Lambda (Diseño Teórico)

Ver documentación en [`docs/aws/`](./docs/aws/README.md)

Iván Azariel