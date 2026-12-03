"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      
      {/* Navigation */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-zinc-800">
        <h1 className="text-3xl font-bold">
          Own<span className="text-violet-500">Build</span>
        </h1>

        <div className="flex gap-6 items-center">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button className="bg-white text-black px-5 py-2 rounded-lg">
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Section */}
      <section className="max-w-5xl mx-auto text-center px-6 py-28">
        
        <p className="text-violet-400 mb-6">
          ✨ Build with AI. Own what you create.
        </p>

        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          Turn Your Ideas Into
          <br />
          <span className="text-violet-500">Real Applications.</span>
        </h2>

        <p className="text-zinc-400 text-lg mt-6">
          Create websites and applications using simple English prompts.
          No coding experience required.
        </p>

        {/* Prompt Box */}
        <div className="mt-12 bg-zinc-900 border border-zinc-700 rounded-2xl p-5">
          
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the website you want to build..."
            className="w-full h-36 bg-transparent outline-none resize-none p-4"
          />

          <div className="border-t border-zinc-700 pt-4 flex justify-between items-center">
            <span className="text-sm text-zinc-500">
              AI-powered website builder
            </span>

            <button
              onClick={() => alert("AI generation will be connected soon!")}
              className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-xl font-semibold"
            >
              ✨ Generate Website
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-24">
        
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-3">🤖 AI Generation</h3>
          <p className="text-zinc-400">
            Convert your ideas into website and application projects.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-3">👀 Live Preview</h3>
          <p className="text-zinc-400">
            Preview and customize your applications while building.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-3">🔓 Own Your Code</h3>
          <p className="text-zinc-400">
            Export your source code and publish under your own brand.
          </p>
        </div>

      </section>

      <footer id="about" className="text-center border-t border-zinc-800 py-8 text-zinc-500">
        © 2026 OwnBuild. Build with AI. Own what you create.
      </footer>

    </main>
  );
}