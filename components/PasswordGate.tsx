"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import HeatField from "@/components/landing/HeatField";

// Each protected page has its own storage key so they're independently unlocked
interface PasswordGateProps {
  password: string;
  storageKey: string;
  projectName: string;
  /** Replaces the default NDA line under the title. */
  note?: React.ReactNode;
  children: React.ReactNode;
}

export default function PasswordGate({
  password,
  storageKey,
  projectName,
  note,
  children,
}: PasswordGateProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [checked, setChecked] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shaking, setShaking] = useState(false);
  const reduce = !!useReducedMotion();

  // Check if already unlocked in this session
  useEffect(() => {
    if (sessionStorage.getItem(storageKey) === "1") {
      setUnlocked(true);
    }
    setChecked(true);
  }, [storageKey]);

  function attempt() {
    if (input.trim().toLowerCase() === password.toLowerCase()) {
      sessionStorage.setItem(storageKey, "1");
      setError(false);
      setUnlocked(true);
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setInput("");
    }
  }

  // Don't flash gate before session check completes
  if (!checked) return null;
  if (unlocked) return <>{children}</>;

  return (
    <AnimatePresence>
      <CustomCursor />
      <motion.div
        key="gate"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#f4f1ec] px-6 text-[#141216]"
      >
        {/* The pointer leaves heat behind it, like everywhere else on the site. */}
        <div className="absolute inset-0">
          <HeatField tone="light" cell={9} cool={0.975} ceiling={0.55} reduce={reduce} />
        </div>

        <motion.div
          animate={shaking ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.45 }}
          className="relative w-full max-w-md"
        >
          <p className="flex items-center gap-2 text-[13px] text-black/50">
            <Lock size={13} strokeWidth={1.6} /> Protected case study
          </p>
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.6rem)] font-light leading-[1] tracking-[-0.03em]">{projectName}</h1>
          <p className="mt-5 max-w-[36ch] text-[16px] font-light leading-relaxed text-black/60">
            {note ?? (
              <>
                This one is under NDA.{" "}
                <a href="mailto:pyellapu@umd.edu" className="text-black underline decoration-black/25 underline-offset-4 transition hover:decoration-black">
                  Write to me
                </a>{" "}
                and I&apos;ll share access.
              </>
            )}
          </p>

          <div className="relative mt-10">
            <input
              type={showPassword ? "text" : "password"}
              value={input}
              onChange={(e) => { setInput(e.target.value); setError(false); }}
              onKeyDown={(e) => e.key === "Enter" && attempt()}
              placeholder="Password"
              autoFocus
              aria-label="Password"
              style={{ borderRadius: 9999, outline: "none" }}
              className={`w-full rounded-full border bg-white/70 py-4 pl-6 pr-28 text-[16px] font-light text-[#141216] outline-none backdrop-blur transition placeholder:text-black/35 ${
                error ? "border-[#e0532b]" : "border-black/15 focus:border-black/60 focus:shadow-[0_0_0_4px_rgba(224,83,43,0.18)]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-16 top-1/2 -translate-y-1/2 text-black/40 transition hover:text-black"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} strokeWidth={1.6} /> : <Eye size={16} strokeWidth={1.6} />}
            </button>
            <button
              onClick={attempt}
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#141216] text-white transition hover:bg-[#e0532b]"
              aria-label="Unlock"
            >
              <ArrowRight size={16} strokeWidth={1.8} />
            </button>
          </div>

          {error && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 pl-6 text-[13px] text-[#c2401c]">
              That&apos;s not it. Try again, or write to me for access.
            </motion.p>
          )}

          <a href="/#work" className="mt-12 inline-block text-[14px] font-light text-black/50 transition hover:text-black">
            &larr; Back to work
          </a>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
