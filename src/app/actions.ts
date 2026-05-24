"use server";

import { db } from "@/db";
import { agents, organizations, gatewayRequests, redteamRuns, apiKeys, policies } from "@/db/schema";
import { desc, eq, count } from "drizzle-orm";

export async function getAgents() {
  const dbAgents = await db.select().from(agents).orderBy(desc(agents.createdAt));
  // Map to UI expectations for now
  return dbAgents.map(a => ({
    ...a,
    environment: "production",
    owner: "Admin User",
    ownerAvatar: "A",
    model: "gpt-4o",
    tools: ["1", "2"],
    securityScore: a.riskLevel === "critical" ? 45 : a.riskLevel === "medium" ? 85 : 98
  }));
}

export async function getDashboardStats() {
  // Simple stats calculation for the dashboard
  const agentsCount = await db.select({ value: count() }).from(agents);
  const requestsCount = await db.select({ value: count() }).from(gatewayRequests);
  const redteamCount = await db.select({ value: count() }).from(redteamRuns);
  
  return {
    securityScore: 92, // Mocked overall score for now
    activeAgents: agentsCount[0].value,
    blockedAttacks: 0,
    piiMasked: 0,
    criticalFindings: 0,
    gatewayRequests: requestsCount[0].value,
    monthlyCost: 0,
    avgLatency: 0,
    redteamRuns: redteamCount[0].value,
  };
}

export async function getGatewayLogs() {
  return await db.select().from(gatewayRequests).orderBy(desc(gatewayRequests.createdAt));
}

export async function getApiKeys() {
  return await db.select().from(apiKeys).orderBy(desc(apiKeys.createdAt));
}

export async function createApiKey(name: string) {
  const rawKey = "tsk_" + crypto.randomUUID().replace(/-/g, "");
  // In a real app we hash the key, but for MVP we store it to show it once
  await db.insert(apiKeys).values({
    id: crypto.randomUUID(),
    orgId: "org_1",
    hashedKey: rawKey,
    name,
  });
  return rawKey;
}

export async function deleteApiKey(id: string) {
  await db.delete(apiKeys).where(eq(apiKeys.id, id));
}

export async function getPolicies() {
  return await db.select().from(policies).orderBy(desc(policies.createdAt));
}

export async function togglePolicy(id: string, enabled: boolean) {
  await db.update(policies).set({ enabled }).where(eq(policies.id, id));
}

export async function createPolicy(data: { name: string, type: string, action: string, conditions: any }) {
  await db.insert(policies).values({
    id: crypto.randomUUID(),
    orgId: "org_1",
    name: data.name,
    type: data.type,
    action: data.action,
    conditions: JSON.stringify(data.conditions),
    enabled: true,
  });
}
