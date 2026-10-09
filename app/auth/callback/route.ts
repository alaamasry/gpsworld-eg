
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { origin, searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=confirmation_failed", origin)
    );
  }

  try {
    const supabase = await createClient();

    const { error } =
      await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      return NextResponse.redirect(
        new URL("/login?error=confirmation_failed", origin)
      );
    }

    // تأكيد البريد لا يعني الموافقة الإدارية على الحساب.
    // ننهي جلسة التأكيد حتى يسجل العميل الدخول بعد مراجعة الإدارة.
    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      console.error(
        "Sign out after email confirmation failed:",
        signOutError.message
      );
    }

    return NextResponse.redirect(
      new URL("/login?confirmed=1", origin)
    );
  } catch (error) {
    console.error("Email confirmation callback failed:", error);

    return NextResponse.redirect(
      new URL("/login?error=confirmation_failed", origin)
    );
  }
}
