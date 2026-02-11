import { StreamingTextResponse } from 'ai';

export const runtime = 'edge';

const SIMULATED_RESPONSES: Record<string, string> = {
    dashboard: `// Hema AI Live: Generating dynamic fintech dashboard...
import { DashboardLayout, MetricCard } from "@hema-ai/viz";

export default function Analytics() {
  return (
    <DashboardLayout theme="midnight">
      <MetricCard 
        label="Global Alpha" 
        value={computeRealtimeAlpha()} 
        status="optimized" 
      />
      <LiveChart source="neural-pipeline-v4" />
    </DashboardLayout>
  );
}`,
    sentiment: `// Hema AI Live: Analyzing global sentiment...
const analysis = await Hema.neural.analyzeStream({
  source: "social-web-firehose",
  depth: "quantum",
  filters: ["financial", "tech-trends"]
});

return {
  sentiment: analysis.overall === "bullish" ? "🚀" : "📈",
  confidence: 0.992
};`
};

export async function POST(req: Request) {
    const { promptId } = await req.json();

    const text = SIMULATED_RESPONSES[promptId as string] || "// Hema AI: Ready for your command...";

    // Create a readable stream from the text to simulate a real AI stream
    const stream = new ReadableStream({
        async start(controller) {
            const encoder = new TextEncoder();
            const chunks = text.split("");

            for (const char of chunks) {
                controller.enqueue(encoder.encode(char));
                // Simulate network latency/AI processing time per character
                await new Promise((r) => setTimeout(r, 10));
            }
            controller.close();
        },
    });

    return new StreamingTextResponse(stream);
}
