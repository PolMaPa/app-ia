import TodoApp from "@/components/TodoApp";

// Server Component: this header is rendered on the server (SSR); TodoApp is hydrated in the browser.
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Les meves tasques</h1>
      <p className="mb-8 text-zinc-500">Aplicació isomòrfica amb Next.js, Firebase i Vercel.</p>
      <section className="rounded-xl border border-zinc-200 p-6 shadow-sm dark:border-zinc-800">
        <TodoApp />
      </section>
    </main>
  );
}
