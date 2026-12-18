"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { addTask, deleteTask, subscribeToTasks, toggleTask } from "@/services/taskService";
import type { Task } from "@/types/task";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function TodoApp() {
  const { user, loading, login, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    return subscribeToTasks(user.uid, setTasks, (e) => setError(e.message));
  }, [user]);

  // Shows any Firebase error instead of failing silently.
  const run = (action: Promise<void>) => action.catch((e: Error) => setError(e.message));

  if (loading) return <p className="text-center text-zinc-500">Carregant...</p>;

  if (!user) {
    return (
      <div className="text-center">
        <p className="mb-4">Inicia sessió per veure la teva llista de tasques.</p>
        <button
          onClick={() => run(login())}
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
        >
          Entrar amb Google
        </button>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      </div>
    );
  }

  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span>
          Hola, <strong>{user.displayName ?? user.email}</strong> · {pending} pendents
        </span>
        <button onClick={() => run(logout())} className="text-zinc-500 underline hover:text-zinc-800">
          Tancar sessió
        </button>
      </div>
      <TaskForm onAdd={(title) => run(addTask(user.uid, title))} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <TaskList tasks={tasks} onToggle={(t) => run(toggleTask(t))} onDelete={(id) => run(deleteTask(id))} />
    </div>
  );
}
