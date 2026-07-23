import type { IconType } from "react-icons";

export type Project = {
  title: string;
  category: "AI" | "Android" | "Embedded" | "Backend" | "Tools";
  description: string;
  features: string[];
  tech: string[];
  repo?: string;
  demo?: string;
  image: string;
};

export type SkillGroup = {
  name: string;
  icon: IconType;
  skills: string[];
};

export type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
};
