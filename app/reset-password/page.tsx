
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const inputClass =
  "w-full rounded-lg border-2 border-gray-400 bg-white px-4 py-3 text-black outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200";

export default function ResetPasswordPage() {
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;

      if (event === "PASSWORD_RECOVERY" && session) {
        setReady(true);
        setMessage("");
      }
    });

    async function initializeRecovery() {
      const searchParams = new URLSearchParams(
        window.location.search
      );
      const hashParams = new URLSearchParams(
        window.location.hash.replace(/^#/, "")
      );

      const errorCode =
        searchParams.get("error_code") ||
        hashParams.get("error_code");

      const hasError =
        searchParams.has("error") ||
        hashParams.has("error") ||
        Boolean(errorCode);

      if (hasError) {
        if (!active) return;

        setMessage(
          errorCode === "otp_expired"
            ? "رابط الاستعادة انتهت صلاحيته. بعد انتهاء فترة الانتظار، اطلب رابطًا جديدًا."
            : "تعذر فتح رابط الاستعادة. قد يكون الرابط غير صالح أو انتهت صلاحيته."
        );
        return;
      }

      const code = searchParams.get("code");

      if (code) {
        const { data, error } =
          await supabase.auth.exchangeCodeForSession(code);

        if (!active) return;

        if (error || !data.session) {
          setMessage(
            "تعذر التحقق من رابط الاستعادة. قد يكون الرابط مستخدمًا من قبل أو انتهت صلاحيته."
          );
          return;
        }

        setReady(true);
        setMessage("");
        return;
      }

      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (!active) return;

      const recoveryRequested =
        searchParams.get("recovery") === "1";

      const recoveryHash =
        hashParams.get("type") === "recovery";

      if (!error && session && (recoveryRequested || recoveryHash)) {
        setReady(true);
        setMessage("");
        return;
      }

      if (!error && session && recoveryHash) {
        setReady(true);
        return;
      }

      if (recoveryRequested || recoveryHash) {
        setMessage(
          "لم نتمكن من التحقق من جلسة الاستعادة. قد يكون الرابط انتهت صلاحيته؛ اطلب رابطًا جديدًا بعد انتهاء فترة الانتظار."
        );
        return;
      }

      setMessage(
        "افتح رابط الاستعادة الذي وصلك على البريد الإلكتروني للوصول إلى هذه الصفحة."
      );
    }

    void initializeRecovery();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setMessage("");

    if (!ready) {
      setMessage(
        "رابط الاستعادة غير صالح أو انتهت صلاحيته. اطلب رابطًا جديدًا."
      );
      return;
    }

    if (password.length < 8) {
      setMessage("كلمة المرور يجب ألا تقل عن 8 أحرف.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("كلمتا المرور غير متطابقتين.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        setMessage(
          "تعذر تغيير كلمة المرور. قد يكون رابط الاستعادة انتهت صلاحيته."
        );
        return;
      }

      setSuccess(true);
      setReady(false);
      setPassword("");
      setConfirmPassword("");
      setMessage(
        "تم تغيير كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن."
      );

      await supabase.auth.signOut();
    } catch {
      setMessage("حدث خطأ غير متوقع. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-gray-50 px-5 py-10"
    >
      <section className="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl">
        <h1 className="mb-3 text-center text-3xl font-bold text-blue-900">
          تغيير كلمة المرور
        </h1>

        <p className="mb-7 text-center leading-7 text-gray-600">
          أدخل كلمة المرور الجديدة لحسابك.
        </p>

        {ready && !success ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="password"
                className="mb-2 block font-semibold text-gray-800"
              >
                كلمة المرور الجديدة
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                minLength={8}
                required
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block font-semibold text-gray-800"
              >
                تأكيد كلمة المرور
              </label>
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                className={inputClass}
                minLength={8}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-900 py-3 font-bold text-white transition hover:bg-blue-800 disabled:opacity-50"
            >
              {loading
                ? "جاري تغيير كلمة المرور..."
                : "حفظ كلمة المرور الجديدة"}
            </button>
          </form>
        ) : (
          <div
            role="status"
            className="rounded-xl bg-blue-50 p-4 text-center leading-7 text-blue-900"
          >
            {message ||
              "افتح رابط الاستعادة الذي وصلك على البريد الإلكتروني للوصول إلى هذه الصفحة."}
          </div>
        )}

        {message && ready && !success && (
          <p
            role="status"
            className="mt-4 text-center text-red-700"
          >
            {message}
          </p>
        )}

        {success && (
          <p
            role="status"
            className="mt-4 text-center text-green-700"
          >
            {message}
          </p>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="font-bold text-blue-700 hover:underline"
          >
            العودة إلى تسجيل الدخول
          </Link>
        </div>
      </section>
    </main>
  );
}
