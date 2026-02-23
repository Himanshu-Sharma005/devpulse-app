import { useRef } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, Circle } from "lucide-react";

const LANGUAGE_COLORS = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#dea584",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
};

function getColor(lang) {
  return LANGUAGE_COLORS[lang] || "#a78bfa";
}

function TiltCard({ children, className }) {
  const cardRef = useRef(null);

  function handleMouseMove(e) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform =
      "perspective(600px) rotateY(" +
      x * 16 +
      "deg) rotateX(" +
      -y * 16 +
      "deg) scale3d(1.03,1.03,1.03)";
    card.style.background =
      "radial-gradient(circle at " +
      (x + 0.5) * 100 +
      "% " +
      (y + 0.5) * 100 +
      "%, rgba(124,58,237,0.12) 0%, rgba(255,255,255,0.03) 60%)";
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.5s ease, background 0.5s ease";
    card.style.transform =
      "perspective(600px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)";
    card.style.background = "rgba(255,255,255,0.03)";
  }

  function handleMouseEnter() {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "none";
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={className}
      style={{
        background: "rgba(255,255,255,0.03)",
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

function RepoCard({ repo, index }) {
  const repoUrl = repo.html_url;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
    >
      <TiltCard className="h-full rounded-2xl border border-white/10 p-5 cursor-pointer flex flex-col gap-3 hover:border-violet-500/40">
        <div className="flex items-start justify-between gap-2">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-bold text-white hover:text-violet-400 transition-colors leading-tight line-clamp-1"
          >
            {repo.name}
          </a>
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 text-slate-500 hover:text-violet-400 transition-colors"
          >
            <ExternalLink size={14} />
          </a>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 flex-1">
          {repo.description || "No description provided."}
        </p>

        <div className="flex items-center gap-4 text-xs text-slate-500 mt-auto">
          {repo.language && (
            <span className="flex items-center gap-1">
              <Circle size={8} fill={getColor(repo.language)} stroke="none" />
              <span style={{ color: getColor(repo.language) }}>
                {repo.language}
              </span>
            </span>
          )}
          <span className="flex items-center gap-1">
            <Star size={11} className="text-yellow-400" />
            {repo.stargazers_count.toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <GitFork size={11} className="text-blue-400" />
            {repo.forks_count.toLocaleString()}
          </span>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function RepoCards({ repos }) {
  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 9);

  if (topRepos.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-blue-500/20 border border-blue-500/30">
          <Star size={20} className="text-blue-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Top Repositories</h3>
          <p className="text-xs text-slate-500">Sorted by stars</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topRepos.map((repo, i) => (
          <RepoCard key={repo.id} repo={repo} index={i} />
        ))}
      </div>
    </motion.div>
  );
}
