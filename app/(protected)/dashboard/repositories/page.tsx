export default function RepositoriesPage() {
  return (
    <main className="min-h-svh bg-black px-6 py-10 text-[#f4f7f6]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm text-[#91a2a9]">ReviewPilot</p>
        <h1 className="mt-2 text-4xl font-semibold">Repositories</h1>
        <section className="mt-10 rounded-2xl border border-white/[0.09] bg-[#080808] p-6">
          <h2 className="text-lg font-medium">No repositories connected</h2>
          <p className="mt-2 text-sm leading-6 text-[#96a5aa]">
            Connect a GitHub repository to start reviewing pull requests.
          </p>
        </section>
      </div>
    </main>
  );
}
