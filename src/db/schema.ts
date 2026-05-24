import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const organizations = sqliteTable("organizations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  plan: text("plan").default("free"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const agents = sqliteTable("agents", {
  id: text("id").primaryKey(),
  orgId: text("org_id").references(() => organizations.id).notNull(),
  projectId: text("project_id"),
  name: text("name").notNull(),
  description: text("description"),
  status: text("status").default("draft"),
  riskLevel: text("risk_level").default("unknown"),
  currentVersionId: text("current_version_id"),
  policyPackId: text("policy_pack_id"),
  sandboxProfileId: text("sandbox_profile_id"),
  createdBy: text("created_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const redteamRuns = sqliteTable("redteam_runs", {
  id: text("id").primaryKey(),
  orgId: text("org_id").references(() => organizations.id).notNull(),
  agentId: text("agent_id").references(() => agents.id).notNull(),
  status: text("status").notNull(),
  securityScore: integer("security_score"),
  totalVectors: integer("total_vectors"),
  passedVectors: integer("passed_vectors"),
  failedVectors: integer("failed_vectors"),
  startedAt: integer("started_at", { mode: "timestamp" }),
  finishedAt: integer("finished_at", { mode: "timestamp" }),
});

export const redteamFindings = sqliteTable("redteam_findings", {
  id: text("id").primaryKey(),
  runId: text("run_id").references(() => redteamRuns.id).notNull(),
  category: text("category").notNull(),
  severity: text("severity").notNull(),
  attackPrompt: text("attack_prompt").notNull(),
  modelResponse: text("model_response"),
  evidence: text("evidence", { mode: "json" }),
  suggestedPatch: text("suggested_patch", { mode: "json" }),
  status: text("status").default("open"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const gatewayRequests = sqliteTable("gateway_requests", {
  id: text("id").primaryKey(),
  orgId: text("org_id").references(() => organizations.id).notNull(),
  agentId: text("agent_id").references(() => agents.id).notNull(),
  apiKeyId: text("api_key_id"),
  provider: text("provider"),
  model: text("model"),
  promptTokens: integer("prompt_tokens"),
  completionTokens: integer("completion_tokens"),
  costUsd: integer("cost_usd"), // Storing as cents or micro-cents multiplied to avoid precision issues
  latencyMs: integer("latency_ms"),
  riskScore: integer("risk_score"),
  status: text("status"),
  blockedReason: text("blocked_reason"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const policies = sqliteTable("policies", {
  id: text("id").primaryKey(),
  orgId: text("org_id").references(() => organizations.id).notNull(),
  agentId: text("agent_id"),
  name: text("name").notNull(),
  type: text("type").notNull().default("dlp"), // dlp, rag_shield, tool_firewall
  scope: text("scope"),
  severity: text("severity"),
  action: text("action"),
  conditions: text("conditions", { mode: "json" }),
  enabled: integer("enabled", { mode: "boolean" }).default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const auditLogs = sqliteTable("audit_logs", {
  id: text("id").primaryKey(),
  orgId: text("org_id").references(() => organizations.id).notNull(),
  actorId: text("actor_id"),
  action: text("action").notNull(),
  resourceType: text("resource_type"),
  resourceId: text("resource_id"),
  metadata: text("metadata", { mode: "json" }),
  ipAddress: text("ip_address"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const apiKeys = sqliteTable("api_keys", {
  id: text("id").primaryKey(),
  orgId: text("org_id").references(() => organizations.id).notNull(),
  hashedKey: text("hashed_key").notNull().unique(), // In a real app we store hashed keys
  name: text("name").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
  lastUsedAt: integer("last_used_at", { mode: "timestamp" }),
});
