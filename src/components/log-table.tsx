'use client';

import { ApiLog } from '@/types/api-log';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

interface LogTableProps {
  logs: ApiLog[];
  onLogClick: (log: ApiLog) => void;
}

const getMethodColor = (method: string) => {
  const colors: Record<string, string> = {
    GET: 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20',
    POST: 'bg-green-500/10 text-green-500 hover:bg-green-500/20',
    PUT: 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20',
    DELETE: 'bg-red-500/10 text-red-500 hover:bg-red-500/20',
    PATCH: 'bg-purple-500/10 text-purple-500 hover:bg-purple-500/20',
    HEAD: 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20',
    OPTIONS: 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20',
  };
  return colors[method] || 'bg-gray-500/10 text-gray-500';
};

const getStatusColor = (statusCode: number) => {
  if (statusCode >= 200 && statusCode < 300) {
    return 'bg-green-500/10 text-green-500 hover:bg-green-500/20';
  } else if (statusCode >= 400 && statusCode < 500) {
    return 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20';
  } else if (statusCode >= 500) {
    return 'bg-red-500/10 text-red-500 hover:bg-red-500/20';
  }
  return 'bg-gray-500/10 text-gray-500';
};

const formatTimestamp = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
};

export function LogTable({ logs, onLogClick }: LogTableProps) {
  return (
    <div className="rounded-md border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-25">Method</TableHead>
            <TableHead className="min-w-50">Endpoint</TableHead>
            <TableHead className="min-w-30">Status</TableHead>
            <TableHead className="min-w-30">Response Time</TableHead>
            <TableHead className="min-w-45">Timestamp</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center">
                No logs found
              </TableCell>
            </TableRow>
          ) : (
            logs.map((log) => (
              <TableRow
                key={log.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => onLogClick(log)}
              >
                <TableCell>
                  <Badge className={getMethodColor(log.method)} variant="secondary">
                    {log.method}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-sm">{log.endpoint}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(log.statusCode)} variant="secondary">
                    {log.statusCode}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm">{log.responseTime}ms</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatTimestamp(log.timestamp)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
