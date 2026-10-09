
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleRegister(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setMessage("");
    setSuccess(false);

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (
      !cleanName ||
      !cleanPhone ||
      !cleanEmail ||
      !password
    ) {
      setMessage("من فضلك املأ جميع البيانات.");
      return;
    }

    if (password.length < 6) {
      setMessage(
        "كلمة المرور يجب أن تكون 6 أحرف أو أرقام على الأقل."
      );
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo:
            "http://192.168.1.13:3000/auth/callback",
          data: {
            full_name: cleanName,
            phone: cleanPhone,
          },
        },
      });

      if (error) {
        setMessage(`تعذر إنشاء الحساب: ${error.message}`);
        return;
      }

      if (!data.user) {
        setMessage("لم يتم إنشاء الحساب. حاول مرة أخرى.");
        return;
      }

      setSuccess(true);

      setMessage(
        data.session
          ? "تم إنشاء الحساب. سيظل طلبك قيد مراجعة الإدارة حتى الموافقة عليه."
          : "تم إرسال طلب التسجيل. افتح رسالة التأكيد واضغط الرابط من الموبايل المتصل بنفس شبكة الواي فاي. بعد التأكيد، سيظل الحساب قيد مراجعة الإدارة حتى الموافقة عليه."
      );

      setFullName("");
      setPhone("");
      setEmail("");
      setPassword("");
    } catch {
      setMessage("حدث خطأ غير متوقع. حاول مرة أخرى.");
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
          إنشاء حساب
        </h1>

        <p className="text-gray-600 text-center mb-7">
          سجّل بياناتك لإرسال طلب اعتماد الحساب.
        </p>

        <form
          onSubmit={handleRegister}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="fullName"
              className="block text-gray-800 font-semibold mb-2"
            >
              الاسم بالكامل
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="اكتب اسمك بالكامل"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-gray-800 font-semibold mb-2"
            >
              رقم الموبايل
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="اكتب رقم الموبايل"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-gray-800 font-semibold mb-2"
            >
              البريد الإلكتروني
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-500"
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
              type="password"
              autoComplete="new-password"
              placeholder="6 أحرف أو أرقام على الأقل"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition disabled:opacity-50"
          >
            {loading
              ? "جاري إنشاء الحساب..."
              : "إرسال طلب التسجيل"}
          </button>
        </form>

        {message && (
          <div
            role="status"
            className={`mt-5 rounded-lg p-4 text-center ${
              success
                ? "bg-green-50 border border-green-200 text-green-900"
                : "bg-blue-50 border border-blue-200 text-blue-900"
            }`}
          >
            {message}
          </div>
        )}

        <div className="text-center mt-6">
          <a
            href="/login"
            className="text-blue-700 hover:underline"
          >
            لديك حساب؟ تسجيل الدخول
          </a>
        </div>

        <div className="text-center mt-3">
          <a
            href="/"
            className="text-gray-600 hover:underline"
          >
            العودة للرئيسية
          </a>
        </div>
      </section>
    </main>
  );
}
