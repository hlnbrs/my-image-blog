import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { bureaux37080 } from "../lib/off-market/37080";
import { createOffMarketResponse } from "../lib/off-market/presentation";

export const Route = createFileRoute("/off-market/37080")({
  server: {
    handlers: {
      GET: ({ request }) => createOffMarketResponse(bureaux37080, new URL(request.url).origin),
    },
  },
});