// src/pages/LoginPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/providers/AuthProvider';
import { loginUser } from '@/api/authService';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { handleLoginSuccess } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  try {
    const response = await loginUser({ username, password });
    const { access_token } = response.data;

    if (access_token) {
      handleLoginSuccess(access_token);
      navigate('/'); 
    } else {
      setError('Unexpected response from server.');
    }
  } catch (err) {
    setError('Login failed. Please check your credentials.');
  }
};
  return (
    <div className="flex items-center justify-center h-screen bg-[#0a192f]">
      <form onSubmit={handleSubmit} className="p-8 bg-[#0a192f] rounded border border-cyan-500/30 shadow-[0_0_30px_rgba(0,255,255,0.2)] w-96">
        <h2 className="text-2xl font-bold mb-4 text-cyan-400">🔒 CyberSec Login</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="w-full p-2 mb-4 border border-cyan-500/30 rounded bg-[#0a192f] text-cyan-300 placeholder-cyan-500/50" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 mb-4 border border-cyan-500/30 rounded bg-[#0a192f] text-cyan-300 placeholder-cyan-500/50" />
        <button type="submit" className="w-full p-2 bg-cyan-900 hover:bg-cyan-800 text-cyan-400 rounded border border-cyan-500/30 shadow-[0_0_10px_rgba(0,255,255,0.2)]">Login</button>
      </form>
    </div>
  );
}