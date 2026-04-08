"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {

  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({ username: false, password: false });
  const [submitError, setSubmitError] = useState("");

  const normalizedUsername = useMemo(() => username.trim(), [username]);

  const passwordChecks = useMemo(() => {
    const hasMinLength = password.length >= 6;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const score = [hasMinLength, hasUppercase, hasNumber].filter(Boolean).length;

    let strength = "weak";
    if (score === 2) strength = "medium";
    if (score === 3) strength = "strong";

    return { hasMinLength, hasUppercase, hasNumber, strength };
  }, [password]);

  const usernameError = useMemo(() => {
    if (!touched.username) return "";
    if (!normalizedUsername) return "Username is required";
    return "";
  }, [normalizedUsername, touched.username]);

  const passwordError = useMemo(() => {
    if (!touched.password) return "";
    if (!password) return "Password is required";
    return "";
  }, [password, touched.password]);

  const isFormValid = useMemo(() => {
    return Boolean(normalizedUsername) && Boolean(password);
  }, [normalizedUsername, password]);

  const readUsers = () => {
    try {
      const raw = localStorage.getItem("users");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setSubmitError("");
    setTouched({ username: true, password: true });

    if (!isFormValid) return;

    const users = readUsers();
    const existing = users.find((u) => u?.username === normalizedUsername);

    if (existing) {
      if (existing.password !== password) {
        setSubmitError("Incorrect password");
        return;
      }

      localStorage.setItem("currentUser", normalizedUsername);
      router.push("/");
      return;
    }

    setSubmitError("User not found");
  };

  return (

    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-slate-200 px-6 py-16">

      {/* BRAND NAME */}

      <div className="absolute top-10 text-center w-full px-6">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          InfluConnect
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Login or auto-register to access your demo account.
        </p>
      </div>

      {/* LOGIN CARD */}

      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg backdrop-blur">

        <h1 className="text-2xl font-bold text-center mb-2 text-slate-900">
          Welcome back
        </h1>

        <p className="text-center text-slate-600 mb-8 text-sm">
          Login to your account to continue.
        </p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Username</label>
            <input
              type="text"
              placeholder="e.g. brand_demo"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, username: true }))}
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-900/10"
            />
            {usernameError ? (
              <p className="text-sm text-rose-600">{usernameError}</p>
            ) : (
              <p className="text-xs text-slate-500">
                Your username must already exist. New here? Create an account below.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-900/10"
            />
            {passwordError ? (
              <p className="text-sm text-rose-600">{passwordError}</p>
            ) : (
              <p className="text-xs text-slate-500">
                Password must match the one you used at signup.
              </p>
            )}
          </div>

          {submitError ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {submitError}
            </div>
          ) : null}

          <button
            disabled={!isFormValid}
            className={[
              "rounded-xl py-3 text-sm font-medium shadow-sm transition",
              isFormValid
                ? "bg-slate-900 text-white hover:bg-slate-800"
                : "bg-slate-900/40 text-white/80 cursor-not-allowed",
            ].join(" ")}
          >
            Login
          </button>

        </form>

        <p className="text-sm text-center text-slate-600 mt-6">
          New here?{" "}
          <Link href="/signup" className="font-medium text-slate-900 hover:text-slate-700 transition">
            Sign up
          </Link>
        </p>

      </div>

    </div>
  );
}