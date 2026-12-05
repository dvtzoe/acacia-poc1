export class AgentError extends Error {
  constructor(
    readonly status: number,
    readonly codename: string,
    message: string,
  ) {
    super(message);
  }
}
