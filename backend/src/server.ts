import "dotenv/config";
import axios from "axios";
import express, { type ErrorRequestHandler } from "express";
import githubRoutes from "./modules/github/github.routes.js";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());
app.use("/api/github", githubRoutes);

app.use(((error, _req, res, _next) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    if (status === 404) {
      res.status(404).json({ error: "GitHub resource not found." });
      return;
    }
    if (status === 401) {
      res.status(502).json({ error: "GitHub rejected the configured token." });
      return;
    }
    if (status === 403 && error.response?.headers["x-ratelimit-remaining"] === "0") {
      res.status(429).json({ error: "GitHub API rate limit exceeded." });
      return;
    }

    console.error("GitHub API request failed.", {
      status,
      message: error.message,
    });
    res.status(502).json({ error: "GitHub API request failed." });
    return;
  }

  if (error instanceof Error && error.message === "GITHUB_TOKEN is not configured on the backend.") {
    res.status(503).json({ error: error.message });
    return;
  }

  if (error instanceof Error && "issues" in error) {
    res.status(400).json({ error: "Invalid request parameters." });
    return;
  }

  console.error("Request failed.", error);
  res.status(500).json({ error: "Internal server error." });
}) satisfies ErrorRequestHandler);

app.listen(port, () => {
  console.log(`Backend listening on port ${port}.`);
});
