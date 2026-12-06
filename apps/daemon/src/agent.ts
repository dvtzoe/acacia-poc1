import { generateText, chat, type Message } from "xsai";
import { t } from "elysia";

// Type thing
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
// [TODO]: make actual db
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

  // [TODO]: make user customizable prompt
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

  // [TODO]: user provided api key and base url
  // [TODO]: selectable model
  const model = chat({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1/",
    model: "liquid/lfm-3-1.7b:free",
  });

  // [TODO]: make an actual Logging system
  // const completion = await client.chat.send(prompt);
  const completion = await generateText(model, {
    input: currentSession.messages,
    instructions: systemPrompt,
  });

  const content = completion.text;

  currentSession.messages.push({
    role: "assistant",
    content: content,
  });

  sessions.set(request.sessionId, currentSession);

  return content;
};
