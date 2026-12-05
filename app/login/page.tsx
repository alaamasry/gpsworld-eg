
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const inputClass =
  "w-full border-2 border-gray-400 rounded-lg px-4 py-3 !text-black caret-blue-900 placeholder:!text-gray-500 bg-white opacity-100 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleForgotPassword() {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setMessage("اكتب البريد الإلكتروني أولًا.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        cleanEmail,
        {
          redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
        }
      );

      if (error) {
        setMessage(`تعذر إرسال الرابط: ${error.message}`);
        return;
      }

      setMessage(
        "لو كان البريد مسجلًا، هتوصلك رسالة إعادة تعيين كلمة المرور."
      );
    } catch {
      setMessage("حدث خطأ غير متوقع. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setMessage("من فضلك اكتب البريد الإلكتروني وكلمة المرور.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error || !data.user) {
        setMessage(
          "البريد الإلكتروني أو كلمة المرور غير صحيحة، أو لم يتم تأكيد البريد."
        );
        return;
      }

      const { data: account, error: accountError } = await supabase
        .from("customer_accounts")
        .select("status, full_name")
        .eq("id", data.user.id)
        .maybeSingle();

      if (accountError) {
        await supabase.auth.signOut();
        setMessage("تعذر التحقق من حالة الحساب. حاول مرة أخرى.");
        return;
      }

      if (!account) {
        await supabase.auth.signOut();
        setMessage("بيانات الحساب غير مكتملة. تواصل مع الإدارة للمساعدة.");
        return;
      }

      if (account.status !== "approved") {
        await supabase.auth.signOut();

        setMessage(
          account.status === "rejected"
            ? "تم رفض طلب الحساب. تواصل مع الإدارة للاستفسار."
            : "حسابك قيد المراجعة، ولن تتمكن من الدخول قبل موافقة الإدارة."
        );

        return;
      }

      setMessage(`أهلًا بك ${account.full_name} ❤️`);
      router.push("/account");
    } catch {
      setMessage("حدث خطأ غير متوقع أثناء تسجيل الدخول.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-10"
    >
      <section className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7">
        <h1 className="text-3xl font-bold text-blue-900 text-center mb-3">
          تسجيل الدخول
        </h1>

        <p className="text-gray-600 text-center mb-7">
          ادخل إلى حسابك
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-gray-800 font-semibold mb-2"
            >
              البريد الإلكتروني
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
              style={{
                color: "#000000",
                backgroundColor: "#ffffff",
                WebkitTextFillColor: "#000000",
                caretColor: "#172554",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-gray-800 font-semibold mb-2"
            >
              كلمة المرور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
              style={{
                color: "#000000",
                backgroundColor: "#ffffff",
                WebkitTextFillColor: "#000000",
                caretColor: "#172554",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition disabled:opacity-50"
          >
            {loading ? "جاري التحقق..." : "تسجيل الدخول"}
          </button>

          <button
            type="button"
            onClick={handleForgotPassword}
            disabled={loading}
            className="w-full text-blue-700 hover:underline mt-3 disabled:opacity-50"
          >
            نسيت كلمة المرور؟
          </button>
        </form>

        {message && (
          <div
            role="status"
            className="mt-5 bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-4 text-center"
          >
            {message}
          </div>
        )}

        <div className="text-center mt-6">
          <Link href="/register" className="text-blue-700 hover:underline">
            ليس لديك حساب؟ إنشاء حساب
          </Link>
        </div>

        <div className="text-center mt-3">
          <Link href="/" className="text-gray-600 hover:underline">
            العودة للرئيسية
          </Link>
        </div>
      </section>
    </main>
  );
}
