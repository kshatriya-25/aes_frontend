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
      <h1 className="text-2xl font-bold mb-4">User Management</h1>

      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        {['name','username','email','phone','password'].map((field) => (
          <input
            key={field}
            placeholder={field}
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            className="border p-2 w-full rounded"
          />
        ))}
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
          disabled={createUserMutation.isLoading}
        >
          {createUserMutation.isLoading ? 'Creating...' : 'Create User'}
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-2">Users</h2>
      {isLoading ? <p>Loading...</p> : (
        <ul className="space-y-2">
          {(Array.isArray(users) ? users : []).map((user) => (
            <li key={user.id} className="flex justify-between items-center border p-2 rounded">
              <span>{user.username} ({user.email})</span>
              <div className="space-x-2">
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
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
