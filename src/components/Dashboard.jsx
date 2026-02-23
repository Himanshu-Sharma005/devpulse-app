import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import useGitHub from "../hooks/useGitHub";
import ProfileCard from "./ProfileCard";
import LanguageChart from "./LanguageChart";
import RepoCards from "./RepoCards";
import StatsBar from "./StatsBar";

export default function Dashboard({ username }) {
  const { profile, repos, loading, error } = useGitHub(username);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4">
        <div className="w-16 h-16 rounded-full border-4 border-violet-500/20 border-t-violet-500 animate-spin" />
        <p className="text-slate-400 text-sm animate-pulse">
          Fetching {username}'s GitHub data...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 max-w-md mx-auto mt-12 px-5 py-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400"
      >
        <AlertCircle size={20} className="shrink-0" />
        <p className="text-sm">{error}</p>
      </motion.div>
    );
  }

  if (!profile) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 pb-16"
    >
      <ProfileCard profile={profile} repos={repos} />
      <StatsBar profile={profile} repos={repos} />
      <LanguageChart repos={repos} />
      <RepoCards repos={repos} />
    </motion.div>
  );
}
