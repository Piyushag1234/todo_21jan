import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Eye, CheckCircle2, Circle, Search } from 'lucide-react';
import Pagination from './Pagination';

interface Todo {
    id: number;
    todo: string;
    completed: boolean;
    userId: number;
}

const TodoList: React.FC = () => {
    const [allTodos, setAllTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');
    const limit = 10;

    useEffect(() => {
        fetchAllTodos();
    }, []);

    const fetchAllTodos = async () => {
        setLoading(true);
        try {
            // Using limit=0 to get all todos from DummyJSON for client-side filtering
            const response = await fetch(`https://dummyjson.com/todos?limit=0`);
            const data = await response.json();
            setAllTodos(data.todos);
        } catch (error) {
            console.error('Error fetching todos:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = (id: number) => {
        setAllTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const filteredTodos = useMemo(() => {
        return allTodos.filter(todo => {
            const matchesSearch = todo.todo.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus =
                statusFilter === 'all' ||
                (statusFilter === 'completed' && todo.completed) ||
                (statusFilter === 'pending' && !todo.completed);

            return matchesSearch && matchesStatus;
        });
    }, [allTodos, searchTerm, statusFilter]);

    const totalPages = Math.ceil(filteredTodos.length / limit);
    const paginatedTodos = useMemo(() => {
        const skip = (currentPage - 1) * limit;
        return filteredTodos.slice(skip, skip + limit);
    }, [filteredTodos, currentPage]);

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter]);

    return (
        <div className="glass-card">
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: '700' }}>Tasks Overview</h1>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                        Showing {paginatedTodos.length} of {filteredTodos.length} items
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div className="search-container">
                        <Search className="search-icon" size={18} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <button
                            className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('all')}
                        >
                            All
                        </button>
                        <button
                            className={`filter-btn ${statusFilter === 'completed' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('completed')}
                        >
                            Completed
                        </button>
                        <button
                            className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('pending')}
                        >
                            Pending
                        </button>
                    </div>
                </div>
            </div>

            <div className="table-container">
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                        Loading your tasks...
                    </div>
                ) : filteredTodos.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                        No tasks found matching your criteria.
                    </div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Task Description</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedTodos.map(todo => (
                                <tr key={todo.id}>
                                    <td style={{ color: 'var(--text-secondary)', width: '60px' }}>#{todo.id}</td>
                                    <td style={{ fontWeight: '500' }}>{todo.todo}</td>
                                    <td>
                                        <span className={`badge ${todo.completed ? 'badge-success' : 'badge-pending'}`}>
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                                {todo.completed ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                                                {todo.completed ? 'Completed' : 'Pending'}
                                            </span>
                                        </span>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button
                                                onClick={() => toggleStatus(todo.id)}
                                                className={`btn ${todo.completed ? 'badge-pending' : 'btn-primary'}`}
                                                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', minWidth: '150px' }}
                                            >
                                                {todo.completed ? 'Mark Pending' : 'Mark Completed'}
                                            </button>
                                            <Link to={`/todo/${todo.id}`} className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', border: '1px solid var(--glass-border)' }}>
                                                <Eye size={16} />
                                                View
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {
                !loading && totalPages > 1 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )
            }
        </div >
    );
};

export default TodoList;
