import { featured, site } from "@/content/site";

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  homepage: string | null;
  pushedAt: string;
};

const EXCLUDE = new Set([
  site.githubUser, // profile repo, if any
  `${site.githubUser}.github.io`,
  "git-commands",
  "docs",
]);

type ApiRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  fork: boolean;
  private: boolean;
  archived: boolean;
};

/** Fetch public, non-fork repos at build time. Returns [] on any failure so the build never breaks. */
async function fetchRepos(): Promise<Repo[]> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(
      `https://api.github.com/users/${site.githubUser}/repos?per_page=100&type=owner&sort=pushed`,
      { headers },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as ApiRepo[];
    return data
      .filter((r) => !r.fork && !r.private && !r.archived)
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        url: r.html_url,
        homepage: r.homepage || null,
        pushedAt: r.pushed_at,
      }));
  } catch {
    return [];
  }
}

export async function getRepoData() {
  const all = await fetchRepos();
  const byName = new Map(all.map((r) => [r.name, r]));
  const featuredNames = new Set(featured.map((f) => f.repo));
  const more = all.filter((r) => !featuredNames.has(r.name) && !EXCLUDE.has(r.name) && r.description);
  return { byName, more };
}
