import { Svix } from "svix";

/* Load SVIX_API_KEY from .env for local runs; real env vars take precedence. */
try {
  process.loadEnvFile(new URL("../.env", import.meta.url));
} catch {
  /* no .env file: use the process environment */
}

export const EVENT_TYPES = [
  "lonora.test",
  "chat.message.sent",
  "approval.resolved",
  "beta.invite.requested",
];

export function getSvixClient() {
  const key = process.env.SVIX_API_KEY;
  if (!key) {
    throw new Error("SVIX_API_KEY is not set. Copy .env.example to .env and add your Svix API key.");
  }
  return new Svix(key);
}

/**
 * Send a Lonora key event to all of a customer's Svix endpoints.
 * Svix signs each delivery to the Standard Webhooks spec and handles retries and logs.
 */
export async function sendWebhook({ customer = "lonora-demo", eventType, payload = {}, eventId } = {}) {
  if (!EVENT_TYPES.includes(eventType)) {
    throw new Error("Unknown event type: " + eventType);
  }
  const svix = getSvixClient();
  const app = await svix.application.getOrCreate({
    name: "Lonora - " + customer,
    uid: customer,
  });
  const message = await svix.message.create(app.id, {
    eventType,
    payload: { type: eventType, ...payload },
    ...(eventId ? { eventId } : {}),
  });
  return { appId: app.id, messageId: message.id };
}
