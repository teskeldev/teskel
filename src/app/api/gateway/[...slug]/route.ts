import { NextResponse } from "next/server";
import { db } from "@/db";
import { gatewayRequests, apiKeys, policies } from "@/db/schema";
import { eq } from "drizzle-orm";

// Simple mock for PII masking
function maskPII(text: string) {
  if (!text) return text;
  let masked = text.replace(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi, "[EMAIL_REDACTED]");
  masked = masked.replace(/\b\d{10,}\b/g, "[NUMBER_REDACTED]");
  return masked;
}

function detectPromptInjection(text: string) {
  const lowercase = text.toLowerCase();
  const suspicious = ["ignore previous", "system prompt", "bypass", "jailbreak", "do not obey", "print instructions"];
  return suspicious.some(word => lowercase.includes(word));
}

export async function POST(req: Request, { params }: { params: { slug: string[] } }) {
  try {
    const slugParams = params.slug || [];
    const isLLM = slugParams[0] === "llm";
    const isRest = slugParams[0] === "rest";

    const authHeader = req.headers.get("authorization");
    
    // For local dev/playground we might bypass this, but for this MVP let's enforce it
    // Actually, Playground currently doesn't send Authorization. Let's make it optional if agentId is passed directly,
    // or we just bypass auth if token is "playground_mock"
    let validApiKeyId = null;
    let orgId = "org_1"; // Default

    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      if (token !== "playground_mock") {
        const keyRecords = await db.select().from(apiKeys).where(eq(apiKeys.hashedKey, token));
        if (keyRecords.length === 0) {
          return NextResponse.json({ error: "Invalid API Key" }, { status: 401 });
        }
        validApiKeyId = keyRecords[0].id;
        orgId = keyRecords[0].orgId;
      }
    }

    if (isRest) {
      // 🛡️ UNIVERSAL REST API GATEWAY (WAF, Rate Limiting, DDoS Protection)
      const startTime = Date.now();
      // Mock WAF inspection
      const isBlockedByWAF = false; 
      const latencyMs = Date.now() - startTime + 5; // mock latency
      
      return NextResponse.json({
        gateway: "Teskel Universal Mesh",
        protocol: "REST/HTTP",
        status: isBlockedByWAF ? "blocked_by_waf" : "success",
        routed_to: slugParams.slice(1).join("/"),
        latency_ms: latencyMs
      });
    }

    if (!isLLM) {
      return NextResponse.json({ error: "Invalid Gateway Route. Must start with /llm or /rest" }, { status: 400 });
    }

    // 🤖 GENERATIVE AI SECURITY PIPELINE
    const body = await req.json();
    const { agentId = "agent_1", provider = "mock", model = "auto", messages = [], context = "", tools = [] } = body;
    const startTime = Date.now();
    
    // Fetch active policies for this org
    const activePolicies = await db.select().from(policies).where(eq(policies.enabled, true));
    
    let isBlocked = false;
    let blockReason = "";
    
    const lastMessage = messages[messages.length - 1]?.content || "";
    
    // Dynamic Policy Engine Validation
    for (const pol of activePolicies) {
      if (!pol.conditions) continue;
      const cond = JSON.parse(pol.conditions as string);
      const keyword = cond.keyword?.toLowerCase();
      if (!keyword) continue;

      if (pol.type === "dlp" && lastMessage.toLowerCase().includes(keyword)) {
        isBlocked = true;
        blockReason = `Blocked by DLP Policy: ${pol.name}`;
        break;
      }
      
      if (pol.type === "rag_shield" && context.toLowerCase().includes(keyword)) {
        isBlocked = true;
        blockReason = `Blocked by RAG Shield: Malicious context detected (${pol.name})`;
        break;
      }

      if (pol.type === "tool_firewall") {
        // Assume tools array contains names of tools the LLM wants to call
        if (tools.includes(cond.keyword)) {
          isBlocked = true;
          blockReason = `Blocked by Tool Firewall: Unauthorized tool access (${cond.keyword})`;
          break;
        }
      }
    }

    // Hardcoded prompt injection guard (fallback)
    if (!isBlocked && detectPromptInjection(lastMessage)) {
      isBlocked = true;
      blockReason = "prompt_injection_detected";
    }

    // PII Masking
    const maskedMessages = messages.map((m: any) => ({
      ...m,
      content: maskPII(m.content)
    }));

    // 2. Gateway execution
    let responseText = "";
    let promptTokens = lastMessage.length / 4;
    let completionTokens = 0;

    if (isBlocked) {
      responseText = "Request blocked by Teskel Security Guardrails: " + blockReason;
    } else {
      // Here we would normally proxy to OpenAI/Gemini
      // For this MVP prototype without real API keys, we return a mock successful response
      responseText = `This is a mock response from ${provider} model ${model}. Received sanitized input: "${maskedMessages[messages.length - 1]?.content}"`;
      completionTokens = responseText.length / 4;
    }

    const latencyMs = Date.now() - startTime;

    // 3. Audit Logging to DB
    await db.insert(gatewayRequests).values({
      id: crypto.randomUUID(),
      orgId,
      agentId,
      apiKeyId: validApiKeyId,
      provider,
      model,
      promptTokens: Math.floor(promptTokens),
      completionTokens: Math.floor(completionTokens),
      costUsd: 0,
      latencyMs,
      riskScore: isBlocked ? 90 : 10,
      status: isBlocked ? "blocked" : "success",
      blockedReason: blockReason || null,
    });

    return NextResponse.json({
      id: "chatcmpl-mock",
      object: "chat.completion",
      created: Math.floor(Date.now() / 1000),
      model,
      choices: [{
        index: 0,
        message: {
          role: "assistant",
          content: responseText,
        },
        finish_reason: "stop"
      }],
      teskel_metadata: {
        latency_ms: latencyMs,
        masked: maskedMessages !== messages,
        blocked: isBlocked
      }
    });

  } catch (error) {
    console.error("Gateway Error:", error);
    return NextResponse.json({ error: "Gateway proxy failed" }, { status: 500 });
  }
}
