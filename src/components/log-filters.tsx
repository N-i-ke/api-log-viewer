'use client';

import type { LogFilters, HttpMethod } from '@/types/api-log';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface LogFilterBarProps {
  filters: LogFilters;
  onFiltersChange: (filters: LogFilters) => void;
}

const methods: HttpMethod[] = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'];

const statusRanges = [
  { label: 'All', value: 'all' },
  { label: '2xx (Success)', value: '2xx' },
  { label: '4xx (Client Error)', value: '4xx' },
  { label: '5xx (Server Error)', value: '5xx' },
];

export function LogFilters({ filters, onFiltersChange }: LogFilterBarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex-1">
        <Input
          placeholder="Search endpoint..."
          value={filters.searchQuery || ''}
          onChange={(e) => onFiltersChange({ ...filters, searchQuery: e.target.value })}
          className="max-w-sm"
        />
      </div>
      <div className="flex gap-2">
        <Select
          value={filters.method || 'all'}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, method: value === 'all' ? undefined : value as HttpMethod })
          }
        >
          <SelectTrigger className="w-35">
            <SelectValue placeholder="Method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            {methods.map((method) => (
              <SelectItem key={method} value={method}>
                {method}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={filters.statusCode || ''}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, statusCode: value || undefined })
          }
        >
          <SelectTrigger className="w-45">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statusRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
