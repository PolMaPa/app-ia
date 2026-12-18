import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/firebase/config", () => ({ getDb: () => ({}) }));
vi.mock("firebase/firestore", () => ({
  addDoc: vi.fn(),
  collection: vi.fn(() => "tasks-ref"),
  deleteDoc: vi.fn(),
  doc: vi.fn((_db: unknown, _col: string, id: string) => `doc-${id}`),
  onSnapshot: vi.fn(),
  query: vi.fn(() => "query"),
  updateDoc: vi.fn(),
  where: vi.fn(),
}));

import { addDoc, deleteDoc, onSnapshot, updateDoc, where } from "firebase/firestore";
import { addTask, deleteTask, subscribeToTasks, toggleTask } from "./taskService";

beforeEach(() => vi.clearAllMocks());

describe("taskService", () => {
  it("addTask desa la tasca amb el userId i el títol net", async () => {
    await addTask("user-1", "  Comprar pa  ");
    expect(addDoc).toHaveBeenCalledWith(
      "tasks-ref",
      expect.objectContaining({ title: "Comprar pa", completed: false, userId: "user-1" }),
    );
  });

  it("addTask rebutja un títol buit", async () => {
    await expect(addTask("user-1", "   ")).rejects.toThrow("obligatori");
    expect(addDoc).not.toHaveBeenCalled();
  });

  it("toggleTask inverteix l'estat completed", async () => {
    await toggleTask({ id: "t1", title: "x", completed: false, userId: "u", createdAt: 0 });
    expect(updateDoc).toHaveBeenCalledWith("doc-t1", { completed: true });
  });

  it("deleteTask esborra el document", async () => {
    await deleteTask("t2");
    expect(deleteDoc).toHaveBeenCalledWith("doc-t2");
  });

  it("subscribeToTasks filtra per usuari i ordena de més nova a més antiga", () => {
    const onChange = vi.fn();
    subscribeToTasks("user-1", onChange, vi.fn());
    expect(where).toHaveBeenCalledWith("userId", "==", "user-1");

    const listener = vi.mocked(onSnapshot).mock.calls[0][1] as unknown as (s: unknown) => void;
    listener({
      docs: [
        { id: "a", data: () => ({ title: "vella", createdAt: 1 }) },
        { id: "b", data: () => ({ title: "nova", createdAt: 2 }) },
      ],
    });
    expect(onChange.mock.calls[0][0].map((t: { id: string }) => t.id)).toEqual(["b", "a"]);
  });
});
