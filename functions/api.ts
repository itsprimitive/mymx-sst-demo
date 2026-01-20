import type { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { handleWebhook, EmailReceivedEvent } from 'mymx';
import { Resource } from "sst";

export const handler: APIGatewayProxyHandlerV2 = async (event) => {
  const mymxWebhookEvent: EmailReceivedEvent = handleWebhook({
    body: event.body ?? "",
    headers: event.headers,
    secret: Resource.MymxWebhookSecret.value,
  });

  console.log("Received email event subject", mymxWebhookEvent.email.headers.subject);

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: "Hello from SST!, the subject in the email was: " + mymxWebhookEvent.email.headers.subject,
      path: event.rawPath,
      timestamp: new Date().toISOString(),
    }),
  };
};
