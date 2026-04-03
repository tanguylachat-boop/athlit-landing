import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Missing referral code" }, { status: 400 });
  }

  let supabase;
  try {
    supabase = getServiceClient();
  } catch (e) {
    return NextResponse.json(
      { error: "Server config error", detail: String(e) },
      { status: 500 }
    );
  }

  // Get user data
  const { data: user, error } = await supabase
    .from("waitlist_users")
    .select("queue_position, referral_count, tier, referral_code, created_at")
    .eq("referral_code", code)
    .single();

  if (error || !user) {
    return NextResponse.json(
      { error: "User not found", code, detail: error?.message },
      { status: 404 }
    );
  }

  // Get total waitlist size
  const { count: total } = await supabase
    .from("waitlist_users")
    .select("*", { count: "exact", head: true });

  // Get leaderboard top 10
  const { data: leaderboard } = await supabase.rpc("get_leaderboard", {
    limit_count: 10,
  });

  return NextResponse.json({
    position: user.queue_position,
    referral_count: user.referral_count,
    tier: user.tier,
    referral_code: user.referral_code,
    total: total ?? 0,
    leaderboard: leaderboard ?? [],
  });
}
