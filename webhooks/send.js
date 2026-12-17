import { sendWebhook } from "./svix.js";

const [eventType = "lonora.test", customer = "lonora-demo"] = process.argv.slice(2);

try {
  const result = await sendWebhook({
    customer,
    eventType,
    payload: {
      message: "Lonora webhooks are connected",
      sentAt: new Date().toISOString(),
    },
  });
  console.log(JSON.stringify({ ok: true, eventType, customer, ...result }));
} catch (err) {
  console.error(JSON.stringify({ ok: false, error: err.message }));
  process.exitCode = 1;
}
