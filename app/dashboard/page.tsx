export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 border-r border-slate-200 bg-white p-6 md:block">

          <h1 className="mb-12 text-3xl font-bold text-blue-600">
            OwnBuild<span className="text-purple-600">.</span>
          </h1>

          <p className="mb-4 text-xs font-semibold uppercase text-slate-400">
            Workspace
          </p>

          <nav className="space-y-3">
            <a href="/dashboard" className="block rounded-xl bg-blue-50 p-3 font-semibold text-blue-600">
              🏠 Dashboard
            </a>

            <a href="#" className="block rounded-xl p-3 text-slate-600 hover:bg-slate-100">
              📁 My Projects
            </a>

            <a href="#" className="block rounded-xl p-3 text-slate-600 hover:bg-slate-100">
              ✨ AI Website Builder
            </a>

            <a href="#" className="block rounded-xl p-3 text-slate-600 hover:bg-slate-100">
              🛡️ Security Guardian
            </a>
          </nav>

          <p className="mb-4 mt-10 text-xs font-semibold uppercase text-slate-400">
            Settings
          </p>

          <nav className="space-y-3">
            <a href="#" className="block rounded-xl p-3 text-slate-600 hover:bg-slate-100">
              ⚙️ Settings
            </a>

            <a href="/" className="block rounded-xl p-3 text-slate-600 hover:bg-slate-100">
              ↩ Back to Home
            </a>
          </nav>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-5 text-white">
            <h3 className="font-bold">Build without limits.</h3>
            <p className="mt-2 text-sm text-blue-100">
              Your ideas deserve to become reality.
            </p>
          </div>

        </aside>

        {/* Main Content */}
        <section className="flex-1 p-6 md:p-10">

          {/* Header */}
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">Dashboard</h2>
              <p className="mt-2 text-slate-500">
                Welcome to your OwnBuild workspace.
              </p>
            </div>

            <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">
              + New Project
            </button>
          </header>

          {/* Welcome Banner */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <p className="text-sm font-medium text-blue-100">
              YOUR AI DEVELOPMENT WORKSPACE
            </p>

            <h1 className="mt-3 text-3xl font-bold md:text-4xl">
              Turn your ideas into reality.
            </h1>

            <p className="mt-4 max-w-xl text-blue-100">
              Describe your idea, generate a website with AI,
              customize it and publish it under your own brand.
            </p>
          </div>

          {/* AI Prompt */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h3 className="text-xl font-bold">
              ✨ What do you want to build today?
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Describe your website or application idea.
            </p>

            <textarea
              placeholder="Example: Create a modern online shopping website with product categories, cart and payment options..."
              className="mt-5 h-36 w-full resize-none rounded-xl border border-slate-200 p-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-slate-400">
                Powered by AI · Your code, your ownership.
              </span>

              <button className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700">
                ✨ Generate Website
              </button>
            </div>

          </div>

          {/* Feature Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-3xl">🤖</div>
              <h3 className="mt-4 font-bold">AI Generation</h3>
              <p className="mt-2 text-sm text-slate-500">
                Turn your ideas into websites using AI.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-3xl">👀</div>
              <h3 className="mt-4 font-bold">Live Preview</h3>
              <p className="mt-2 text-sm text-slate-500">
                Preview and customize your projects.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-3xl">🛡️</div>
              <h3 className="mt-4 font-bold">Security Guardian</h3>
              <p className="mt-2 text-sm text-slate-500">
                Check your generated applications for security issues.
              </p>
            </div>

          </div>

          {/* Recent Projects */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Recent Projects</h3>
              <button className="text-sm font-semibold text-blue-600">
                View All
              </button>
            </div>

            <div className="mt-8 py-8 text-center">
              <div className="text-5xl">📂</div>

              <h4 className="mt-4 font-semibold">
                No projects yet
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                Your created websites will appear here.
              </p>
            </div>

          </div>

          <footer className="mt-12 border-t border-slate-200 py-6 text-center text-sm text-slate-400">
            © 2026 OwnBuild. Build with AI. Own what you create.
          </footer>

        </section>

      </div>
    </main>
  );
}