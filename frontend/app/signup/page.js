"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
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

  const strengthUI = useMemo(() => {
    if (!password) return { label: "", className: "text-slate-500" };
    if (passwordChecks.strength === "weak") return { label: "Weak password", className: "text-rose-600" };
    if (passwordChecks.strength === "medium") return { label: "Okay password", className: "text-amber-600" };
    return { label: "Strong password", className: "text-emerald-600" };
  }, [password, passwordChecks.strength]);

  const usernameError = useMemo(() => {
    if (!touched.username) return "";
    if (!normalizedUsername) return "Username is required";
    return "";
  }, [normalizedUsername, touched.username]);

  const passwordError = useMemo(() => {
    if (!touched.password) return "";
    const { hasMinLength, hasUppercase, hasNumber } = passwordChecks;
    if (hasMinLength && hasUppercase && hasNumber) return "";
    return "Password must be at least 6 characters and include 1 uppercase letter and 1 number.";
  }, [passwordChecks, touched.password]);

  const isFormValid = useMemo(() => {
    const { hasMinLength, hasUppercase, hasNumber } = passwordChecks;
    return Boolean(normalizedUsername) && hasMinLength && hasUppercase && hasNumber;
  }, [normalizedUsername, passwordChecks]);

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

  const handleSignup = (e) => {
    e.preventDefault();
    setSubmitError("");
    setTouched({ username: true, password: true });

    if (!isFormValid) return;

    const users = readUsers();
    const exists = users.some((u) => u?.username === normalizedUsername);
    if (exists) {
      setSubmitError("Account already exists, please login");
      return;
    }

    writeUsers([...users, { username: normalizedUsername, password }]);
    router.push("/login");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-slate-200 px-6 py-16">
      <div className="absolute top-10 text-center w-full px-6">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          InfluConnect
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Create your demo account in seconds.
        </p>
      </div>

      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg backdrop-blur">
        <h1 className="text-2xl font-bold text-center mb-2 text-slate-900">
          Create account
        </h1>
        <p className="text-center text-slate-600 mb-8 text-sm">
          Your credentials will be stored locally in this browser for demo purposes.
        </p>

        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Username</label>
            <input
              type="text"
              placeholder="e.g. influencer_demo"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, username: true }))}
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-900/10"
            />
            {usernameError ? <p className="text-sm text-rose-600">{usernameError}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              placeholder="Min 6 chars, 1 uppercase, 1 number"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-900/10"
            />

            <div className="flex items-center justify-between">
              <p className={`text-sm font-medium ${strengthUI.className}`}>{strengthUI.label}</p>
              <div className="flex items-center gap-1">
                <span
                  className={[
                    "h-1.5 w-10 rounded-full",
                    passwordChecks.strength === "weak" || passwordChecks.strength === "medium" || passwordChecks.strength === "strong"
                      ? "bg-slate-900/30"
                      : "bg-slate-200",
                  ].join(" ")}
                />
                <span
                  className={[
                    "h-1.5 w-10 rounded-full",
                    passwordChecks.strength === "medium" || passwordChecks.strength === "strong"
                      ? "bg-slate-900/40"
                      : "bg-slate-200",
                  ].join(" ")}
                />
                <span
                  className={[
                    "h-1.5 w-10 rounded-full",
                    passwordChecks.strength === "strong" ? "bg-slate-900/60" : "bg-slate-200",
                  ].join(" ")}
                />
              </div>
            </div>

            {passwordError ? (
              <p className="text-sm text-rose-600">{passwordError}</p>
            ) : (
              <ul className="grid gap-1 text-xs text-slate-500">
                <li className={passwordChecks.hasMinLength ? "text-emerald-600" : ""}>• At least 6 characters</li>
                <li className={passwordChecks.hasUppercase ? "text-emerald-600" : ""}>• At least 1 uppercase letter</li>
                <li className={passwordChecks.hasNumber ? "text-emerald-600" : ""}>• At least 1 number</li>
              </ul>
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
            Sign up
          </button>
        </form>

        <p className="text-sm text-center text-slate-600 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-slate-900 hover:text-slate-700 transition">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

