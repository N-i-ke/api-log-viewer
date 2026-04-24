export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

export interface ApiLog {
  id: string;
  method: HttpMethod;
  endpoint: string;
  statusCode: number;
  responseTime: number;
  timestamp: Date;
  requestHeaders: Record<string, string>;
  requestBody?: any;
  responseHeaders: Record<string, string>;
  responseBody?: any;
}

export interface LogFilters {
  method?: HttpMethod;
  statusCode?: string;
  searchQuery?: string;
}
