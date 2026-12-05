import { Elysia } from "elysia";
import { send, agentSendRequestSchema } from "./agent";

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .post(
    "/chat",
    async ({ body }) => {
      return await send(body);
    },
    {
      body: agentSendRequestSchema,
    },
  )
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
