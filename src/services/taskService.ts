import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
  type Unsubscribe,
} from "firebase/firestore";
import { getDb } from "@/lib/firebase/config";
import type { Task } from "@/types/task";

const COLLECTION = "tasks";

/** Listens in real time to the tasks of one user, newest first. */
export function subscribeToTasks(
  userId: string,
  onChange: (tasks: Task[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const q = query(collection(getDb(), COLLECTION), where("userId", "==", userId));
  return onSnapshot(
    q,
    (snapshot) => {
      const tasks = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Task);
      onChange(tasks.sort((a, b) => b.createdAt - a.createdAt));
    },
    onError,
  );
}

export async function addTask(userId: string, title: string): Promise<void> {
  const clean = title.trim();
  if (!clean) throw new Error("El títol de la tasca és obligatori.");
  await addDoc(collection(getDb(), COLLECTION), {
    title: clean,
    completed: false,
    userId,
    createdAt: Date.now(),
  });
}

export async function toggleTask(task: Task): Promise<void> {
  await updateDoc(doc(getDb(), COLLECTION, task.id), { completed: !task.completed });
}

export async function deleteTask(taskId: string): Promise<void> {
  await deleteDoc(doc(getDb(), COLLECTION, taskId));
}
