import { db } from "./index";
import { organizations, agents } from "./schema";

async function main() {
  console.log("Seeding database...");

  // Insert organization
  await db.insert(organizations).values({
    id: "org_1",
    name: "Acme Corp",
    slug: "acme-corp",
    plan: "enterprise",
  }).onConflictDoNothing();

  // Insert agents
  await db.insert(agents).values([
    {
      id: "agent_1",
      orgId: "org_1",
      name: "Customer Support Agent",
      description: "Handles customer queries and refunds",
      status: "deployed",
      riskLevel: "medium",
    },
    {
      id: "agent_2",
      orgId: "org_1",
      name: "Internal HR Bot",
      description: "Answers employee questions about policies",
      status: "draft",
      riskLevel: "low",
    },
    {
      id: "agent_3",
      orgId: "org_1",
      name: "Finance Data Analyst",
      description: "Has access to production financial database",
      status: "deployed",
      riskLevel: "critical",
    }
  ]).onConflictDoNothing();

  console.log("Database seeded successfully!");
}

main().catch((err) => {
  console.error("Error seeding database:", err);
  process.exit(1);
});
