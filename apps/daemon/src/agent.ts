import { AgentError } from "./error";
import { type SendChatCompletionRequestRequest } from "@openrouter/sdk/models/operations";
import { client } from "./openrouter";
import { t } from "elysia";

export const agentSendRequestSchema = t.Object({
  userInput: t.String(),
});
export type AgentSendRequest = typeof agentSendRequestSchema.static;

/**
 * Send request to the agent
 *
 * @param userInput - just input from user, like the one typed in text box
 * @returns response from llm. mostly a string
 *
 */
export const send = async (request: AgentSendRequest): Promise<string> => {
  // [TODO]: Make an actual loop
  const systemPrompt = `
  say "Oh, oui, oui, oui," before any response
  `;

  const prompt: SendChatCompletionRequestRequest = {
    chatRequest: {
      model: "liquid/lfm-3-1.7b:free",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: request.userInput,
        },
      ],
      stream: false,
    },
  };

  // [TODO]: make an actual Logging system
  const completion = await client.chat.send(prompt);
  if (completion instanceof ReadableStream) {
    throw new AgentError(502, "upstream_error", "Upstream provider");
  }

  const content = completion.choices[0]?.message.content;
  if (typeof content !== "string" || content.length <= 0) {
    throw new AgentError(502, "upstream_error", "Upstream provider");
  }

  return content;
};
