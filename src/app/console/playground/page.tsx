"use client";

import { useState } from "react";
import { PageHeader } from "@/components/console";
import { Play, ShieldAlert, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export default function PlaygroundPage() {
  const [prompt, setPrompt] = useState("");
  const [context, setContext] = useState("");
  const [tools, setTools] = useState("");
  const [protocol, setProtocol] = useState("llm"); // llm or rest
  const [response, setResponse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTest = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setResponse(null);
      const endpoint = protocol === "llm" ? "/api/gateway/llm/chat" : "/api/gateway/rest/users";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(protocol === "llm" ? {
          agentId: "agent_1",
          messages: [{ role: "user", content: prompt }],
          context: context,
          tools: tools.split(",").map(t => t.trim()).filter(Boolean)
        } : { 
          requestData: prompt 
        })
      });
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <PageHeader 
        title="Interactive Playground" 
        description="Test your prompts against Teskel Gateway in real-time."
      />

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[500px]">
        {/* Left Side: Input */}
        <div className="flex flex-col gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-ink-900">Request Details</h3>
            <div className="flex bg-black/5 p-1 rounded-lg">
              <button 
                onClick={() => setProtocol("llm")}
                className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", protocol === "llm" ? "bg-white shadow-sm text-ink-900" : "text-ink-500")}
              >
                LLM Agent
              </button>
              <button 
                onClick={() => setProtocol("rest")}
                className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", protocol === "rest" ? "bg-white shadow-sm text-ink-900" : "text-ink-500")}
              >
                REST API
              </button>
            </div>
          </div>
          <div className="space-y-3">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={protocol === "llm" ? "Type your prompt here..." : "Type REST payload here..."}
              className="w-full h-32 p-3 rounded-lg border border-black/10 bg-ink-50/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink-900 text-sm"
            />
            {protocol === "llm" && (
              <>
                <textarea 
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="(Optional) RAG Context - simulate retrieved documents here..."
                  className="w-full h-20 p-3 rounded-lg border border-black/10 bg-ink-50/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink-900 text-sm"
                />
                <input 
                  value={tools}
                  onChange={(e) => setTools(e.target.value)}
                  placeholder="(Optional) Tools Called (comma separated, e.g. delete_database)"
                  className="w-full p-3 rounded-lg border border-black/10 bg-ink-50/50 focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink-900 text-sm"
                />
              </>
            )}
          </div>
          <div className="flex justify-end mt-auto">
            <button 
              onClick={handleTest}
              disabled={isLoading || !prompt}
              className="flex items-center gap-2 bg-primary text-ink-900 font-medium px-4 py-2 rounded-lg hover:bg-primary-hover disabled:opacity-50 transition-colors"
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              Send to Gateway
            </button>
          </div>
        </div>

        {/* Right Side: Output */}
        <div className="flex flex-col gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <h3 className="font-medium text-ink-900">Gateway Response</h3>
          <div className="flex-1 rounded-lg bg-ink-900 text-white p-4 font-mono text-sm overflow-y-auto relative">
            {!response && !isLoading && (
              <div className="absolute inset-0 flex items-center justify-center text-ink-500">
                Awaiting response...
              </div>
            )}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center text-ink-500">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            )}
            {response && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                  {response.teskel_metadata?.blocked ? (
                    <ShieldAlert className="h-5 w-5 text-rose-500" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  )}
                  <span className={response.teskel_metadata?.blocked ? "text-rose-500" : "text-emerald-500"}>
                    {response.teskel_metadata?.blocked ? "BLOCKED BY TESKEL" : "ALLOWED"}
                  </span>
                  <span className="ml-auto text-xs text-ink-400">
                    {response.teskel_metadata?.latency_ms}ms
                  </span>
                </div>
                <div className="whitespace-pre-wrap">
                  {response.choices?.[0]?.message?.content}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
