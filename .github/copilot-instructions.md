# Copilot Instructions

## Project Guidelines
- Prefers technologies: TypeScript, ASP.NET Core, Angular, and Docker for chat app projects.
- Prefers SQLite database for chat app projects.
- "Use `SignalR` (ASP.NET Core) for realtime messaging; keep hub methods small and validate inputs."
- "Authenticate users with OAuth 2.0 (Authorization Code + PKCE for SPAs); validate tokens server-side."
- "Persist chat history to SQLite for local/dev; use migrations with `EF Core` and a `Messages` table."
- "During development, run the Angular frontend with `ng serve` and backend with `dotnet run` for faster feedback."
- "Use `@microsoft/signalr` on the client and enable `withAutomaticReconnect()` for resilient connections."
- "Docker: multi-stage builds — build Angular, `dotnet publish`, copy frontend `dist/` into `wwwroot` for production."
- "Follow .editorconfig and prefer `async`/`await` for IO; add XML docs for public APIs."
- "Write unit tests for hubs and services; add integration tests that run against a SQLite in-memory provider."
- "CI: build both client and server, run tests, and produce Docker images tagged with `$(Build.BuildId)`."
- "Security: enable HTTPS, enable CORS only for allowed origins, and never log access tokens or secrets."
- "PRs: include a short description, list of changes, and testing steps; keep changes scoped to a single concern."

## Short plan to start a server chat app:

# 1. Use ASP.NET Core SignalR for realtime messaging; keep hub methods small and validate inputs.
# 2. Authentication: implement OAuth 2.0 (Authorization Code + PKCE for the Angular SPA); validate and authorize tokens server-side.
# 3. Persistence: use EF Core with SQLite for local/dev persistence and migrations for the `Messages` table; support switching to a production DB later.
# 4. Client (Angular + TypeScript): use `@microsoft/signalr` with `withAutomaticReconnect()`, handle UI and state, and use Authorization headers / token renewal.
# 5. Dev workflow: run `ng serve` for frontend and `dotnet run` for backend; enable CORS for allowed origins only.
# 6. Docker: multi-stage builds — build Angular, `dotnet publish`, copy `dist/` into `wwwroot`, produce small runtime image; add Docker Compose for local dev.
# 7. Scale & infra: add Redis backplane for SignalR when needed; secure secrets and enable HTTPS.
# 8. Testing & CI: unit tests for hubs/services, integration tests using EF 