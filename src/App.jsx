import { useState, useEffect } from 'react';
import { Login } from './components/Login.jsx';
import { Desktop } from './components/Desktop.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    } catch (e) {
      console.error("Auth check failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#245edb] flex items-center justify-center">
        <div className="text-white font-bold text-2xl animate-pulse">Windows XP is starting up...</div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
      {user ? (
        <Desktop user={user} onLogout={handleLogout} onUpdateUser={setUser} />
      ) : (
        <Login onLogin={setUser} />
      )}
    </div>
  );
}
