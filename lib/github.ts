import { Octokit } from "octokit";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const username = process.env.GITHUB_USERNAME || "cdJohnEl";

export interface GitHubEvent {
  id: string;
  type: string;
  repo: string;
  action: string;
  createdAt: string;
  details?: string;
}

export interface GitHubCommit {
  sha: string;
  message: string;
  repo: string;
  date: string;
  url: string;
}

export async function getLatestEvents(limit: number = 5): Promise<GitHubEvent[]> {
  try {
    const { data } = await octokit.rest.activity.listPublicEventsForUser({
      username,
      per_page: limit,
    });

    return data.map((event: any) => {
      let action = "";
      let details = "";

      switch (event.type) {
        case "PushEvent":
          const commits = event.payload?.commits || [];
          action = `pushed ${commits.length} commit(s)`;
          details = commits[0]?.message || "";
          break;
        case "CreateEvent":
          action = `created ${event.payload?.ref_type} ${event.payload?.ref || ""}`;
          break;
        case "PullRequestEvent":
          action = `${event.payload?.action} pull request`;
          details = event.payload?.pull_request?.title || "";
          break;
        case "IssuesEvent":
          action = `${event.payload?.action} issue`;
          details = event.payload?.issue?.title || "";
          break;
        case "WatchEvent":
          action = "starred repository";
          break;
        case "ForkEvent":
          action = "forked repository";
          break;
        case "IssueCommentEvent":
          action = "commented on issue";
          details = event.payload?.comment?.body?.substring(0, 100) || "";
          break;
        default:
          action = event.type?.replace("Event", "").toLowerCase() || "activity";
      }

      return {
        id: event.id,
        type: event.type,
        repo: event.repo?.name || "unknown",
        action,
        createdAt: event.created_at,
        details,
      };
    });
  } catch (error) {
    console.error("Error fetching GitHub events:", error);
    return [];
  }
}

export async function getLatestCommits(limit: number = 5): Promise<GitHubCommit[]> {
  try {
    // First, get the user's repos
    const { data: repos } = await octokit.rest.repos.listForUser({
      username,
      sort: "pushed",
      per_page: 10,
    });

    const allCommits: GitHubCommit[] = [];

    // Fetch recent commits from the most recently updated repos
    for (const repo of repos.slice(0, 5)) {
      try {
        const { data: commits } = await octokit.rest.repos.listCommits({
          owner: username,
          repo: repo.name,
          per_page: 3,
        });

        for (const commit of commits) {
          allCommits.push({
            sha: commit.sha.substring(0, 7),
            message: commit.commit.message.split("\n")[0],
            repo: repo.name,
            date: commit.commit.author?.date || "",
            url: commit.html_url,
          });
        }
      } catch {
        // Skip repos with no commits or access issues
        continue;
      }
    }

    // Sort by date and return the most recent
    return allCommits
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  } catch (error) {
    console.error("Error fetching commits:", error);
    return [];
  }
}

export async function getGitHubContext(): Promise<string> {
  const [events, commits] = await Promise.all([
    getLatestEvents(5),
    getLatestCommits(5),
  ]);

  let context = "## Recent GitHub Activity\n\n";

  if (events.length > 0) {
    context += "### Latest Events:\n";
    events.forEach((event, i) => {
      const timeAgo = getTimeAgo(event.createdAt);
      context += `${i + 1}. ${event.action} on ${event.repo} (${timeAgo})`;
      if (event.details) {
        context += ` - "${event.details}"`;
      }
      context += "\n";
    });
  }

  if (commits.length > 0) {
    context += "\n### Latest Commits:\n";
    commits.forEach((commit, i) => {
      const timeAgo = getTimeAgo(commit.date);
      context += `${i + 1}. [${commit.sha}] ${commit.message} in ${commit.repo} (${timeAgo})\n`;
    });
  }

  if (events.length === 0 && commits.length === 0) {
    context += "No recent public activity found.\n";
  }

  return context;
}

function getTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}
