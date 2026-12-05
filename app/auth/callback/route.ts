
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { origin, searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const isPasswordRecovery =
    searchParams.get("next") === "/reset-password";

  if (!code) {
    return NextResponse.redirect(
      new URL(
        isPasswordRecovery
          ? "/reset-password?error=missing_code"
          : "/login?error=confirmation_failed",
        origin
      )
    );
  }

  try {
    const supabase = await createClient();

    const { error } =
      await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("Auth callback code exchange failed:", error.message);

      return NextResponse.redirect(
        new URL(
          isPasswordRecovery
            ? "/reset-password?error=invalid_code"
            : "/login?error=confirmation_failed",
          origin
        )
      );
    }

    if (isPasswordRecovery) {
      return NextResponse.redirect(
        new URL("/reset-password?recovery=1", origin)
      );
    }

    // تأكيد البريد لا يعني الموافقة الإدارية على الحساب.
    // ننهي جلسة التأكيد، ويستطيع العميل تسجيل الدخول بعد موافقة الإدارة.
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
    console.error("Auth callback failed:", error);

    return NextResponse.redirect(
      new URL(
        isPasswordRecovery
          ? "/reset-password?error=callback_failed"
          : "/login?error=confirmation_failed",
        origin
      )
    );
  }
}
