import { useState, useMemo } from 'react';

export type SortDirection = 'asc' | 'desc' | null;

export interface SortConfig {
  key: string;
  direction: SortDirection;
}

export interface UseSortingOptions {
  initialSort?: SortConfig;
}

export function useSorting<T>(data: T[], options: UseSortingOptions = {}) {
  const [sortConfig, setSortConfig] = useState<SortConfig>(
    options.initialSort || { key: '', direction: null }
  );

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) {
      return data;
    }

    return [...data].sort((a, b) => {
      const aValue = getNestedValue(a, sortConfig.key);
      const bValue = getNestedValue(b, sortConfig.key);

      // Handle null/undefined values
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return sortConfig.direction === 'asc' ? 1 : -1;
      if (bValue == null) return sortConfig.direction === 'asc' ? -1 : 1;

      // Handle different data types
      let comparison = 0;

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.toLowerCase().localeCompare(bValue.toLowerCase());
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      } else if (aValue instanceof Date && bValue instanceof Date) {
        comparison = aValue.getTime() - bValue.getTime();
      } else {
        // Convert to string for comparison
        comparison = String(aValue).toLowerCase().localeCompare(String(bValue).toLowerCase());
      }

      return sortConfig.direction === 'desc' ? comparison * -1 : comparison;
    });
  }, [data, sortConfig]);

  const requestSort = (key: string) => {
    let direction: SortDirection = 'asc';
    
    if (sortConfig.key === key) {
      if (sortConfig.direction === 'asc') {
        direction = 'desc';
      } else if (sortConfig.direction === 'desc') {
        direction = null;
      } else {
        direction = 'asc';
      }
    }

    setSortConfig({ key, direction });
  };

  const clearSort = () => {
    setSortConfig({ key: '', direction: null });
  };

  return {
    sortedData,
    sortConfig,
    requestSort,
    clearSort,
  };
}

// Helper function to get nested object values
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => {
    return current?.[key];
  }, obj);
}

// Utility functions for common sort operations
export const sortUtils = {
  // Sort by date string (YYYY-MM-DD format)
  date: (a: string, b: string, direction: SortDirection) => {
    const dateA = new Date(a);
    const dateB = new Date(b);
    const comparison = dateA.getTime() - dateB.getTime();
    return direction === 'desc' ? comparison * -1 : comparison;
  },

  // Sort by currency values (with symbols)
  currency: (a: string | number, b: string | number, direction: SortDirection) => {
    const numA = typeof a === 'string' ? parseFloat(a.replace(/[^0-9.-]/g, '')) : a;
    const numB = typeof b === 'string' ? parseFloat(b.replace(/[^0-9.-]/g, '')) : b;
    const comparison = numA - numB;
    return direction === 'desc' ? comparison * -1 : comparison;
  },

  // Sort by status with custom order
  status: (a: string, b: string, direction: SortDirection, statusOrder: string[] = []) => {
    if (statusOrder.length === 0) {
      return a.toLowerCase().localeCompare(b.toLowerCase()) * (direction === 'desc' ? -1 : 1);
    }
    
    const indexA = statusOrder.indexOf(a);
    const indexB = statusOrder.indexOf(b);
    const comparison = indexA - indexB;
    return direction === 'desc' ? comparison * -1 : comparison;
  }
};