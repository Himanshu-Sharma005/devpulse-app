import { motion } from "framer-motion";
import { TrendingUp, Calendar, Award, Zap } from "lucide-react";

export default function StatsBar({ profile, repos }) {
  // Most used language across all repos
  const langCount = {};
  repos.forEach((r) => {
    if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
  });
  const topLang =
    Object.entries(langCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

  // Most starred repo
  const topRepo = [...repos].sort(
    (a, b) => b.stargazers_count - a.stargazers_count,
  )[0];

  // Account age in years
  const years =
    new Date().getFullYear() - new Date(profile.created_at).getFullYear();

  // Average stars per repo
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const avgStars = repos.length ? Math.round(totalStars / repos.length) : 0;

  const stats = [
    {
      icon: Calendar,
      label: "GitHub Member",
      value: years + (years === 1 ? " year" : " years"),
      color: "text-violet-400",
      bg: "bg-violet-500/10 border-violet-500/20",
    },
    {
      icon: Award,
      label: "Most Used Language",
      value: topLang,
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20",
    },
    {
      icon: TrendingUp,
      label: "Top Repo",
      value: topRepo?.name || "N/A",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10 border-yellow-500/20",
    },
    {
      icon: Zap,
      label: "Avg Stars / Repo",
      value: avgStars.toLocaleString(),
      color: "text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/20",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          className={
            "rounded-2xl border p-5 flex items-center gap-4 " + stat.bg
          }
        >
          <div className={"p-2 rounded-xl " + stat.bg}>
            <stat.icon size={20} className={stat.color} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
            <p className={"text-sm font-bold truncate " + stat.color}>
              {stat.value}
            </p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
