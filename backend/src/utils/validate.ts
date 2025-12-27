export function validateMessage(message: string) {
  if (!message || message.trim().length === 0) {
    throw new Error("Message cannot be empty");
  }

  if (message.length > 1000) {
    throw new Error("Message too long");
  }
}
