import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { getUserContext, buildWorkerPrompt, WORKER_TYPES, WorkerType, suggestIntegrations, INTEGRATIONS } from "@/lib/ai-context";

const FRIENDLI_API_URL = "https://api.friendli.ai/serverless/v1/chat/completions";

// GET - List all workers for user's workspace
export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { clerkId: userId },
      include: {
        workspaces: {
          include: {
            workspace: {
              include: {
                workers: true,
              },
            },
          },
        },
      },
    });

    const workers = user?.workspaces?.[0]?.workspace?.workers || [];
    return NextResponse.json({ workers, workerTypes: WORKER_TYPES });
  } catch (error) {
    console.error("Get workers error:", error);
    return NextResponse.json({ error: "Failed to get workers" }, { status: 500 });
  }
}

// POST - Create worker or run worker task
export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { action } = body;

    // Run a task with a worker
    if (action === "run") {
      return runWorkerTask(userId, body);
    }

    // Create a new worker
    if (action === "create") {
      return createWorker(userId, body);
    }

    // Quick task - no saved worker, just run with context
    if (action === "quick") {
      return quickTask(userId, body);
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Workers API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Quick task - run AI with user context but no saved worker
async function quickTask(clerkId: string, body: { message: string; workerType?: WorkerType }) {
  const { message, workerType = "task-automator" } = body;

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const token = process.env.FRIENDLI_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "API not configured" }, { status: 500 });
  }

  // Get user context
  const userContext = await getUserContext(clerkId);
  const systemPrompt = buildWorkerPrompt(workerType, userContext);
  
  // Get suggested integrations
  const suggestedIntegrations = suggestIntegrations(workerType, userContext, message);
  const integrationDetails = suggestedIntegrations.map(id => ({
    id,
    ...INTEGRATIONS[id]
  }));

  const response = await fetch(FRIENDLI_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "meta-llama-3.1-8b-instruct",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("AI API Error:", errorText);
    return NextResponse.json({ error: "AI request failed" }, { status: 500 });
  }

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content || "No response";

  return NextResponse.json({ 
    message: reply, 
    context: userContext ? "personalized" : "generic",
    suggestedIntegrations: integrationDetails,
    workerType,
  });
}

// Create a new worker
async function createWorker(clerkId: string, body: { name: string; workerType: WorkerType; description?: string; customInstructions?: string }) {
  const { name, workerType, description, customInstructions } = body;

  if (!name || !workerType) {
    return NextResponse.json({ error: "Name and workerType required" }, { status: 400 });
  }

  if (!WORKER_TYPES[workerType]) {
    return NextResponse.json({ error: "Invalid worker type" }, { status: 400 });
  }

  const user = await db.user.findUnique({
    where: { clerkId },
    include: { workspaces: { include: { workspace: true } } },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // Get or create workspace
  let workspace = user.workspaces?.[0]?.workspace;
  if (!workspace) {
    workspace = await db.workspace.create({
      data: {
        name: "My Workspace",
        slug: `workspace-${user.id}`,
        members: { create: { userId: user.id, role: "OWNER" } },
      },
    });
  }

  const worker = await db.worker.create({
    data: {
      name,
      description: description || WORKER_TYPES[workerType].description,
      workspaceId: workspace.id,
      config: { workerType, customInstructions },
    },
  });

  return NextResponse.json({ worker });
}

// Run a task with a saved worker
async function runWorkerTask(clerkId: string, body: { workerId: string; message: string }) {
  const { workerId, message } = body;

  if (!workerId || !message) {
    return NextResponse.json({ error: "workerId and message required" }, { status: 400 });
  }

  const token = process.env.FRIENDLI_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "API not configured" }, { status: 500 });
  }

  // Get worker
  const worker = await db.worker.findUnique({ where: { id: workerId } });
  if (!worker) {
    return NextResponse.json({ error: "Worker not found" }, { status: 404 });
  }

  const config = worker.config as { workerType: WorkerType; customInstructions?: string } | null;
  const workerType = config?.workerType || "task-automator";
  const customInstructions = config?.customInstructions;

  // Get user context
  const userContext = await getUserContext(clerkId);
  const systemPrompt = buildWorkerPrompt(workerType, userContext, customInstructions);

  // Create task record
  const task = await db.task.create({
    data: {
      workerId,
      type: workerType,
      status: "RUNNING",
      input: { message },
      startedAt: new Date(),
    },
  });

  // Update worker status
  await db.worker.update({ where: { id: workerId }, data: { status: "RUNNING" } });

  try {
    const response = await fetch(FRIENDLI_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama-3.1-8b-instruct",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "No response";

    // Update task as completed
    await db.task.update({
      where: { id: task.id },
      data: { status: "COMPLETED", output: { message: reply }, completedAt: new Date() },
    });

    await db.worker.update({ where: { id: workerId }, data: { status: "IDLE" } });

    return NextResponse.json({ message: reply, taskId: task.id });
  } catch (error) {
    // Update task as failed
    await db.task.update({
      where: { id: task.id },
      data: { status: "FAILED", error: String(error), completedAt: new Date() },
    });

    await db.worker.update({ where: { id: workerId }, data: { status: "ERROR" } });

    throw error;
  }
}
