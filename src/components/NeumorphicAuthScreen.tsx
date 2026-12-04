"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Check,
  Moon,
  Sun,
  Mail,
  Phone,
  AlertCircle,
  CheckCircle2,
  Tag,
} from "lucide-react";

export type AuthMode = "LOGIN" | "REGISTER" | "REFEREE";

interface NeumorphicAuthScreenProps {
  initialMode?: AuthMode;
  syncUrlWithTab?: boolean;
}

export function NeumorphicAuthScreen({
  initialMode = "LOGIN",
  syncUrlWithTab = false,
}: NeumorphicAuthScreenProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  // Synced with global app theme ("light" default on auth/dashboards, synced via localStorage + theme-change)
  const [darkSurface, setDarkSurface] = useState<boolean>(false);

  useEffect(() => {
    const syncTheme = () => {
      const stored = localStorage.getItem("theme");
      setDarkSurface(stored === "dark");
    };
    syncTheme();
    window.addEventListener("theme-change", syncTheme);
    return () => window.removeEventListener("theme-change", syncTheme);
  }, []);

  const toggleSurfaceTheme = () => {
    const nextDark = !darkSurface;
    setDarkSurface(nextDark);
    const nextTheme = nextDark ? "dark" : "light";
    localStorage.setItem("theme", nextTheme);
    const root = document.documentElement;
    if (nextDark) {
      root.classList.remove("light");
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [infoNotice, setInfoNotice] = useState<string>("");

  // Auth Fields
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  // Optional Referee Code Flow (preserved for /portal?tab=referee or ?code=...)
  const [refCodeInput, setRefCodeInput] = useState<string>("");
  const [clientBusiness, setClientBusiness] = useState<string>("");
  const [refereeSubmitted, setRefereeSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!searchParams) return;
    const tab = searchParams.get("tab");
    if (tab === "register") setMode("REGISTER");
    else if (tab === "referee") setMode("REFEREE");
    else if (tab === "login") setMode("LOGIN");

    const preName = searchParams.get("name");
    const preEmail = searchParams.get("email");
    const prePhone = searchParams.get("phone");
    if (preName) setName(preName);
    if (preEmail) setEmail(preEmail);
    if (prePhone) setPhone(prePhone);

    const code = searchParams.get("code");
    if (code) {
      setRefCodeInput(code);
      setMode("REFEREE");
    }
  }, [searchParams]);

  const switchMode = (next: AuthMode) => {
    setError("");
    setInfoNotice("");
    if (syncUrlWithTab) {
      setMode(next);
    } else if (next === "LOGIN") {
      router.push("/login");
    } else if (next === "REGISTER") {
      router.push("/register");
    } else {
      router.push("/portal?tab=referee");
    }
  };

  const signInAndRedirect = (user: any, isNew = false) => {
    localStorage.setItem("xtrem_user_id", user.id);
    localStorage.setItem("xtrem_user_name", user.name);
    localStorage.setItem("xtrem_user_role", user.role);
    localStorage.setItem("xtrem_user_code", user.referralCode);
    window.dispatchEvent(new Event("xtrem-auth-change"));
    if (user.role === "ADMIN") {
      router.push("/admin");
    } else {
      router.push(isNew ? "/dashboard?welcome=1" : "/dashboard");
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfoNotice("");
    setLoading(true);

    try {
      const res = await fetch("/api/platform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "LOGIN"
            ? { action: "LOGIN", email: email.trim(), password }
            : {
                action: "REGISTER_AFFILIATE",
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                password: password || "password123",
                accountName: name.trim().toUpperCase(),
              }
        ),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed. Please check details.");
        setLoading(false);
        return;
      }

      signInAndRedirect(data.user, mode === "REGISTER");
    } catch {
      setError("Network error while connecting. Please try again.");
      setLoading(false);
    }
  };

  const handleRefereeWhatsapp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleanCode = refCodeInput.trim().toLowerCase();
    if (!cleanCode) {
      setError("Please enter the referral code given to you.");
      return;
    }
    if (!clientBusiness.trim()) {
      setError("Please enter your name or business name.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/platform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "SUBMIT_REFERRAL_CODE",
          referralCode: cleanCode,
          businessName: clientBusiness,
          contactName: clientBusiness,
          contactPhone: "",
          contactEmail: "",
          notes: "Client entered referral code on portal and clicked WhatsApp chat.",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid referral code. Please check the code.");
        setLoading(false);
        return;
      }

      const companyPhone = "2349030001851";
      const msg = `Hello IDENTIFINE,\n\nI was referred with code *${cleanCode.toUpperCase()}*.\n• Name / Business: ${clientBusiness}`;
      const whatsappUrl = `https://wa.me/${companyPhone}?text=${encodeURIComponent(msg)}`;
      const newWin = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (!newWin || newWin.closed || typeof newWin.closed === "undefined") {
        window.location.href = whatsappUrl;
      }
      setRefereeSubmitted(true);
    } catch {
      setError("Could not connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setError("");
    setInfoNotice(
      "Need a password reset? Contact Identifine Support on WhatsApp (+234 903 000 1851) for instant verification."
    );
  };

  const handleQuickSocialClick = (provider: string) => {
    setError("");
    if (provider === "REFEREE") {
      setMode("REFEREE");
      return;
    }
    setInfoNotice(
      `${provider} quick sign-in uses your registered email above — enter your email & password to continue.`
    );
  };

  // Shared tactile input pill style (crisp pearl-gray vs obsidian-gray)
  const inputPillStyle: React.CSSProperties = darkSurface
    ? {
        background: "linear-gradient(145deg, #222429 0%, #191B1F 100%)",
        border: "1.5px solid rgba(255, 255, 255, 0.12)",
        boxShadow:
          "0 12px 26px -8px rgba(0, 0, 0, 0.75), inset 0 1px 2px rgba(255, 255, 255, 0.06)",
      }
    : {
        background: "linear-gradient(145deg, #F7F8FA 0%, #ECEDF0 100%)",
        border: "1.5px solid rgba(255, 255, 255, 0.96)",
        boxShadow:
          "0 12px 26px -8px rgba(0, 0, 0, 0.10), -6px -6px 18px rgba(255, 255, 255, 0.95), inset 0 2px 4px rgba(255, 255, 255, 0.9)",
      };

  const squircleTileStyle: React.CSSProperties = darkSurface
    ? {
        background: "linear-gradient(145deg, #25272C 0%, #1B1C20 100%)",
        border: "1.5px solid rgba(255, 255, 255, 0.12)",
        boxShadow:
          "0 12px 24px -6px rgba(0, 0, 0, 0.75), inset 0 1px 1px rgba(255, 255, 255, 0.08)",
      }
    : {
        background: "linear-gradient(145deg, #FAFAFB 0%, #EAECEF 100%)",
        border: "1.5px solid rgba(255, 255, 255, 0.96)",
        boxShadow:
          "0 14px 26px -8px rgba(0, 0, 0, 0.12), -6px -6px 16px rgba(255, 255, 255, 0.96)",
      };

  // Sculpted 3D Dark-Gray CTA Pill Style
  const ctaPillStyle: React.CSSProperties = darkSurface
    ? {
        background:
          "linear-gradient(95deg, #4B5563 0%, #374151 55%, #1F2937 100%)",
        boxShadow:
          "0 14px 28px -8px rgba(0, 0, 0, 0.75), 0 3px 0 #111827, inset 0 2px 2px rgba(255, 255, 255, 0.22)",
      }
    : {
        background:
          "linear-gradient(95deg, #4B5563 0%, #374151 55%, #1F2937 100%)",
        boxShadow:
          "0 14px 28px -8px rgba(31, 41, 55, 0.48), 0 3px 0 #111827, inset 0 2px 2px rgba(255, 255, 255, 0.24)",
      };

  return (
    <div
      className={`neumorphic-auth ${
        darkSurface ? "neumorphic-auth-dark" : "neumorphic-auth-light"
      } relative min-h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto flex flex-col items-center justify-start sm:justify-center px-5 sm:px-6 pt-4 pb-[max(2.25rem,env(safe-area-inset-bottom))] sm:py-12 select-none transition-colors duration-500`}
      style={{
        background: darkSurface
          ? "linear-gradient(155deg, #131417 0%, #191B1F 52%, #111215 100%)"
          : "linear-gradient(155deg, #F9FAFB 0%, #F0F1F4 50%, #E5E7EB 100%)",
      }}
    >
      {/* =====================================================================
          SCULPTED 3D LIGHT-GRAY DECORATIVE SPHERES & RINGS
         ===================================================================== */}
      {/* 1. Top-Left Large Sculpted Concentric Light-Gray Rim Disc with Identifine "i" Emblem */}
      <div
        className="pointer-events-none absolute -top-28 -left-28 sm:-top-28 sm:-left-24 h-56 w-56 sm:h-80 sm:w-80 rounded-full z-10"
        style={{
          background: darkSurface
            ? "linear-gradient(145deg, #2E3138 0%, #1D1F24 65%, #3F434C 100%)"
            : "linear-gradient(145deg, #F5F6F8 0%, #DCDFE5 70%, #C7CBD3 100%)",
          boxShadow: darkSurface
            ? "0 28px 60px rgba(0, 0, 0, 0.5)"
            : "0 28px 60px rgba(107, 114, 128, 0.22)",
          padding: "20px",
        }}
      >
        <div
          className="relative h-full w-full rounded-full"
          style={{
            background: darkSurface
              ? "linear-gradient(145deg, #1C1E22 0%, #141518 100%)"
              : "linear-gradient(145deg, #FAFAFB 0%, #EBEEF2 100%)",
            border: darkSurface
              ? "2px solid rgba(255, 255, 255, 0.12)"
              : "2px solid rgba(255, 255, 255, 0.96)",
            boxShadow: darkSurface
              ? "inset 0 8px 20px rgba(255, 255, 255, 0.04)"
              : "0 12px 28px rgba(107, 114, 128, 0.22), inset 0 4px 12px rgba(255, 255, 255, 0.95)",
          }}
        >
          <img
            src="/identifine-icon.png"
            alt="Identifine"
            className="absolute left-[132px] top-[132px] sm:left-[162px] sm:top-[170px] -translate-x-1/2 -translate-y-1/2 h-12 sm:h-16 w-auto object-contain drop-shadow-md"
          />
        </div>
      </div>

      {/* 2. Right-Middle Floating 3D Soft Light-Gray Sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-[20%] h-28 w-28 sm:h-36 sm:w-36 rounded-full"
        style={{
          background: darkSurface
            ? "linear-gradient(135deg, #2C2F36 0%, #1A1C20 75%)"
            : "linear-gradient(135deg, #FFFFFF 0%, #DFE2E7 65%, #CFD3DA 100%)",
          border: darkSurface
            ? "1.5px solid rgba(255, 255, 255, 0.1)"
            : "2px solid rgba(255, 255, 255, 0.9)",
          boxShadow: darkSurface
            ? "-14px 20px 38px rgba(0, 0, 0, 0.7)"
            : "-12px 20px 36px rgba(107, 114, 128, 0.18)",
        }}
      />

      {/* 3. Bottom-Left Sculpted Light-Gray Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-52 w-52 sm:h-64 sm:w-64 rounded-full"
        style={{
          background: darkSurface
            ? "linear-gradient(145deg, #272A30 0%, #15171A 100%)"
            : "linear-gradient(145deg, #D5D8DF 0%, #F1F2F5 100%)",
          padding: "16px",
          boxShadow: darkSurface
            ? "0 -12px 36px rgba(0, 0, 0, 0.45)"
            : "0 -10px 32px rgba(107, 114, 128, 0.15)",
        }}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: darkSurface ? "#16181C" : "#ECEEF2",
            border: darkSurface
              ? "1.5px solid rgba(255, 255, 255, 0.1)"
              : "2px solid rgba(255, 255, 255, 0.92)",
          }}
        />
      </div>

      {/* 4. Bottom-Right Sweeping 3D Light-Gray Wave + Editorial Tag */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 sm:h-80 sm:w-80 rounded-full"
        style={{
          background: darkSurface
            ? "linear-gradient(145deg, #24262C 0%, #15161A 100%)"
            : "linear-gradient(145deg, #FFFFFF 0%, #E3E5EA 100%)",
          border: darkSurface
            ? "2px solid rgba(255, 255, 255, 0.1)"
            : "3px solid rgba(255, 255, 255, 0.96)",
          boxShadow: darkSurface
            ? "-16px -16px 42px rgba(0, 0, 0, 0.7)"
            : "-14px -14px 36px rgba(107, 114, 128, 0.14)",
        }}
      />
      <div
        aria-hidden="true"
        className={`hidden sm:flex flex-col pointer-events-none absolute bottom-5 right-6 z-10 text-[9px] font-bold uppercase tracking-[0.2em] leading-[1.45] ${
          darkSurface ? "text-neutral-400" : "text-neutral-500"
        }`}
      >
        <span>MORE</span>
        <span>THAN</span>
        <span>IDENTITY</span>
        <span
          className={`mt-1.5 h-[2px] w-4 rounded-full ${
            darkSurface ? "bg-neutral-400" : "bg-neutral-400"
          }`}
        />
      </div>

      {/* =====================================================================
          TOP BAR: IN-FLOW ON MOBILE (ZERO OVERLAP), FLOATING ON DESKTOP
         ===================================================================== */}
      <div className="relative sm:fixed sm:top-6 sm:inset-x-6 z-30 w-full max-w-[400px] sm:max-w-none flex items-center justify-between mb-4 sm:mb-0">
        <Link
          href="/"
          aria-label="Back to home"
          style={squircleTileStyle}
          className={`h-10 w-10 sm:h-11 sm:w-11 rounded-2xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95 ${
            darkSurface ? "text-neutral-200" : "text-neutral-800"
          }`}
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.3]" />
        </Link>

        <button
          type="button"
          onClick={toggleSurfaceTheme}
          aria-label={darkSurface ? "Switch to Light Mode" : "Switch to Dark Mode"}
          title={darkSurface ? "Switch to Light Mode" : "Switch to Dark Mode"}
          style={squircleTileStyle}
          className={`h-10 sm:h-11 px-3 sm:px-3.5 rounded-2xl flex items-center justify-center gap-1.5 text-xs font-bold transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
            darkSurface ? "text-neutral-100" : "text-neutral-800"
          }`}
        >
          {darkSurface ? (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-neutral-700" />
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>
      </div>

      {/* =====================================================================
          MAIN CENTER COLUMN
         ===================================================================== */}
      <div className="relative z-20 w-full max-w-[390px] flex flex-col items-center my-auto">
        {/* HEADLINE & SPACED SUBTITLE */}
        <div className="mt-2 sm:mt-4 text-center">
          <h1
            className={`text-[30px] sm:text-[34px] font-extrabold tracking-tight leading-tight ${
              darkSurface ? "text-white" : "text-neutral-900"
            }`}
          >
            {mode === "LOGIN"
              ? "Welcome Back"
              : mode === "REGISTER"
              ? "Create Account"
              : "Apply Referral"}
          </h1>
          <p
            className={`mt-1.5 text-xs sm:text-[13px] font-medium tracking-[0.22em] ${
              darkSurface ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            {mode === "LOGIN"
              ? "Sign in to continue"
              : mode === "REGISTER"
              ? "Sign up to start earning"
              : "Enter your partner code"}
          </p>
        </div>

        {/* Error / Info Alert Banner */}
        {error && (
          <div className="mt-5 w-full rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-600 dark:text-red-300 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {infoNotice && (
          <div
            className={`mt-5 w-full rounded-2xl border px-4 py-3 text-xs font-medium flex items-center gap-2.5 ${
              darkSurface
                ? "border-neutral-600 bg-neutral-800/90 text-neutral-200"
                : "border-neutral-300 bg-neutral-100 text-neutral-800"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 text-neutral-600 dark:text-neutral-300" />
            <span>{infoNotice}</span>
          </div>
        )}

        {/* =================================================================
            3. FORM INPUT PILLS & SCULPTED LIGHT-GRAY CTA
           ================================================================= */}
        {mode === "REFEREE" ? (
          refereeSubmitted ? (
            <div
              style={inputPillStyle}
              className="mt-6 w-full rounded-3xl p-6 text-center space-y-3"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-neutral-800">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2
                className={`text-lg font-extrabold ${
                  darkSurface ? "text-white" : "text-neutral-900"
                }`}
              >
                Code Verified!
              </h2>
              <p
                className={`text-xs leading-relaxed ${
                  darkSurface ? "text-neutral-300" : "text-neutral-600"
                }`}
              >
                Code{" "}
                <strong className="font-mono">
                  {refCodeInput.trim().toUpperCase()}
                </strong>{" "}
                has been linked to <strong>{clientBusiness}</strong>. Continue
                your order on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => setRefereeSubmitted(false)}
                className={`text-xs font-bold hover:underline ${
                  darkSurface ? "text-neutral-200" : "text-neutral-700"
                }`}
              >
                Enter another code
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleRefereeWhatsapp}
              className="mt-6 w-full space-y-3.5"
            >
              <div
                style={inputPillStyle}
                className="flex items-center gap-3.5 rounded-[22px] px-5 py-3.5 sm:py-4"
              >
                <Tag
                  className={`w-5 h-5 shrink-0 ${
                    darkSurface ? "text-neutral-400" : "text-neutral-500"
                  }`}
                />
                <input
                  type="text"
                  required
                  placeholder="Referral Code (e.g. LOVEOLAO-114)"
                  value={refCodeInput}
                  onChange={(e) => setRefCodeInput(e.target.value)}
                  className={`w-full bg-transparent text-sm font-mono uppercase focus:outline-none ${
                    darkSurface
                      ? "text-white placeholder-neutral-400"
                      : "text-neutral-900 placeholder-neutral-500"
                  }`}
                />
              </div>

              <div
                style={inputPillStyle}
                className="flex items-center gap-3.5 rounded-[22px] px-5 py-3.5 sm:py-4"
              >
                <User
                  className={`w-5 h-5 shrink-0 ${
                    darkSurface ? "text-neutral-400" : "text-neutral-500"
                  }`}
                />
                <input
                  type="text"
                  required
                  placeholder="Your Name or Business Name"
                  value={clientBusiness}
                  onChange={(e) => setClientBusiness(e.target.value)}
                  className={`w-full bg-transparent text-sm font-medium focus:outline-none ${
                    darkSurface
                      ? "text-white placeholder-neutral-400"
                      : "text-neutral-900 placeholder-neutral-500"
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={ctaPillStyle}
                className="relative mt-2 flex h-[52px] sm:h-[58px] w-full items-center justify-center rounded-full border border-neutral-500/40 px-6 text-base font-bold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                <span>{loading ? "Connecting..." : "Apply & Chat"}</span>
                <span className="absolute right-2.5 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 shadow-inner">
                  <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
                </span>
              </button>
            </form>
          )
        ) : (
          <form
            onSubmit={handleAuthSubmit}
            className="mt-6 w-full space-y-3.5"
          >
            {mode === "REGISTER" && (
              /* Full Name Pill */
              <div
                style={inputPillStyle}
                className="flex items-center gap-3.5 rounded-[22px] px-5 py-3.5 sm:py-4"
              >
                <User
                  className={`w-5 h-5 shrink-0 stroke-[1.9] ${
                    darkSurface ? "text-neutral-400" : "text-neutral-500"
                  }`}
                />
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full bg-transparent text-sm font-medium focus:outline-none ${
                    darkSurface
                      ? "text-white placeholder-neutral-400"
                      : "text-neutral-900 placeholder-neutral-500"
                  }`}
                />
              </div>
            )}

            {/* Email / Username Pill */}
            <div
              style={inputPillStyle}
              className="flex items-center gap-3.5 rounded-[22px] px-5 py-3.5 sm:py-4"
            >
              {mode === "REGISTER" ? (
                <Mail
                  className={`w-5 h-5 shrink-0 stroke-[1.9] ${
                    darkSurface ? "text-neutral-400" : "text-neutral-500"
                  }`}
                />
              ) : (
                <User
                  className={`w-5 h-5 shrink-0 stroke-[1.9] ${
                    darkSurface ? "text-neutral-400" : "text-neutral-500"
                  }`}
                />
              )}
              <input
                type="email"
                required
                placeholder={
                  mode === "LOGIN" ? "Username or Email" : "Email Address"
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-transparent text-sm font-medium focus:outline-none ${
                  darkSurface
                    ? "text-white placeholder-neutral-400"
                    : "text-neutral-900 placeholder-neutral-500"
                }`}
              />
            </div>

            {/* Password Pill with Eye Toggle */}
            <div
              style={inputPillStyle}
              className="flex items-center gap-3.5 rounded-[22px] px-5 py-3.5 sm:py-4"
            >
              <Lock
                className={`w-5 h-5 shrink-0 stroke-[1.9] ${
                  darkSurface ? "text-neutral-400" : "text-neutral-500"
                }`}
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-transparent text-sm font-medium focus:outline-none ${
                  darkSurface
                    ? "text-white placeholder-neutral-400"
                    : "text-neutral-900 placeholder-neutral-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className={`shrink-0 transition cursor-pointer ${
                  darkSurface
                    ? "text-neutral-400 hover:text-white"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                {showPassword ? (
                  <Eye className="w-5 h-5 stroke-[1.9]" />
                ) : (
                  <EyeOff className="w-5 h-5 stroke-[1.9]" />
                )}
              </button>
            </div>

            {/* Remember Me Checkbox + Forgot Password / Mode Link */}
            <div className="flex items-center justify-between px-1 pt-1">
              <button
                type="button"
                onClick={() => setRememberMe(!rememberMe)}
                className="inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-md transition"
                  style={
                    rememberMe
                      ? {
                          background:
                            "linear-gradient(145deg, #4B5563 0%, #1F2937 100%)",
                          border: "1px solid rgba(255,255,255,0.25)",
                          boxShadow: "0 3px 8px rgba(0, 0, 0, 0.28)",
                        }
                      : {
                          background: darkSurface ? "#222429" : "#ECEEF2",
                          border: "1.5px solid #4B5563",
                        }
                  }
                >
                  {rememberMe && (
                    <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                  )}
                </span>
                <span
                  className={`text-xs sm:text-[13px] font-semibold ${
                    darkSurface ? "text-neutral-300" : "text-neutral-700"
                  }`}
                >
                  {mode === "LOGIN" ? "Remember Me" : "Keep Me Signed In"}
                </span>
              </button>

              {mode === "LOGIN" ? (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className={`text-xs sm:text-[13px] font-bold hover:underline cursor-pointer ${
                    darkSurface ? "text-neutral-300" : "text-neutral-700"
                  }`}
                >
                  Forgot Password?
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => switchMode("REFEREE")}
                  className={`text-xs sm:text-[13px] font-bold hover:underline cursor-pointer ${
                    darkSurface ? "text-neutral-300" : "text-neutral-700"
                  }`}
                >
                  Have a Code?
                </button>
              )}
            </div>

            {/* 4. SCULPTED 3D DARK-GRAY PILL CTA BUTTON WITH RIGHT CIRCLE ARROW */}
            <div className="pt-1.5">
              <button
                type="submit"
                disabled={loading}
                style={ctaPillStyle}
                className="relative flex h-[54px] sm:h-[60px] w-full items-center justify-center rounded-full border border-neutral-500/40 px-6 text-base sm:text-[17px] font-bold tracking-wide text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                <span>
                  {loading
                    ? mode === "LOGIN"
                      ? "Signing In..."
                      : "Creating Account..."
                    : mode === "LOGIN"
                    ? "Login"
                    : "Sign Up"}
                </span>
                <span className="absolute right-2.5 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 shadow-inner">
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white stroke-[2.4]" />
                </span>
              </button>
            </div>
          </form>
        )}

        {/* =================================================================
            5. "OR CONTINUE WITH" DARK-GRAY DIVIDER + FULL-COLOR SOCIAL SQUIRCLES
           ================================================================= */}
        <div className="mt-6 sm:mt-7 w-full flex items-center gap-3 px-2">
          <div className="h-[1.5px] flex-1 bg-[#4B5563]" />
          <span
            className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] ${
              darkSurface ? "text-neutral-300" : "text-[#374151]"
            }`}
          >
            OR CONTINUE WITH
          </span>
          <div className="h-[1.5px] flex-1 bg-[#4B5563]" />
        </div>

        {/* 3 Raised Neumorphic Social Squircles — Full Official Brand Colors */}
        <div className="mt-4 sm:mt-5 flex items-center justify-center gap-4 sm:gap-5">
          {/* Google Full-Color Squircle */}
          <button
            type="button"
            onClick={() => handleQuickSocialClick("Google")}
            aria-label="Continue with Google"
            style={squircleTileStyle}
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-[20px] flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3 14.7 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-1.8H12z"
              />
              <path
                fill="#34A853"
                d="M3.2 7.3l3.2 2.4C7.2 7.4 9.4 5.7 12 5.7c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3 14.7 2 12 2 8.1 2 4.8 4.2 3.2 7.3z"
              />
              <path
                fill="#FBBC05"
                d="M12 22c2.6 0 4.8-.9 6.4-2.4l-3-2.5c-.8.6-1.9 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2l-3.2 2.5C4.8 19.7 8.1 22 12 22z"
              />
              <path
                fill="#4285F4"
                d="M21.6 12.2c0-.7-.1-1.2-.2-1.8H12v3.9h5.5c-.3 1.3-1.1 2.4-2.1 3.1l3 2.5c1.8-1.6 3.2-4.1 3.2-7.7z"
              />
            </svg>
          </button>

          {/* WhatsApp Full-Color Green Squircle (Opens Referral Code / WhatsApp) */}
          <button
            type="button"
            onClick={() => handleQuickSocialClick("REFEREE")}
            title="Have a Referral Code?"
            aria-label="Enter a Partner Referral Code"
            style={squircleTileStyle}
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-[20px] flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <div
              style={{ backgroundColor: "#25D366" }}
              className="h-9 w-9 rounded-full flex items-center justify-center shadow-sm"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="#FFFFFF"
                className="h-5 w-5 shrink-0"
              >
                <path d="M12.03 2C6.51 2 2.04 6.48 2.04 12c0 1.97.57 3.81 1.56 5.36L2 22l4.78-1.54A9.93 9.93 0 0 0 12.03 22c5.52 0 9.99-4.48 9.99-10S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.93 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
              </svg>
            </div>
          </button>

          {/* Facebook Full-Color Blue Squircle */}
          <button
            type="button"
            onClick={() => handleQuickSocialClick("Facebook")}
            aria-label="Continue with Facebook"
            style={squircleTileStyle}
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-[20px] flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#1877F2]">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
            </svg>
          </button>
        </div>

        {/* Seamless Login <-> Sign Up Switcher */}
        <div
          className={`mt-6 text-xs sm:text-[13px] font-semibold ${
            darkSurface ? "text-neutral-400" : "text-neutral-600"
          }`}
        >
          {mode === "LOGIN" ? (
            <>
              New partner?{" "}
              <button
                type="button"
                onClick={() => switchMode("REGISTER")}
                className={`font-extrabold underline underline-offset-4 cursor-pointer ${
                  darkSurface ? "text-neutral-200" : "text-neutral-800"
                }`}
              >
                Create Account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => switchMode("LOGIN")}
                className={`font-extrabold underline underline-offset-4 cursor-pointer ${
                  darkSurface ? "text-neutral-200" : "text-neutral-800"
                }`}
              >
                Sign In
              </button>
            </>
          )}
        </div>

        {/* 6. BOTTOM SPACED TAGLINE */}
        <div
          className={`mt-6 text-center text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] ${
            darkSurface ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          REFER &nbsp;&bull;&nbsp; COMPETE &nbsp;&bull;&nbsp; GROW TOGETHER
        </div>
      </div>
    </div>
  );
}
