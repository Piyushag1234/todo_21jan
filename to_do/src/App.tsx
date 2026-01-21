import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TodoList from './components/TodoList';
import TodoDetail from './components/TodoDetail';
import { Layout } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="app-container">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', background: 'var(--glass-bg)', padding: '0.75rem 2rem', borderRadius: '999px', border: '1px solid var(--glass-border)', backdropFilter: 'blur(10px)' }}>
          <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '50%', color: 'white', display: 'flex' }}>
            <Layout size={24} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
            Pro<span style={{ color: 'var(--primary)' }}>Todos</span>
          </h1>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<TodoList />} />
          <Route path="/todo/:id" element={<TodoDetail />} />
        </Routes>
      </main>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        <p>© 2026 ProTodos. Built with Precision.</p>
      </footer>
    </div>
  );
};

export default App;
