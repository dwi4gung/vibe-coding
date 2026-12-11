import { Elysia } from "elysia";
import { env } from "./config/env";
import { healthRoutes } from "./routes/health";
import { usersRoute } from "./routes/users-route";

export const app = new Elysia()
  .onError(({ code, error, set }) => {
    const message =
      error instanceof Error ? error.message : "Internal server error";

    if (code === "NOT_FOUND") {
      set.status = 404;
      return { error: "Not Found", message };
    }

    if (code === "VALIDATION") {
      set.status = 400;
      return { error: "Validation Error", message };
    }

    set.status = 500;
    return { error: "Internal Server Error", message };
  })
  .get("/", () => ({
    name: "vibe-coding-api",
    status: "running",
    environment: env.NODE_ENV,
  }))
  .use(healthRoutes)
  .use(usersRoute);

if (import.meta.main) {
  app.listen(env.PORT);
  console.log(
    `Server running at http://${app.server?.hostname}:${app.server?.port}`
  );
}

export type App = typeof app;
