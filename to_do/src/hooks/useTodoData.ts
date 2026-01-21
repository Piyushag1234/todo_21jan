import { useState, useEffect, useCallback } from 'react';

export interface Todo {
    id: number;
    todo: string;
    completed: boolean;
    userId: number;
}

interface UseTodoDataReturn {
    todos: Todo[];
    loading: boolean;
    error: Error | null;
    toggleStatus: (id: number) => void;
    refetch: () => Promise<void>;
}

/**
 * Custom hook for fetching and managing todo data
 * @returns Todo data, loading state, error state, and utility functions
 */
export function useTodoData(): UseTodoDataReturn {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchTodos = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // Using limit=0 to get all todos from DummyJSON for client-side filtering
            const response = await fetch('https://dummyjson.com/todos?limit=0');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setTodos(data.todos);
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Failed to fetch todos');
            setError(error);
            console.error('Error fetching todos:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTodos();
    }, [fetchTodos]);

    const toggleStatus = useCallback((id: number) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }, []);

    const refetch = useCallback(async () => {
        await fetchTodos();
    }, [fetchTodos]);

    return {
        todos,
        loading,
        error,
        toggleStatus,
        refetch,
    };
}

/**
 * Custom hook for fetching a single todo by ID
 * @param id - The todo ID to fetch
 * @returns Single todo data, loading state, and error state
 */
export function useTodoDetail(id: string | undefined) {
    const [todo, setTodo] = useState<Todo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!id) {
            setLoading(false);
            return;
        }

        const fetchTodo = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(`https://dummyjson.com/todos/${id}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setTodo(data);
            } catch (err) {
                const error = err instanceof Error ? err : new Error('Failed to fetch todo');
                setError(error);
                console.error('Error fetching todo detail:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTodo();
    }, [id]);

    return { todo, loading, error };
}
