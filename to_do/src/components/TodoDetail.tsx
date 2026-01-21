import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Hash, Play, Pause, RotateCcw, Timer } from 'lucide-react';

interface Todo {
    id: number;
    todo: string;
    completed: boolean;
    userId: number;
}

const TodoDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [todo, setTodo] = useState<Todo | null>(null);
    const [loading, setLoading] = useState(true);

    // Stopwatch state
    const [time, setTime] = useState(0);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: any = null;
        if (isActive) {
            interval = setInterval(() => {
                setTime((time) => time + 10);
            }, 10);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive]);

    const formatTime = (time: number) => {
        const minutes = Math.floor((time / 60000) % 60);
        const seconds = Math.floor((time / 1000) % 60);
        const milliseconds = Math.floor((time / 10) % 100);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
    };

    useEffect(() => {
        const fetchTodo = async () => {
            setLoading(true);
            try {
                const response = await fetch(`https://dummyjson.com/todos/${id}`);
                const data = await response.json();
                setTodo(data);
            } catch (error) {
                console.error('Error fetching todo detail:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTodo();
    }, [id]);

    if (loading) {
        return (
            <div className="glass-card" style={{ textAlign: 'center', padding: '5rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Loading task details...</p>
            </div>
        );
    }

    if (!todo) {
        return (
            <div className="glass-card" style={{ textAlign: 'center', padding: '5rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Task not found.</p>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    <ArrowLeft size={18} />
                    Back to List
                </Link>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Link to="/" className="btn" style={{ marginBottom: '2rem', padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                <ArrowLeft size={18} />
                Back to Overview
            </Link>

            <div className="glass-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Task Details</h1>
                    <span className={`badge ${todo.completed ? 'badge-success' : 'badge-pending'}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                        {todo.completed ? 'COMPLETED' : 'PENDING'}
                    </span>
                </div>

                <div style={{ display: 'grid', gap: '2rem' }}>
                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '1rem' }}>
                        <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Description</label>
                        <p style={{ fontSize: '1.25rem', lineHeight: '1.6', fontWeight: '500' }}>{todo.todo}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.75rem', borderRadius: '0.75rem', color: 'var(--primary)' }}>
                                <Hash size={24} />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>Task ID</label>
                                <p style={{ fontWeight: '600' }}>#{todo.id}</p>
                            </div>
                        </div>

                        <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '0.75rem', borderRadius: '0.75rem', color: 'var(--success)' }}>
                                <User size={24} />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>Assigned User ID</label>
                                <p style={{ fontWeight: '600' }}>User {todo.userId}</p>
                            </div>
                        </div>
                    </div>


                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '2rem', borderRadius: '1rem', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                            <Timer size={24} />
                            <span style={{ fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.875rem' }}>Task Stopwatch</span>
                        </div>
                        <div style={{ fontSize: '3.5rem', fontWeight: '700', fontFamily: 'monospace', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                            {formatTime(time)}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            <button
                                onClick={() => setIsActive(!isActive)}
                                className="btn btn-primary"
                                style={{ padding: '0.75rem 2rem' }}
                            >
                                {isActive ? <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Pause size={20} /> Pause</div> : <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Play size={20} /> Start Task</div>}
                            </button>
                            <button
                                onClick={() => { setTime(0); setIsActive(false); }}
                                className="btn"
                                style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'white' }}
                            >
                                <RotateCcw size={20} /> Reset
                            </button>
                        </div>
                    </div>

                    <div style={{ marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', textAlign: 'center' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                            This task is currently {todo.completed ? 'fully completed.' : 'still pending action.'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TodoDetail;
