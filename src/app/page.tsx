'use client';

import { useState, useEffect, useCallback } from 'react';
import { ApiLog, LogFilters } from '@/types/api-log';
import { generateMockLogs, generateNewLog } from '@/lib/mock-data';
import { LogTable } from '@/components/log-table';
import { LogFilters as LogFilterBar } from '@/components/log-filters';
import { LogDetailModal } from '@/components/log-detail-modal';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [logs, setLogs] = useState<ApiLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<ApiLog[]>([]);
  const [selectedLog, setSelectedLog] = useState<ApiLog | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState<LogFilters>({});
  const [isRealTimeEnabled, setIsRealTimeEnabled] = useState(false);

  useEffect(() => {
    const initialLogs = generateMockLogs(50);
    setLogs(initialLogs);
    setFilteredLogs(initialLogs);
  }, []);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (isRealTimeEnabled) {
      intervalId = setInterval(() => {
        const lastId = parseInt(logs[0]?.id || '0');
        const newLog = generateNewLog(lastId);
        setLogs((prev) => [newLog, ...prev]);
      }, 3000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRealTimeEnabled, logs]);

  useEffect(() => {
    let filtered = logs;

    if (filters.method) {
      filtered = filtered.filter((log) => log.method === filters.method);
    }

    if (filters.statusCode) {
      const statusRange = filters.statusCode;
      filtered = filtered.filter((log) => {
        if (statusRange === '2xx') return log.statusCode >= 200 && log.statusCode < 300;
        if (statusRange === '4xx') return log.statusCode >= 400 && log.statusCode < 500;
        if (statusRange === '5xx') return log.statusCode >= 500;
        return true;
      });
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter((log) =>
        log.endpoint.toLowerCase().includes(query)
      );
    }

    setFilteredLogs(filtered);
  }, [filters, logs]);

  const handleLogClick = useCallback((log: ApiLog) => {
    setSelectedLog(log);
    setIsModalOpen(true);
  }, []);

  const handleFiltersChange = useCallback((newFilters: LogFilters) => {
    setFilters(newFilters);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">API Log Viewer</h1>
            <p className="text-muted-foreground mt-2">
              Monitor and analyze API requests in real-time
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <LogFilterBar filters={filters} onFiltersChange={handleFiltersChange} />
          <Button
            variant={isRealTimeEnabled ? 'default' : 'outline'}
            onClick={() => setIsRealTimeEnabled(!isRealTimeEnabled)}
          >
            {isRealTimeEnabled ? 'Stop Updates' : 'Start Real-time'}
          </Button>
        </div>

        <div className="rounded-lg border bg-card">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Logs ({filteredLogs.length})</h2>
            </div>
          </div>
          <div className="p-4">
            <LogTable logs={filteredLogs} onLogClick={handleLogClick} />
          </div>
        </div>
      </div>

      <LogDetailModal
        log={selectedLog}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
