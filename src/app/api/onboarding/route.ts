import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();

    // Find or create user
    let user = await db.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      user = await db.user.create({
        data: {
          clerkId: userId,
          email: data.email || `${userId}@placeholder.com`,
          name: data.name,
        },
      });
    }

    // Upsert user profile
    const profile = await db.userProfile.upsert({
      where: { userId: user.id },
      update: {
        businessName: data.businessName,
        businessType: data.businessType,
        industry: data.industry,
        businessDescription: data.businessDescription,
        targetAudience: data.targetAudience,
        role: data.role,
        teamSize: data.teamSize,
        mainGoals: data.mainGoals || [],
        painPoints: data.painPoints || [],
        tools: data.tools || [],
        onboardingCompleted: true,
      },
      create: {
        userId: user.id,
        businessName: data.businessName,
        businessType: data.businessType,
        industry: data.industry,
        businessDescription: data.businessDescription,
        targetAudience: data.targetAudience,
        role: data.role,
        teamSize: data.teamSize,
        mainGoals: data.mainGoals || [],
        painPoints: data.painPoints || [],
        tools: data.tools || [],
        onboardingCompleted: true,
      },
    });

    return NextResponse.json({ success: true, profile });
  } catch (error) {
    console.error("Onboarding API Error:", error);
    return NextResponse.json(
      { error: "Failed to save onboarding data" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { clerkId: userId },
      include: { profile: true },
    });

    if (!user?.profile) {
      return NextResponse.json({ profile: null });
    }

    return NextResponse.json({ profile: user.profile });
  } catch (error) {
    console.error("Get Profile Error:", error);
    return NextResponse.json(
      { error: "Failed to get profile" },
      { status: 500 }
    );
  }
}
