"use client";

import { useEffect, useMemo, useState } from "react";
import {
  fetchGithubProfile,
  fetchGithubRepos,
  summarizeRepos,
  type GithubProfile,
} from "@/services/github";
import type { GithubRepo } from "@/types/portfolio";

export function useGithub(username: string) {
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadGithub() {
      try {
        const [profileData, repoData] = await Promise.all([
          fetchGithubProfile(username),
          fetchGithubRepos(username),
        ]);

        if (mounted) {
          setProfile(profileData);
          setRepos(repoData);
        }
      } catch {
        if (mounted) {
          setProfile(null);
          setRepos([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadGithub();
    return () => {
      mounted = false;
    };
  }, [username]);

  const summary = useMemo(() => summarizeRepos(repos), [repos]);

  return { profile, repos, summary, loading };
}
