import { ApiLog, HttpMethod } from '@/types/api-log';

const endpoints = [
  '/api/users',
  '/api/auth/login',
  '/api/products',
  '/api/orders',
  '/api/payments',
  '/api/reviews',
  '/api/settings',
  '/api/analytics',
  '/api/notifications',
  '/api/search',
];

const methods: HttpMethod[] = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

function generateRandomLog(id: number): ApiLog {
  const method = methods[Math.floor(Math.random() * methods.length)];
  const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
  const statusCode = Math.random() > 0.8 
    ? (Math.random() > 0.5 ? 400 + Math.floor(Math.random() * 99) : 500 + Math.floor(Math.random() * 99))
    : 200 + Math.floor(Math.random() * 99);
  const responseTime = Math.floor(Math.random() * 2000) + 10;
  const timestamp = new Date(Date.now() - Math.floor(Math.random() * 3600000));

  return {
    id: id.toString(),
    method,
    endpoint,
    statusCode,
    responseTime,
    timestamp,
    requestHeaders: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${Math.random().toString(36).substring(7)}`,
      'User-Agent': 'Mozilla/5.0',
      'Accept': 'application/json',
    },
    requestBody: method !== 'GET' && method !== 'HEAD' ? {
      data: Math.random().toString(36).substring(7),
      timestamp: timestamp.toISOString(),
    } : undefined,
    responseHeaders: {
      'Content-Type': 'application/json',
      'Server': 'nginx/1.18.0',
      'X-Request-ID': Math.random().toString(36).substring(7),
    },
    responseBody: {
      success: statusCode < 400,
      data: Math.random().toString(36).substring(7),
      message: statusCode < 400 ? 'Success' : 'Error occurred',
    },
  };
}

export const generateMockLogs = (count: number = 50): ApiLog[] => {
  return Array.from({ length: count }, (_, i) => generateRandomLog(i + 1))
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export const generateNewLog = (lastId: number): ApiLog => {
  return generateRandomLog(lastId + 1);
};
