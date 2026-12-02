import { Elysia } from "elysia";
import { client } from "./openrouter";

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .post("/chat", async () => {
    const completion = await client.chat.send({
      chatRequest: {
        model: "~deepseek/deepseek-flash-latest",
        messages: [
          {
            role: "user",
            content: "What's the capital of France?",
          },
        ],
      },
    });
    if (completion instanceof ReadableStream) {
      throw new Error("Unexpected streaming response");
    }
    return completion.choices[0].message.content;
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
