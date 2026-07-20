import { NextResponse } from "next/server";

export const revalidate = 3600;

interface Repo {
  language: string | null;
  stargazers_count: number;
  description: string | null;
  html_url: string;
  name: string;
  fork: boolean;
}

const GITHUB_HEADERS: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

export async function GET() {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/mazyaa", { headers: GITHUB_HEADERS }),
      fetch("https://api.github.com/users/mazyaa/repos?sort=updated&per_page=100", {
        headers: GITHUB_HEADERS,
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      // Log status + body biar keliatan penyebab aslinya di terminal server
      const userBody = await userRes.text().catch(() => "");
      const reposBody = await reposRes.text().catch(() => "");
      console.error("[GitHub API] userRes:", userRes.status, userBody);
      console.error("[GitHub API] reposRes:", reposRes.status, reposBody);

      return NextResponse.json(
        {
          error: "GitHub API error",
          userStatus: userRes.status,
          reposStatus: reposRes.status,
        },
        { status: 502 }
      );
    }

    const user = await userRes.json();
    const repos: Repo[] = await reposRes.json();

    const nonForkRepos = repos.filter((r) => !r.fork);

    const langMap: Record<string, number> = {};
    for (const repo of nonForkRepos) {
      if (repo.language) {
        langMap[repo.language] = (langMap[repo.language] || 0) + 1;
      }
    }

    const totalBytes = Object.values(langMap).reduce((a, b) => a + b, 0);
    const languages = Object.entries(langMap)
      .map(([name, count]) => ({
        name,
        percentage: totalBytes > 0 ? Math.round((count / totalBytes) * 100) : 0,
      }))
      .sort((a, b) => b.percentage - a.percentage);

    const topRepos = repos
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        html_url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
      }));

    return NextResponse.json({
      user: {
        login: user.login,
        name: user.name,
        avatar_url: user.avatar_url,
        html_url: user.html_url,
        public_repos: user.public_repos,
        followers: user.followers,
        following: user.following,
        bio: user.bio,
      },
      languages,
      topRepos,
    });
  } catch (err) {
    console.error("[GitHub API] Unexpected error:", err);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 502 });
  }
}