import { githubApi, getGitHubHeaders } from "../../config/github.js";

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  html_url: string;
  description: string | null;
  default_branch: string;
  updated_at: string;
}

export interface GitHubContent {
  type: "file" | "dir" | "symlink" | "submodule";
  name: string;
  path: string;
  sha: string;
  size: number;
  html_url: string;
  download_url: string | null;
  content?: string;
  encoding?: string;
}

export async function listRepositories(page: number, perPage: number) {
  const response = await githubApi.get<GitHubRepository[]>("/user/repos", {
    headers: getGitHubHeaders(),
    params: {
      affiliation: "owner,collaborator,organization",
      page,
      per_page: perPage,
      sort: "updated",
    },
  });
  return response.data;
}

export async function getRepository(owner: string, repo: string) {
  const response = await githubApi.get<GitHubRepository>(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    { headers: getGitHubHeaders() },
  );
  return response.data;
}

export async function getRepositoryContents(
  owner: string,
  repo: string,
  path: string,
  ref?: string,
) {
  const encodedPath = path
    ? `/${path.split("/").map(encodeURIComponent).join("/")}`
    : "";
  const response = await githubApi.get<GitHubContent | GitHubContent[]>(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents${encodedPath}`,
    {
      headers: getGitHubHeaders(),
      params: ref ? { ref } : undefined,
    },
  );
  return response.data;
}
