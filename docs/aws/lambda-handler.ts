// Este archivo es teórico - no se ejecuta en este proyecto
// Los imports de AWS SDK serían instalados en el entorno Lambda real

interface APIGatewayEvent {
  body: string | null;
  httpMethod: string;
  path: string;
}

interface APIGatewayResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

interface CreateCompanyRequest {
  type: 'PYME' | 'CORPORATE';
  name: string;
  cuit: string;
  sector?: string;
  subsidiaries?: number;
}

interface Company {
  id: string;
  type: 'PYME' | 'CORPORATE';
  name: string;
  cuit: string;
  adhesionDate: string;
  sector?: string;
  subsidiaries?: number;
}

const TABLE_NAME = process.env.TABLE_NAME || 'Companies';

export const handler = async (
  event: APIGatewayEvent,
): Promise<APIGatewayResponse> => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  try {
    if (!event.body) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: 'Bad Request',
          message: 'El body es requerido',
        }),
      };
    }

    const request: CreateCompanyRequest = JSON.parse(
      event.body,
    ) as CreateCompanyRequest;

    const validationError = validateRequest(request);
    if (validationError) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: 'Bad Request',
          message: validationError,
        }),
      };
    }

    const company = createCompany(request);

    await saveCompany(company);

    return {
      statusCode: 201,
      headers,
      body: JSON.stringify(company),
    };
  } catch (error: unknown) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Internal Server Error',
        message: 'Error al procesar la solicitud',
      }),
    };
  }
};

function validateRequest(request: CreateCompanyRequest): string | null {
  if (!request.type || !['PYME', 'CORPORATE'].includes(request.type)) {
    return 'El campo type debe ser PYME o CORPORATE';
  }

  if (!request.name || request.name.trim() === '') {
    return 'El campo name es requerido';
  }

  if (!request.cuit || request.cuit.trim() === '') {
    return 'El campo cuit es requerido';
  }

  if (request.type === 'PYME' && !request.sector) {
    return 'El campo sector es requerido para empresas PYME';
  }

  if (request.type === 'CORPORATE' && request.subsidiaries === undefined) {
    return 'El campo subsidiaries es requerido para empresas CORPORATE';
  }

  if (request.type === 'CORPORATE' && request.subsidiaries! < 0) {
    return 'El campo subsidiaries debe ser mayor o igual a 0';
  }

  return null;
}

function createCompany(request: CreateCompanyRequest): Company {
  const company: Company = {
    id: crypto.randomUUID(),
    type: request.type,
    name: request.name,
    cuit: request.cuit,
    adhesionDate: new Date().toISOString(),
  };

  if (request.type === 'PYME') {
    company.sector = request.sector;
  } else {
    company.subsidiaries = request.subsidiaries;
  }

  return company;
}

async function saveCompany(company: Company): Promise<void> {
  // En Lambda real:
  // const command = new PutCommand({ TableName: TABLE_NAME, Item: company });
  // await docClient.send(command);
  console.log(`Guardando empresa en tabla ${TABLE_NAME}:`, company);
  return Promise.resolve();
}
