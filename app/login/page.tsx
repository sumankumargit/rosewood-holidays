"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FloatingInput } from "@/components/ui/FloatingField";
import { usePreferences } from "@/lib/preferences";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = usePreferences();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email, password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not sign in.");
      loginDemo(json.user.name, json.user.email);
      router.push("/profile");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative flex min-h-[88svh] items-center justify-center overflow-hidden bg-primary-dark px-4 pt-24 pb-20">
      <Image
        src="/images/travel/photo-1512453979798-5ea266f8880c.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.75)_0%,rgb(26_6_14_/_0.92)_100%)]" />
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[30px] border border-white/12 bg-surface shadow-[var(--shadow-raised)] md:grid-cols-[1.05fr_1fr]">
        <div className="hidden flex-col justify-between [background-image:var(--grad-burgundy)] p-9 text-canvas md:flex">
          <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={180} height={60} className="h-11 w-auto self-start rounded-xl bg-white px-2.5 py-1.5 object-contain" />
          <div>
            <p className="rw-overline rw-overline-light mb-3">Welcome back</p>
            <h2 className="font-serif text-[38px] leading-[1.05] text-white">Your journeys, saved in one place.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#e9ddd2]">
              Complete your traveller profile once, track every request and reach your designer faster.
            </p>
          </div>
          <p className="text-[11px] tracking-wide text-[#c9b8a9]">Considered journeys, arranged around you.</p>
        </div>

        <div className="p-8 md:p-10">
          <h1 className="font-serif text-[34px] leading-tight text-primary-dark">Sign in</h1>
          <p className="mt-1 text-sm text-text-muted">Use the email and password you registered with.</p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <FloatingInput label="Email address" type="email" value={email} onChange={setEmail} required />
            <FloatingInput label="Password" type="password" value={password} onChange={setPassword} required />
            {error && (
              <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">{error}</p>
            )}
            <button type="submit" disabled={busy} className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full disabled:opacity-60">
              {busy ? "Signing in…" : "Sign in"}
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-text-muted">
            New to RoseWood?{" "}
            <Link href="/register" className="font-semibold text-primary hover:underline">Create an account</Link>
          </p>
          <p className="mt-3 rounded-xl bg-sand px-4 py-3 text-center text-[11px] leading-relaxed text-text-muted">
            Preview account: <strong className="text-primary-dark">ananya@example.com</strong> · password <strong className="text-primary-dark">demo1234</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
