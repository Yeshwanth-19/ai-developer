import { Router } from "express";
import { z } from "zod";
import {
  getRepository,
  getRepositoryContents,
  listRepositories,
} from "./github.service.js";

const router = Router();

const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  per_page: z.coerce.number().int().min(1).max(100).default(30),
});

const repositoryParamsSchema = z.object({
  owner: z.string().min(1),
  repo: z.string().min(1),
});

router.get("/repositories", async (req, res) => {
  const { page, per_page: perPage } = paginationSchema.parse(req.query);
  res.json(await listRepositories(page, perPage));
});

router.get("/repositories/:owner/:repo", async (req, res) => {
  const { owner, repo } = repositoryParamsSchema.parse(req.params);
  res.json(await getRepository(owner, repo));
});

router.get("/repositories/:owner/:repo/contents", async (req, res) => {
  const { owner, repo } = repositoryParamsSchema.parse(req.params);
  const query = z
    .object({
      path: z.string().default(""),
      ref: z.string().optional(),
    })
    .parse(req.query);

  res.json(
    await getRepositoryContents(owner, repo, query.path, query.ref),
  );
});

export default router;
