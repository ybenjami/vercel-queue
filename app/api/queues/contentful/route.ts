import { handleCallback } from "@vercel/queue";

export const POST = handleCallback(async (message, metadata) => {
  // Your processing logic
  console.log("Processing message with metadata:", metadata);
  console.log("Message content:", message);

  if (metadata.deliveryCount === 1) {
    throw new Error("Delivery count is less than 1");
  }

  if (metadata.deliveryCount > 1) {
    // Handle redelivery logic here, e.g., logging or compensating actions
    console.log("Logic Here would happen", metadata.deliveryCount);
  }
});
