'use client';

import { ApiLog } from '@/types/api-log';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

interface LogDetailModalProps {
  log: ApiLog | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const getMethodColor = (method: string) => {
  const colors: Record<string, string> = {
    GET: 'bg-blue-500/10 text-blue-500',
    POST: 'bg-green-500/10 text-green-500',
    PUT: 'bg-yellow-500/10 text-yellow-500',
    DELETE: 'bg-red-500/10 text-red-500',
    PATCH: 'bg-purple-500/10 text-purple-500',
    HEAD: 'bg-gray-500/10 text-gray-500',
    OPTIONS: 'bg-gray-500/10 text-gray-500',
  };
  return colors[method] || 'bg-gray-500/10 text-gray-500';
};

const getStatusColor = (statusCode: number) => {
  if (statusCode >= 200 && statusCode < 300) {
    return 'bg-green-500/10 text-green-500';
  } else if (statusCode >= 400 && statusCode < 500) {
    return 'bg-yellow-500/10 text-yellow-500';
  } else if (statusCode >= 500) {
    return 'bg-red-500/10 text-red-500';
  }
  return 'bg-gray-500/10 text-gray-500';
};

const formatTimestamp = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
};

function JsonDisplay({ data, label }: { data: any; label: string }) {
  if (!data) return null;
  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold">{label}</h4>
      <pre className="rounded-md bg-muted p-4 text-xs overflow-x-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

function HeadersDisplay({ headers, label }: { headers: Record<string, string>; label: string }) {
  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold">{label}</h4>
      <div className="rounded-md bg-muted p-4">
        {Object.entries(headers).map(([key, value]) => (
          <div key={key} className="flex gap-2 text-xs py-1">
            <span className="font-mono font-semibold text-muted-foreground">{key}:</span>
            <span className="font-mono">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LogDetailModal({ log, open, onOpenChange }: LogDetailModalProps) {
  if (!log) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Badge className={getMethodColor(log.method)}>{log.method}</Badge>
            <span className="font-mono text-sm">{log.endpoint}</span>
            <Badge className={getStatusColor(log.statusCode)}>{log.statusCode}</Badge>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Response Time:</span>{' '}
              <span className="font-semibold">{log.responseTime}ms</span>
            </div>
            <div>
              <span className="text-muted-foreground">Timestamp:</span>{' '}
              <span className="font-semibold">{formatTimestamp(log.timestamp)}</span>
            </div>
          </div>

          <div className="space-y-4">
            <HeadersDisplay headers={log.requestHeaders} label="Request Headers" />
            <JsonDisplay data={log.requestBody} label="Request Body" />
            <HeadersDisplay headers={log.responseHeaders} label="Response Headers" />
            <JsonDisplay data={log.responseBody} label="Response Body" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
