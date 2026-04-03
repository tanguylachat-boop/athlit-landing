import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

function generateReferralCode(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `athlit_${code}`;
}

function detectLanguage(req: NextRequest): "en" | "fr" {
  const acceptLang = req.headers.get("accept-language") || "";
  return acceptLang.toLowerCase().startsWith("fr") ? "fr" : "en";
}

function computeTier(referralCount: number): string {
  if (referralCount >= 10) return "vip";
  if (referralCount >= 3) return "founders";
  if (referralCount >= 1) return "early_access";
  return "waiting";
}

export async function POST(req: NextRequest) {
  const supabase = getServiceClient();

  let body: { email?: string; referredBy?: string; source?: string; language?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Check if already registered
  const { data: existing } = await supabase
    .from("waitlist_users")
    .select("referral_code, queue_position, referral_count, tier")
    .eq("email", email)
    .single();

  if (existing) {
    return NextResponse.json({
      already_registered: true,
      referral_code: existing.referral_code,
      position: existing.queue_position,
      referral_count: existing.referral_count,
      tier: existing.tier,
    });
  }

  // Get current max position
  const { data: maxPos } = await supabase
    .from("waitlist_users")
    .select("queue_position")
    .order("queue_position", { ascending: false })
    .limit(1)
    .single();

  const newPosition = (maxPos?.queue_position ?? 0) + 1;

  // Generate unique referral code (retry on collision)
  let referralCode = generateReferralCode();
  let attempts = 0;
  while (attempts < 5) {
    const { data: codeExists } = await supabase
      .from("waitlist_users")
      .select("id")
      .eq("referral_code", referralCode)
      .single();
    if (!codeExists) break;
    referralCode = generateReferralCode();
    attempts++;
  }

  const language = body.language || detectLanguage(req);
  const source = body.source || "direct";

  // Validate referred_by code if provided
  let referredBy: string | null = null;
  if (body.referredBy) {
    const { data: referrer } = await supabase
      .from("waitlist_users")
      .select("referral_code")
      .eq("referral_code", body.referredBy)
      .single();
    if (referrer) {
      referredBy = body.referredBy;
    }
  }

  // Insert new user
  const { error: insertError } = await supabase.from("waitlist_users").insert({
    email,
    referral_code: referralCode,
    referred_by: referredBy,
    queue_position: newPosition,
    language,
    source,
  });

  if (insertError) {
    // Handle race condition on email unique constraint
    if (insertError.code === "23505") {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }
    return NextResponse.json({ error: "Signup failed" }, { status: 500 });
  }

  // Credit the referrer if applicable
  if (referredBy) {
    // Increment referral_count
    const { data: referrer } = await supabase
      .from("waitlist_users")
      .select("referral_count, queue_position")
      .eq("referral_code", referredBy)
      .single();

    if (referrer) {
      const newCount = referrer.referral_count + 1;
      const newTier = computeTier(newCount);
      // Move referrer up by 10 spots per referral (minimum position 1)
      const newReferrerPosition = Math.max(1, referrer.queue_position - 10);

      await supabase
        .from("waitlist_users")
        .update({
          referral_count: newCount,
          tier: newTier,
          queue_position: newReferrerPosition,
          updated_at: new Date().toISOString(),
        })
        .eq("referral_code", referredBy);
    }
  }

  // Get total waitlist size
  const { count } = await supabase
    .from("waitlist_users")
    .select("*", { count: "exact", head: true });

  return NextResponse.json({
    success: true,
    referral_code: referralCode,
    position: newPosition,
    total: count ?? newPosition,
    tier: "waiting",
    referral_count: 0,
  }, { status: 201 });
}
