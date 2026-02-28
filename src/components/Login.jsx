import React, { useState } from 'react';

export const Login = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        onLogin(data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Connection error');
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#5a7edc] to-[#245edb] flex flex-col items-center justify-center font-sans">
      <div className="mb-8 flex flex-col items-center gap-2">
        <img src="/logo.png" alt="Windows XP Logo" className="w-24 h-24 drop-shadow-lg" />
        <div className="text-white text-4xl font-light tracking-tight flex items-baseline gap-1">
          <span className="font-bold">Windows</span>
          <span className="text-2xl italic">xp</span>
        </div>
      </div>
      <div className="w-full max-w-md bg-[#7a96df] border-y-2 border-white/30 flex flex-col">
        <div className="p-8 flex items-center gap-8">
          <div className="w-24 h-24 bg-white border-2 border-white rounded-lg overflow-hidden shrink-0 shadow-lg">
            <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${username || 'guest'}`} alt="avatar" />
          </div>
          <div className="flex-1">
            <h1 className="text-white text-2xl font-bold mb-4 drop-shadow-md">
              {isRegister ? 'Create Account' : 'Welcome to Windows XP'}
            </h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="xp-inset px-2 py-1 outline-none text-sm"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="xp-inset px-2 py-1 outline-none text-sm"
                required
              />
              {error && <div className="text-red-600 text-xs font-bold">{error}</div>}
              <div className="flex gap-2">
                <button type="submit" className="xp-button flex-1 font-bold">
                  {isRegister ? 'Register' : 'Log On'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-white text-xs underline hover:text-blue-200"
                >
                  {isRegister ? 'Back to Login' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="mt-8 text-white/50 text-xs flex items-center gap-2">
        <div className="w-4 h-4 bg-white/20 rounded-full" />
        <span>Microsoft Windows XP Professional Edition</span>
      </div>
    </div>
  );
};
