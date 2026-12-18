"use client";

import type { Task } from "@/types/task";

interface Props {
  tasks: Task[];
  onToggle: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
  if (tasks.length === 0) {
    return <p className="py-6 text-center text-zinc-500">No tens cap tasca. Afegeix-ne una!</p>;
  }

  return (
    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {tasks.map((task) => (
        <li key={task.id} className="flex items-center gap-3 py-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task)}
            aria-label={`Marcar "${task.title}" com a ${task.completed ? "pendent" : "feta"}`}
            className="h-5 w-5 accent-blue-600"
          />
          <span className={`flex-1 ${task.completed ? "text-zinc-400 line-through" : ""}`}>{task.title}</span>
          <button
            onClick={() => onDelete(task.id)}
            className="rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
          >
            Esborrar
          </button>
        </li>
      ))}
    </ul>
  );
}
