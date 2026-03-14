"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [email, setEmail] = useState("advisor@riskalign.pro");
  const [password, setPassword] = useState("Password123!");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEmailAuth() {
    if (!isSupabaseConfigured()) {
      setMessage("Supabase keys are not configured. Use demo mode from the dashboard routes or add env variables.");
      return;
    }

    setLoading(true);
    const supabase = createSupabaseBrowserClient();

    const result =
      mode === "signup"
        ? await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          })
        : await supabase.auth.signInWithPassword({
            email,
            password,
          });

    if (result.error) {
      setMessage(result.error.message);
    } else {
      const hasSession = Boolean(result.data.session);

      if (mode === "login" && hasSession) {
        router.replace("/dashboard");
        router.refresh();
      } else if (mode === "signup" && hasSession) {
        router.replace("/dashboard");
        router.refresh();
      } else {
        setMessage(
          mode === "signup"
            ? "Account created. Check your email to confirm the session."
            : "Login successful.",
        );
      }
    }

    setLoading(false);
  }

  async function handleMagicLink() {
    if (!isSupabaseConfigured()) {
      setMessage("Supabase keys are not configured. Add env variables to enable magic link authentication.");
      return;
    }

    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setMessage(error ? error.message : "Magic link sent. Check your inbox.");
    setLoading(false);
  }

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
      <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">{mode === "login" ? "Advisor login" : "Advisor signup"}</p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950">
        {mode === "login" ? "Access your dashboard" : "Create your firm workspace"}
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        Email/password and magic link flows are wired to Supabase Auth when environment variables are present.
      </p>

      <div className="mt-8 space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
      </div>

      <div className="mt-6 grid gap-3">
        <button
          className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          onClick={handleEmailAuth}
          disabled={loading}
        >
          {loading ? "Working..." : mode === "login" ? "Login" : "Create account"}
        </button>
        <button
          className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          onClick={handleMagicLink}
          disabled={loading}
        >
          Send magic link
        </button>
      </div>

      {message ? <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">{message}</p> : null}

      <p className="mt-6 text-sm text-slate-500">
        {mode === "login" ? "Need an account?" : "Already registered?"}{" "}
        <Link href={mode === "login" ? "/signup" : "/login"} className="font-semibold text-indigo-600 hover:text-indigo-700">
          {mode === "login" ? "Sign up" : "Log in"}
        </Link>
      </p>
    </div>
  );
}
