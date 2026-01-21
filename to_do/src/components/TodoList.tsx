import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { List } from 'react-window';
import { Eye, CheckCircle2, Circle, Search } from 'lucide-react';
import Pagination from './Pagination';
import { useTodoData, useFilter, usePagination, type Todo } from '../hooks';

// Memoized row component for virtualization
interface TodoRowExtraProps {
    todos: Todo[];
    toggleStatus: (id: number) => void;
}

interface TodoRowProps extends TodoRowExtraProps {
    index: number;
    style: React.CSSProperties;
    ariaAttributes?: any;
}

const TodoRow = memo(({ index, style, todos, toggleStatus, ariaAttributes }: TodoRowProps): React.ReactElement | null => {
    const todo = todos[index];

    return (
        <div style={style} {...ariaAttributes}>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: '60px 1fr 150px 200px',
                    gap: '1rem',
                    alignItems: 'center',
                    padding: '1rem',
                    borderBottom: '1px solid var(--glass-border)',
                    background: index % 2 === 0 ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
                }}
            >
                <div style={{ color: 'var(--text-secondary)' }}>#{todo.id}</div>
                <div style={{ fontWeight: '500' }}>{todo.todo}</div>
                <div>
                    <span className={`badge ${todo.completed ? 'badge-success' : 'badge-pending'}`}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                            {todo.completed ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                            {todo.completed ? 'Completed' : 'Pending'}
                        </span>
                    </span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <button
                        onClick={() => toggleStatus(todo.id)}
                        className={`btn ${todo.completed ? 'badge-pending' : 'btn-primary'}`}
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', minWidth: '120px' }}
                    >
                        {todo.completed ? 'Mark Pending' : 'Mark Done'}
                    </button>
                    <Link
                        to={`/todo/${todo.id}`}
                        className="btn"
                        style={{
                            padding: '0.5rem 1rem',
                            fontSize: '0.875rem',
                            border: '1px solid var(--glass-border)',
                        }}
                    >
                        <Eye size={16} />
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
});

// TodoRow.displayName = 'TodoRow';

const TodoList: React.FC = () => {
    // Use custom hooks
    const { todos, loading, toggleStatus } = useTodoData();
    const { searchTerm, setSearchTerm, statusFilter, setStatusFilter, filteredData } = useFilter(
        todos,
        () => { } // onFilterChange callback for pagination reset
    );
    const { currentPage, totalPages, paginatedData, goToPage } = usePagination(filteredData, 10);

    return (
        <div className="glass-card">
            <div style={{ marginBottom: '2rem' }}>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.5rem',
                        flexWrap: 'wrap',
                        gap: '1rem',
                    }}
                >
                    <h1 style={{ fontSize: '1.875rem', fontWeight: '700' }}>Tasks Overview</h1>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                        Showing {paginatedData.length} of {filteredData.length} items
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
                ) : filteredData.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                        No tasks found matching your criteria.
                    </div>
                ) : (
                    <>
                        {/* Table Header */}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '60px 1fr 150px 200px',
                                gap: '1rem',
                                padding: '1rem',
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderBottom: '2px solid var(--glass-border)',
                                fontWeight: '600',
                                fontSize: '0.875rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                color: 'var(--text-secondary)',
                            }}
                        >
                            <div>ID</div>
                            <div>Task Description</div>
                            <div>Status</div>
                            <div style={{ textAlign: 'right' }}>Actions</div>
                        </div>

                        {/* Virtualized List */}
                        <List<TodoRowExtraProps>
                            rowCount={paginatedData.length}
                            rowHeight={70}
                            style={{ height: 600, width: '100%' }}
                            rowComponent={(props) => <TodoRow {...props} />}
                            rowProps={{ todos: paginatedData, toggleStatus }}
                        />
                    </>
                )}
            </div>

            {!loading && totalPages > 1 && (
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
            )}
        </div>
    );
};

export default TodoList;
