import { NextResponse } from "next/server";
import { ContributionDay, GithubRepoSummary, GithubTelemetryResponse } from "@/types/portfolio";
import { SOCIAL_LINKS } from "@/data/social";

const GITHUB_USERNAME = "Shivraj1712";

function parseContributions(html: string): ContributionDay[] {
  const results: ContributionDay[] = [];
  const primaryRegex = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g;
  const secondaryRegex = /data-level="(\d)"[^>]*data-date="(\d{4}-\d{2}-\d{2})"/g;

  let match: RegExpExecArray | null;
  while ((match = primaryRegex.exec(html)) !== null) {
    results.push({
      date: match[1],
      level: parseInt(match[2], 10),
    });
  }

  if (results.length === 0) {
    while ((match = secondaryRegex.exec(html)) !== null) {
      results.push({
        date: match[2],
        level: parseInt(match[1], 10),
      });
    }
  }

  results.sort((a, b) => a.date.localeCompare(b.date));
  return results;
}

export async function GET() {
  const fetchedAt = new Date().toISOString();

  try {
    const [contribRes, userRes, reposRes] = await Promise.all([
      fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
        next: { revalidate: 3600 },
        headers: { "User-Agent": "Portfolio-Telemetry-Server" },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        next: { revalidate: 3600 },
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "Portfolio-Telemetry-Server",
        },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=8`,
        {
          next: { revalidate: 3600 },
          headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": "Portfolio-Telemetry-Server",
          },
        }
      ),
    ]);

    let contributions: ContributionDay[] = [];
    if (contribRes.ok) {
      const html = await contribRes.text();
      contributions = parseContributions(html);
    }

    let publicRepos: number | undefined;
    let followers: number | undefined;
    let following: number | undefined;
    if (userRes.ok) {
      const userJson = (await userRes.json()) as {
        public_repos?: number;
        followers?: number;
        following?: number;
      };
      publicRepos = userJson.public_repos;
      followers = userJson.followers;
      following = userJson.following;
    }

    let recentRepos: GithubRepoSummary[] = [];
    if (reposRes.ok) {
      const reposJson = (await reposRes.json()) as Array<{
        name: string;
        description: string | null;
        html_url: string;
        language: string | null;
        pushed_at: string;
        stargazers_count: number;
        fork?: boolean;
      }>;
      recentRepos = reposJson
        .filter((repo) => !repo.fork && repo.name !== GITHUB_USERNAME)
        .slice(0, 6)
        .map((repo) => ({
          name: repo.name,
          description: repo.description,
          url: repo.html_url,
          language: repo.language,
          pushedAt: repo.pushed_at,
          stars: repo.stargazers_count,
        }));
    }

    const activeDaysCount =
      contributions.length > 0
        ? contributions.filter((day) => day.level > 0).length
        : undefined;

    const available =
      contributions.length > 0 ||
      typeof publicRepos === "number" ||
      recentRepos.length > 0;

    const payload: GithubTelemetryResponse = {
      available,
      username: GITHUB_USERNAME,
      profileUrl: SOCIAL_LINKS.github,
      publicRepos,
      followers,
      following,
      contributions,
      activeDaysCount,
      recentRepos,
      fetchedAt,
    };

    return NextResponse.json(payload);
  } catch {
    const fallback: GithubTelemetryResponse = {
      available: false,
      username: GITHUB_USERNAME,
      profileUrl: SOCIAL_LINKS.github,
      contributions: [],
      recentRepos: [],
      fetchedAt,
    };
    return NextResponse.json(fallback, { status: 200 });
  }
}
