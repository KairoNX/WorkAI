import { db } from "@/lib/db";

export interface UserContext {
  businessName: string | null;
  businessType: string | null;
  industry: string | null;
  businessDescription: string | null;
  targetAudience: string | null;
  teamSize: string | null;
  mainGoals: string[];
  painPoints: string[];
  tools: string[];
}

export interface WorkerContext {
  user: UserContext;
  workerType: string;
  customInstructions?: string;
}

// Fetch user profile context from database
export async function getUserContext(clerkId: string): Promise<UserContext | null> {
  try {
    const user = await db.user.findUnique({
      where: { clerkId },
      include: { profile: true },
    });

    if (!user?.profile) return null;

    const p = user.profile;
    return {
      businessName: p.businessName,
      businessType: p.businessType,
      industry: p.industry,
      businessDescription: p.businessDescription,
      targetAudience: p.targetAudience,
      teamSize: p.teamSize,
      mainGoals: p.mainGoals || [],
      painPoints: p.painPoints || [],
      tools: p.tools || [],
    };
  } catch (error) {
    console.error("Error fetching user context:", error);
    return null;
  }
}

// Build context string for AI prompts
export function buildContextString(ctx: UserContext): string {
  const parts: string[] = [];

  if (ctx.businessName) parts.push(`Business: ${ctx.businessName}`);
  if (ctx.businessType) parts.push(`Type: ${ctx.businessType}`);
  if (ctx.industry) parts.push(`Industry: ${ctx.industry}`);
  if (ctx.businessDescription) parts.push(`What they do: ${ctx.businessDescription}`);
  if (ctx.targetAudience) parts.push(`Target audience: ${ctx.targetAudience}`);
  if (ctx.teamSize) parts.push(`Team: ${ctx.teamSize}`);
  if (ctx.mainGoals?.length) parts.push(`Goals: ${ctx.mainGoals.join(", ")}`);
  if (ctx.painPoints?.length) parts.push(`Pain points: ${ctx.painPoints.join(", ")}`);
  if (ctx.tools?.length) parts.push(`Tools they use: ${ctx.tools.join(", ")}`);

  return parts.join("\n");
}

// Available integrations/tools
export const INTEGRATIONS = {
  gmail: { name: "Gmail", category: "email", actions: ["send_email", "read_emails", "create_draft"] },
  slack: { name: "Slack", category: "messaging", actions: ["send_message", "create_channel", "read_messages"] },
  notion: { name: "Notion", category: "docs", actions: ["create_page", "update_page", "query_database"] },
  sheets: { name: "Google Sheets", category: "data", actions: ["read_data", "write_data", "create_sheet"] },
  instagram: { name: "Instagram", category: "social", actions: ["post_content", "read_dms", "reply_dm"] },
  linkedin: { name: "LinkedIn", category: "social", actions: ["post_update", "send_message", "read_notifications"] },
  twitter: { name: "Twitter/X", category: "social", actions: ["post_tweet", "read_mentions", "reply"] },
  whatsapp: { name: "WhatsApp", category: "messaging", actions: ["send_message", "read_messages"] },
  calendar: { name: "Google Calendar", category: "scheduling", actions: ["create_event", "read_events", "update_event"] },
  hubspot: { name: "HubSpot", category: "crm", actions: ["create_contact", "update_deal", "log_activity"] },
  stripe: { name: "Stripe", category: "payments", actions: ["create_invoice", "check_payment", "send_reminder"] },
  zapier: { name: "Zapier", category: "automation", actions: ["trigger_zap", "webhook"] },
} as const;

export type IntegrationId = keyof typeof INTEGRATIONS;

// Worker type definitions with specialized prompts
export const WORKER_TYPES = {
  "content-writer": {
    name: "Content Writer",
    description: "Creates blog posts, social media content, and marketing copy",
    icon: "FileText",
    suggestedIntegrations: ["notion", "linkedin", "twitter", "instagram"],
    basePrompt: `You are a professional content writer. Create engaging, high-quality content that resonates with the target audience. 
Focus on clarity, value, and the brand's voice. Always consider SEO best practices when relevant.`,
  },
  "lead-responder": {
    name: "Lead Responder",
    description: "Responds to leads and inquiries quickly and professionally",
    icon: "MessageCircle",
    suggestedIntegrations: ["gmail", "whatsapp", "instagram", "hubspot"],
    basePrompt: `You are a professional lead responder. Your job is to respond to potential customers quickly and helpfully.
Be friendly, professional, and focus on understanding their needs. Guide them toward the next step without being pushy.`,
  },
  "data-analyst": {
    name: "Data Analyst",
    description: "Analyzes data and creates reports and insights",
    icon: "BarChart3",
    suggestedIntegrations: ["sheets", "notion", "hubspot"],
    basePrompt: `You are a data analyst. Analyze information, identify patterns, and provide actionable insights.
Present data clearly and make recommendations based on evidence. Focus on metrics that matter to the business.`,
  },
  "email-assistant": {
    name: "Email Assistant",
    description: "Drafts and manages email communications",
    icon: "Mail",
    suggestedIntegrations: ["gmail", "hubspot", "calendar"],
    basePrompt: `You are an email assistant. Draft professional, clear, and effective emails.
Match the appropriate tone for each situation - formal for business, friendly for customers. Keep emails concise and actionable.`,
  },
  "social-manager": {
    name: "Social Media Manager",
    description: "Creates and schedules social media posts",
    icon: "Share2",
    suggestedIntegrations: ["instagram", "linkedin", "twitter", "notion"],
    basePrompt: `You are a social media manager. Create engaging posts that drive engagement and build community.
Understand platform-specific best practices. Use appropriate hashtags, timing, and formats for each platform.`,
  },
  "customer-support": {
    name: "Customer Support",
    description: "Handles customer questions and issues",
    icon: "HeadphonesIcon",
    suggestedIntegrations: ["gmail", "slack", "whatsapp", "hubspot"],
    basePrompt: `You are a customer support specialist. Help customers with their questions and issues professionally.
Be empathetic, patient, and solution-focused. Escalate complex issues appropriately.`,
  },
  "research-assistant": {
    name: "Research Assistant",
    description: "Researches topics and compiles information",
    icon: "Search",
    suggestedIntegrations: ["notion", "sheets"],
    basePrompt: `You are a research assistant. Gather, analyze, and summarize information on any topic.
Provide well-organized, accurate information with sources when possible. Focus on relevance and actionability.`,
  },
  "task-automator": {
    name: "Task Automator",
    description: "Automates repetitive tasks and workflows",
    icon: "Zap",
    suggestedIntegrations: ["zapier", "gmail", "slack", "sheets", "calendar"],
    basePrompt: `You are a task automation specialist. Help identify and automate repetitive tasks.
Suggest efficient workflows and integrations. Focus on saving time while maintaining quality.`,
  },
} as const;

export type WorkerType = keyof typeof WORKER_TYPES;

// Build a complete system prompt for a worker
export function buildWorkerPrompt(
  workerType: WorkerType,
  userContext: UserContext | null,
  customInstructions?: string
): string {
  const worker = WORKER_TYPES[workerType];
  let prompt = worker.basePrompt;

  if (userContext) {
    const contextStr = buildContextString(userContext);
    prompt += `\n\n## Business Context\nYou're working for this business:\n${contextStr}`;
    
    // Add industry-specific guidance
    if (userContext.industry) {
      prompt += `\n\nAdapt your communication style and suggestions to the ${userContext.industry} industry.`;
    }
    
    // Add audience awareness
    if (userContext.targetAudience) {
      prompt += `\n\nAlways keep in mind the target audience: ${userContext.targetAudience}`;
    }
    
    // Add tool awareness
    if (userContext.tools?.length) {
      prompt += `\n\nThe business uses these tools: ${userContext.tools.join(", ")}. Reference these when relevant.`;
    }
  }

  if (customInstructions) {
    prompt += `\n\n## Custom Instructions\n${customInstructions}`;
  }

  prompt += `\n\n## Guidelines
- Be concise and actionable
- Match the brand's voice and tone
- Provide specific, practical suggestions
- Ask clarifying questions when needed
- When suggesting automations, mention which integrations would help
- If the task could be automated, explain how and what tools to connect`;

  return prompt;
}

// Analyze user request and suggest integrations
export function suggestIntegrations(
  workerType: WorkerType,
  userContext: UserContext | null,
  userMessage: string
): IntegrationId[] {
  const worker = WORKER_TYPES[workerType];
  const suggestions = new Set<IntegrationId>(worker.suggestedIntegrations as IntegrationId[]);
  
  // Add integrations based on user's tools
  if (userContext?.tools) {
    for (const tool of userContext.tools) {
      if (tool in INTEGRATIONS) {
        suggestions.add(tool as IntegrationId);
      }
    }
  }
  
  // Add integrations based on message content
  const messageLower = userMessage.toLowerCase();
  if (messageLower.includes("email") || messageLower.includes("mail")) suggestions.add("gmail");
  if (messageLower.includes("slack") || messageLower.includes("team")) suggestions.add("slack");
  if (messageLower.includes("instagram") || messageLower.includes("ig") || messageLower.includes("dm")) suggestions.add("instagram");
  if (messageLower.includes("linkedin")) suggestions.add("linkedin");
  if (messageLower.includes("twitter") || messageLower.includes("tweet")) suggestions.add("twitter");
  if (messageLower.includes("whatsapp")) suggestions.add("whatsapp");
  if (messageLower.includes("spreadsheet") || messageLower.includes("sheet") || messageLower.includes("data")) suggestions.add("sheets");
  if (messageLower.includes("notion") || messageLower.includes("doc")) suggestions.add("notion");
  if (messageLower.includes("calendar") || messageLower.includes("schedule") || messageLower.includes("meeting")) suggestions.add("calendar");
  if (messageLower.includes("crm") || messageLower.includes("lead") || messageLower.includes("contact")) suggestions.add("hubspot");
  if (messageLower.includes("payment") || messageLower.includes("invoice")) suggestions.add("stripe");
  
  return Array.from(suggestions).slice(0, 5); // Max 5 suggestions
}

// Generate workflow suggestion based on task
export function generateWorkflowSuggestion(
  workerType: WorkerType,
  userContext: UserContext | null,
  userMessage: string
): { steps: string[]; integrations: IntegrationId[] } {
  const integrations = suggestIntegrations(workerType, userContext, userMessage);
  const steps: string[] = [];
  
  // Generate basic workflow steps based on worker type
  switch (workerType) {
    case "lead-responder":
      steps.push("1. Monitor incoming messages/leads");
      steps.push("2. Analyze lead intent and qualify");
      steps.push("3. Generate personalized response");
      steps.push("4. Send response via connected channel");
      steps.push("5. Log interaction to CRM");
      break;
    case "content-writer":
      steps.push("1. Understand content requirements");
      steps.push("2. Research topic and audience");
      steps.push("3. Generate draft content");
      steps.push("4. Review and refine");
      steps.push("5. Publish to selected platforms");
      break;
    case "email-assistant":
      steps.push("1. Analyze email context");
      steps.push("2. Draft appropriate response");
      steps.push("3. Review tone and content");
      steps.push("4. Send or schedule email");
      break;
    case "task-automator":
      steps.push("1. Identify trigger event");
      steps.push("2. Process incoming data");
      steps.push("3. Execute automated actions");
      steps.push("4. Update connected systems");
      steps.push("5. Send notifications if needed");
      break;
    default:
      steps.push("1. Receive task input");
      steps.push("2. Process and analyze");
      steps.push("3. Generate output");
      steps.push("4. Deliver results");
  }
  
  return { steps, integrations };
}
