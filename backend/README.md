# Backend

## GitHub API

The backend uses a server-side personal access token to access the GitHub account
associated with that token. Create a local `.env` from `.env.example` and set
`GITHUB_TOKEN`; do not commit `.env` or expose the token in frontend code. Grant
the token only the repository permissions needed by the integration, including
read access to repository metadata and contents.

Run the API with `npm run dev`. The GitHub endpoints are:

- `GET /api/github/repositories?page=1&per_page=30` — list repositories visible
  to the configured account, sorted by most recently updated.
- `GET /api/github/repositories/:owner/:repo` — read repository metadata.
- `GET /api/github/repositories/:owner/:repo/contents?path=src&ref=main` — list
  a directory or read a file in a repository. Omit `path` for the root.

The repository list is capped at 100 items per page. This API uses one backend
configured GitHub account; end-user OAuth and per-user token storage are not
implemented.

The database connection helper is available in `src/config/database.ts` and
requires `MONGODB_URI`. The server does not connect to MongoDB until database
backed features are added.
