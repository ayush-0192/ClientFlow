

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-10 text-center shadow-xl">
        <h1 className="text-4xl font-bold text-white">
          ClientFlow
        </h1>

        <p className="mt-3 text-slate-400">
          Customer Management Dashboard
        </p>

        <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </main>
  );
}

