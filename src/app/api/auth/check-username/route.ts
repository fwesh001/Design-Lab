import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username || username.length < 3) {
    return NextResponse.json({ available: false, error: "Username must be at least 3 characters" });
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("username")
    .eq("username", username)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ available: false, error: "Database error" }, { status: 500 });
  }

  return NextResponse.json({ available: !data });
}
