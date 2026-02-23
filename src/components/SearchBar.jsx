import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch }) {
  // Tracks what the user is currently typing
  const [input, setInput] = useState("");

  // Tracks whether the input box is focused (for the glow effect)
  const [focused, setFocused] = useState(false);

  function handleSubmit(e) {
    // Prevents the page from refreshing (default form behavior)
    e.preventDefault();

    // .trim() removes accidental spaces. Only search if something was typed.
    const cleaned = input.trim();
    if (cleaned) {
      onSearch(cleaned);
    }
  }

  return (
    <motion.div
      // Fades and slides up when the component first appears
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex justify-center mb-12"
    >
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 w-full max-w-xl"
      >
        {/* Input wrapper — glows purple when focused */}
        <div
          className={`
            flex-1 flex items-center gap-3 px-5 py-3 rounded-2xl border
            bg-white/5 backdrop-blur-sm transition-all duration-300
            ${
              focused
                ? "border-violet-500 shadow-[0_0_25px_rgba(124,58,237,0.5)]"
                : "border-white/10 hover:border-white/20"
            }
          `}
        >
          {/* Search icon — changes color based on focus */}
          <Search
            size={18}
            className={`transition-colors duration-300 ${
              focused ? "text-violet-400" : "text-slate-500"
            }`}
          />

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Enter a GitHub username..."
            className="flex-1 bg-transparent outline-none text-white placeholder-slate-500 text-sm"
          />
        </div>

        {/* Search Button */}
        <motion.button
          type="submit"
          // Scale down slightly on click for a satisfying "press" feel
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          className="
            px-6 py-3 rounded-2xl font-semibold text-sm text-white
            bg-gradient-to-r from-violet-600 to-blue-600
            hover:from-violet-500 hover:to-blue-500
            shadow-[0_0_20px_rgba(124,58,237,0.4)]
            hover:shadow-[0_0_30px_rgba(124,58,237,0.7)]
            transition-all duration-300
          "
        >
          Search
        </motion.button>
      </form>
    </motion.div>
  );
}
