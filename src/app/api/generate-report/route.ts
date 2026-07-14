import { NextRequest } from "next/server";
import { runAgentPipeline, OnEvent } from "@/lib/agent/orchestrator";
import type { ReportConfig, SSEEvent } from "@/lib/types";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const config = body.config as ReportConfig;

  if (!config) {
    return new Response(JSON.stringify({ error: "Missing config" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // SSE response
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const onEvent: OnEvent = (event: SSEEvent) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      };

      runAgentPipeline(config, onEvent)
        .then((report) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "report_complete", reportId: report.id })}\n\n`));
          controller.close();
        })
        .catch((err) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "report_error", error: String(err) })}\n\n`));
          controller.close();
        });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
