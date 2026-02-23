import { useState } from "react";
import SearchBar from "./components/SearchBar";
import Dashboard from "./components/Dashboard";
import ParticleBackground from "./components/ParticleBackground";

function App() {
  // This holds the GitHub username the user searched for.
  // It starts as null — meaning no search has happened yet.
  const [username, setUsername] = useState(null);

  return (
    <div className="relative min-h-screen">
      {/* Floating particles sit behind everything else */}
      <ParticleBackground />

      {/* Main content sits on top of particles */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* App Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-black mb-3 text-neon-purple tracking-tight">
            Dev<span className="text-neon-blue">Pulse</span>
          </h1>
          <p className="text-slate-400 text-lg">
            GitHub profile visualizer — beautifully animated
          </p>
        </header>

        {/* Search bar — when user submits, we store their username */}
        <SearchBar onSearch={setUsername} />

        {/* Dashboard only appears once a username exists */}
        {username && <Dashboard username={username} />}
      </div>
    </div>
  );
}

export default App;
