import { useState, useEffect } from "react";

// A custom hook is just a function that uses React hooks inside it.
// By convention, it must start with "use".
// This one handles ALL our GitHub API calls in one place.

export default function useGitHub(username) {
  const [profile, setProfile] = useState(null); // user's basic info
  const [repos, setRepos] = useState([]); // user's repositories
  const [loading, setLoading] = useState(false); // are we fetching right now?
  const [error, setError] = useState(null); // any error message

  useEffect(() => {
    // If no username yet, do nothing
    if (!username) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setProfile(null);
      setRepos([]);

      // Add auth header if token exists — raises limit from 60 to 5000 req/hour
      const headers = {};
      if (import.meta.env.VITE_GITHUB_TOKEN) {
        headers["Authorization"] = "token " + import.meta.env.VITE_GITHUB_TOKEN;
      }

      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/" + username, { headers }),
          fetch(
            "https://api.github.com/users/" +
              username +
              "/repos?per_page=100&sort=stars",
            { headers },
          ),
        ]);

        // GitHub returns 404 if the user doesn't exist
        if (!profileRes.ok) {
          if (profileRes.status === 404) {
            throw new Error(`User "${username}" not found on GitHub.`);
          }
          // 403 means we've hit the rate limit (60 requests/hour for unauthenticated)
          if (profileRes.status === 403) {
            throw new Error(
              "GitHub API rate limit reached. Try again in a few minutes.",
            );
          }
          throw new Error("Something went wrong. Please try again.");
        }

        // .json() parses the response body from raw text into a JS object
        const profileData = await profileRes.json();
        const reposData = await reposRes.json();

        setProfile(profileData);
        setRepos(reposData);
      } catch (err) {
        // err.message is whatever string we passed to new Error() above
        setError(err.message);
      } finally {
        // This runs whether fetch succeeded or failed
        setLoading(false);
      }
    };

    fetchData();
  }, [username]); // Re-runs every time username changes

  return { profile, repos, loading, error };
}
