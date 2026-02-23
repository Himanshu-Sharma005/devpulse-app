import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

// Colour palette — maps language names to neon colours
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
  Dart: "#00B4AB",
  Vue: "#41b883",
  Scala: "#c22d40",
};

function getColor(lang) {
  return LANGUAGE_COLORS[lang] || "#a78bfa";
}

// --- Animated SVG ring for each language ---
function RingCard({ language, percentage, color, index }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius; // full circle length in px
  // How much of the circle to "fill" = circumference minus the gap
  const strokeDash = (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/8 transition-all duration-300 group"
    >
      {/* SVG Circle */}
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
          {/* Background track */}
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="8"
          />
          {/* Animated foreground arc */}
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            // Starts at 0 (no fill), animates to the real value
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - strokeDash }}
            transition={{
              delay: index * 0.08 + 0.3,
              duration: 1,
              ease: "easeOut",
            }}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        {/* Percentage text in the centre of the ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-white">{percentage}%</span>
        </div>
      </div>

      <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors text-center">
        {language}
      </span>

      {/* Colour dot */}
      <div
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
      />
    </motion.div>
  );
}

export default function LanguageChart({ repos }) {
  // Count bytes per language across all repos
  const langTotals = {};
  repos.forEach((repo) => {
    if (repo.language) {
      langTotals[repo.language] = (langTotals[repo.language] || 0) + 1;
    }
  });

  // Sort by count descending, take top 8
  const sorted = Object.entries(langTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const total = sorted.reduce((sum, [, count]) => sum + count, 0);

  // Convert raw counts to percentages
  const languages = sorted.map(([name, count]) => ({
    name,
    percentage: Math.round((count / total) * 100),
    color: getColor(name),
  }));

  if (languages.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-violet-500/20 border border-violet-500/30">
          <Code2 size={20} className="text-violet-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Language Breakdown</h3>
          <p className="text-xs text-slate-500">Based on public repositories</p>
        </div>
      </div>

      {/* Rings Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {languages.map((lang, i) => (
          <RingCard
            key={lang.name}
            language={lang.name}
            percentage={lang.percentage}
            color={lang.color}
            index={i}
          />
        ))}
      </div>
    </motion.div>
  );
}
