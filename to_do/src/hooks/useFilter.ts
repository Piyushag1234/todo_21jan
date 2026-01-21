import { useState, useMemo, useEffect } from 'react';

export type StatusFilter = 'all' | 'completed' | 'pending';

interface FilterableItem {
    id: number;
    todo: string;
    completed: boolean;
    [key: string]: any;
}

interface UseFilterReturn<T> {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    statusFilter: StatusFilter;
    setStatusFilter: (filter: StatusFilter) => void;
    filteredData: T[];
    resetFilters: () => void;
}

/**
 * Custom hook for managing search and status filtering
 * @param data - The data array to filter
 * @param onFilterChange - Optional callback when filters change
 * @returns Filter state and filtered data
 */
export function useFilter<T extends FilterableItem>(
    data: T[],
    onFilterChange?: () => void
): UseFilterReturn<T> {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

    // Notify when filters change
    useEffect(() => {
        if (onFilterChange) {
            onFilterChange();
        }
    }, [searchTerm, statusFilter, onFilterChange]);

    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const matchesSearch = item.todo.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus =
                statusFilter === 'all' ||
                (statusFilter === 'completed' && item.completed) ||
                (statusFilter === 'pending' && !item.completed);

            return matchesSearch && matchesStatus;
        });
    }, [data, searchTerm, statusFilter]);

    const resetFilters = () => {
        setSearchTerm('');
        setStatusFilter('all');
    };

    return {
        searchTerm,
        setSearchTerm,
        statusFilter,
        setStatusFilter,
        filteredData,
        resetFilters,
    };
}
