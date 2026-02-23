import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  Star,
  MapPin,
  Link,
  Twitter,
  Building,
} from "lucide-react";
import { useState, useEffect } from "react";

function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (target === undefined || target === null) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function StatBox({ icon: Icon, label, value, color }) {
  const animatedValue = useCountUp(value);
  return (
    <div className="flex flex-col items-center gap-1 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/40 transition-all duration-300 group">
      <Icon
        size={18}
        className={`${color} mb-1 group-hover:scale-110 transition-transform`}
      />
      <span className="text-2xl font-black text-white">
        {animatedValue.toLocaleString()}
      </span>
      <span className="text-xs text-slate-500 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

export default function ProfileCard({ profile, repos }) {
  const totalStars = repos.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0,
  );

  const blogUrl = profile.blog
    ? profile.blog.startsWith("http")
      ? profile.blog
      : "https://" + profile.blog
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 neon-glow overflow-hidden"
    >
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="shrink-0"
        >
          <div className="relative">
            <img
              src={profile.avatar_url}
              alt={profile.login}
              className="w-32 h-32 rounded-full border-4 border-violet-500/50 shadow-[0_0_30px_rgba(124,58,237,0.4)]"
            />
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-[#0a0a0f] shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
          </div>
        </motion.div>

        {/* Info */}
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h2 className="text-3xl font-black text-white mb-1">
              {profile.name || profile.login}
            </h2>
            <p className="text-violet-400 font-mono text-sm mb-3">
              @{profile.login}
            </p>

            {profile.bio && (
              <p className="text-slate-300 text-sm mb-4 max-w-lg leading-relaxed">
                {profile.bio}
              </p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-slate-400 mb-6">
              {profile.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="text-violet-400" />
                  {profile.location}
                </span>
              )}
              {profile.company && (
                <span className="flex items-center gap-1">
                  <Building size={12} className="text-blue-400" />
                  {profile.company}
                </span>
              )}
              {blogUrl && (
                <a
                  href={blogUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:text-violet-400 transition-colors"
                >
                  <Link size={12} />
                  {profile.blog}
                </a>
              )}
              {profile.twitter_username && (
                <a
                  href={`https://twitter.com/${profile.twitter_username}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:text-blue-400 transition-colors"
                >
                  <Twitter size={12} />@{profile.twitter_username}
                </a>
              )}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            <StatBox
              icon={BookOpen}
              label="Repos"
              value={profile.public_repos}
              color="text-violet-400"
            />
            <StatBox
              icon={Users}
              label="Followers"
              value={profile.followers}
              color="text-blue-400"
            />
            <StatBox
              icon={Users}
              label="Following"
              value={profile.following}
              color="text-cyan-400"
            />
            <StatBox
              icon={Star}
              label="Stars"
              value={totalStars}
              color="text-yellow-400"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
