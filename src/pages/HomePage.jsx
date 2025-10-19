// src/pages/HomePage.jsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUsers, createUser, updateUser, deleteUser } from '@/api/authService';
import { useState } from 'react';

export function HomePage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ name: '', username: '', email: '', phone: '', password: '' });

  const { data: users, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });

  const createUserMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });

  const deleteUserMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createUserMutation.mutate(form);
    setForm({ name: '', username: '', email: '', phone: '', password: '' });
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4 text-cyan-400">User Management</h1>

      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        {['name','username','email','phone','password'].map((field) => (
          <input
            key={field}
            placeholder={field}
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            className="border border-cyan-500/30 p-2 w-full rounded bg-[#0a192f] text-cyan-300 placeholder-cyan-500/50"
          />
        ))}
        <button
          type="submit"
          className="bg-cyan-900 hover:bg-cyan-800 text-cyan-400 px-4 py-2 rounded border border-cyan-500/30 shadow-[0_0_10px_rgba(0,255,255,0.2)]"
          disabled={createUserMutation.isLoading}
        >
          {createUserMutation.isLoading ? 'Creating...' : 'Create User'}
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-2 text-cyan-400">Users</h2>
      {isLoading ? <p className="text-cyan-300">Loading...</p> : (
        <ul className="space-y-2">
          {(Array.isArray(users) ? users : []).map((user) => (
            <li key={user.id} className="flex justify-between items-center border border-cyan-500/30 p-2 rounded bg-[#0a192f]">
              <span className="text-cyan-300">{user.username} ({user.email})</span>
              <div className="space-x-2">
                <button
                  className="bg-cyan-900 hover:bg-cyan-800 text-cyan-400 px-2 py-1 rounded border border-cyan-500/30"
                  onClick={() => deleteUserMutation.mutate(user.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}