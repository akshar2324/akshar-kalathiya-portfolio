import type { GithubRepo } from "@/types/portfolio";

export type GithubProfile = {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

export async function fetchGithubProfile(username: string) {
  const response = await fetch(`https://api.github.com/users/${username}`, {
    headers: { Accept: "application/vnd.github+json" },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("GitHub profile unavailable");
  }

  return (await response.json()) as GithubProfile;
}

export async function fetchGithubRepos(username: string) {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`,
    { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } },
  );

  if (!response.ok) {
    throw new Error("GitHub repositories unavailable");
  }

  return (await response.json()) as GithubRepo[];
}

export function summarizeRepos(repos: GithubRepo[]) {
  const stars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const languages = Array.from(
    new Set(repos.map((repo) => repo.language).filter(Boolean) as string[]),
  ).slice(0, 8);

  return {
    stars,
    languages,
    recent: repos.slice(0, 6),
  };
}
