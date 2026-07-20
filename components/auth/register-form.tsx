"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthMessage } from "@/components/auth/auth-message";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export function RegisterForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string }>();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(undefined);

    try {
      const supabase = createBrowserSupabaseClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) {
        setMessage({ tone: "error", text: error.message });
        return;
      }

      if (data.session) {
        router.push("/dashboard");
        router.refresh();
        return;
      }

      setMessage({
        tone: "success",
        text: "Бүртгэл үүсгэлээ. Имэйл баталгаажуулах тохиргоо асаалттай бол имэйлээ шалгана уу.",
      });
    } catch (error) {
      setMessage({
        tone: "error",
        text: error instanceof Error ? error.message : "Бүртгэл үүсгэх үед алдаа гарлаа.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Нэр</span>
        <input
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          minLength={2}
          required
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Имэйл</span>
        <input
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Нууц үг</span>
        <input
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          minLength={8}
          required
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      {message ? <AuthMessage tone={message.tone}>{message.text}</AuthMessage> : null}

      <button
        className="w-full rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Бүртгэж байна..." : "Бүртгүүлэх"}
      </button>
    </form>
  );
}
