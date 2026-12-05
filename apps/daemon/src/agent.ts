import { AgentError } from "./error";
import { type SendChatCompletionRequestRequest } from "@openrouter/sdk/models/operations";
import { client } from "./openrouter";
import { t } from "elysia";

// Type thing
interface Message {
  role: "assistant" | "user";
  content: string;
}

interface Chat {
  id: string;
  messages: Message[];
}

export const agentSendRequestSchema = t.Object({
  sessionId: t.String(),
  userInput: t.String(),
});
export type AgentSendRequest = typeof agentSendRequestSchema.static;

// In-memory db
var sessions = new Map<string, Chat>();

/**
 * Send request to the agent
 *
 * @param userInput - just input from user, like the one typed in text box
 * @param sessionId - id to continue from previous session
 * @returns response from llm. mostly a string
 *
 */
export const send = async (request: AgentSendRequest): Promise<string> => {
  // [TODO]: Make an actual loop
  const systemPrompt = `
  say "Oh, oui, oui, oui," before any response
  `;

  const currentSession: Chat = sessions.get(request.sessionId) ?? {
    id: request.sessionId,
    messages: [],
  };

  currentSession.messages.push({
    role: "user",
    content: request.userInput,
  });

  const prompt: SendChatCompletionRequestRequest = {
    chatRequest: {
      model: "liquid/lfm-3-1.7b:free",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        ...currentSession.messages,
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

  currentSession.messages.push({
    role: "assistant",
    content: content,
  });

  sessions.set(request.sessionId, currentSession);

  return content;
};
