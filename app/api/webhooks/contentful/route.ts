import { send } from "@vercel/queue";

export async function POST(request: Request) {
  const secret = request.headers.get("x-contentful-webhook-secret");
  const topic = request.headers.get("x-contentful-topic");
  const topicName = "contentful-events";

  if (secret !== process.env.CONTENTFUL_WEBHOOK_SECRET) {
    return new Response("Invalid webhook secret", { status: 401 });
  }

  if (topic !== "ContentManagement.Entry.publish") {
    return new Response("Invalid webhook topic", { status: 400 });
  }

  const body = await request.json();

  if (!body.sys?.id) {
    return new Response("Missing Entry ID", { status: 400 });
  }

  console.log("Webhook secret validated, correlation ID:", body.sys?.id);

  if (body.sys?.type === "Entry" && body.sys?.contentType?.sys?.id === "faq") {
    // Handle FAQ entry webhook
    console.log("Received an FAQ entry webhook");
    try {
      const { messageId } = await send(topicName, body);
      console.log(
        "Successfully enqueued FAQ entry with message ID:",
        messageId,
      );
    } catch (error) {
      return new Response("Failed to enqueue FAQ entry", { status: 500 });
    }
    return new Response(
      "Successfully queued FAQ entry with ID " + body.sys?.id,
      { status: 202 },
    );
  }
  //Temporary response for non-FAQ entries
  return new Response("No Error Occured but no FAQ entry was queued", {
    status: 200,
  });
}
