"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Users, BookOpen } from "lucide-react";
import Image from "next/image";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-32 w-full animate-pulse rounded-lg bg-muted" />
    ),
  }
);

interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

interface Lang {
  name: string;
  percentage: number;
}

interface GitHubData {
  user: GitHubUser;
  languages: Lang[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  PHP: "#777BB4",
  CSS: "#563D7C",
  HTML: "#E34F26",
  Blade: "#F53E2E",
  Python: "#3572A5",
  Shell: "#89E051",
};

export function GitHubStats() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => r.json())
      .then((d) => {
        if (d.error) throw new Error(d.error);
        setData(d);
      })
      .catch(() => setError(true));
  }, []);

  if (error) return null;

  return (
    <div className="py-16">
      <Container>
        <SectionHeading
          eyebrow="GitHub"
          title="Open Source Activity"
          description="A snapshot of my GitHub profile and contributions."
        />

        {!data ? (
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="h-6 w-48 animate-pulse rounded bg-muted" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-xl bg-muted" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="mx-auto mb-10 max-w-4xl">
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <a
                  href={data.user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                >
                  <Image
                    src={data.user.avatar_url}
                    alt={data.user.name}
                    width={150}
                    height={150}
                    className="size-20 rounded-full border-2 border-border sm:size-24"
                  />
                </a>
                <div className="text-center sm:text-left">
                  <a
                    href={data.user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-lg font-bold hover:text-amber-500 transition-colors"
                  >
                    {data.user.name}
                  </a>
                  {data.user.bio && (
                    <p className="mt-1 text-sm text-muted-foreground">{data.user.bio}</p>
                  )}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <StatCard icon={<BookOpen size={16} />} value={data.user.public_repos} label="Repositories" />
                <StatCard icon={<Users size={16} />} value={data.user.followers} label="Followers" />
                <StatCard icon={<Users size={16} />} value={data.user.following} label="Following" />
              </div>
            </div>

            <div className="mx-auto mb-10 max-w-4xl">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Top Languages
              </h3>
              <div className="flex h-3 overflow-hidden rounded-full bg-muted">
                {data.languages.slice(0, 6).map((lang) => (
                  <div
                    key={lang.name}
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: LANGUAGE_COLORS[lang.name] || "#888",
                    }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                {data.languages.slice(0, 6).map((lang) => (
                  <span key={lang.name} className="inline-flex items-center gap-1.5">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: LANGUAGE_COLORS[lang.name] || "#888" }}
                    />
                    {lang.name} {lang.percentage}%
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Contribution Calendar */}
        <div className="mx-auto max-w-4xl">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Contribution Graph
          </h3>
          <div className="overflow-x-auto pb-2">
            <GitHubCalendar
              username="mazyaa"
              theme={{
                light: ["#f0f0f0", "#fef3c7", "#fcd34d", "#f59e0b", "#b45309"],
                dark: ["#1c1917", "#422006", "#78350f", "#a16207", "#eab308"],
              }}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 text-center">
      <div className="mx-auto mb-1 flex items-center justify-center text-amber-500">
        {icon}
      </div>
      <span className="block text-xl font-extrabold tracking-tight">{value}</span>
      <span className="block text-xs text-muted-foreground">{label}</span>
    </div>
  );
}