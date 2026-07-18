import { logEmitter, getLogs } from "@/lib/logger";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();

      // Send existing logs
      const currentLogs = getLogs();

      if (currentLogs.length > 0) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              type: "init",
              logs: currentLogs,
            })}\n\n`
          )
        );
      }

      // Listen for new logs
      const onNewLog = (log) => {
        try {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "new_log",
                log,
              })}\n\n`
            )
          );
        } catch (err) {
          console.error("Error enqueuing new log:", err);
        }
      };

      logEmitter.on("newLog", onNewLog);

      req.signal.addEventListener("abort", () => {
        logEmitter.removeListener("newLog", onNewLog);

        try {
          controller.close();
        } catch {}
      });
    },

    cancel() {},
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}