"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FloatingInput } from "@/components/ui/FloatingField";
import { usePreferences } from "@/lib/preferences";

export default function RegisterPage() {
  const router = useRouter();
  const { loginDemo } = usePreferences();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
        body: JSON.stringify({ action: "register", name, email, phone, password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not create account.");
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
      <Image src="/images/travel/photo-1514282401047-d79a71a590e8.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.75)_0%,rgb(26_6_14_/_0.92)_100%)]" />
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[30px] border border-white/12 bg-surface shadow-[var(--shadow-raised)] md:grid-cols-[1.05fr_1fr]">
        <div className="hidden flex-col justify-between [background-image:var(--grad-burgundy)] p-9 text-canvas md:flex">
          <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={180} height={60} className="h-11 w-auto self-start rounded-xl bg-white px-2.5 py-1.5 object-contain" />
          <div>
            <p className="rw-overline rw-overline-light mb-3">Create your account</p>
            <h2 className="font-serif text-[38px] leading-[1.05] text-white">A desk that remembers how you travel.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#e9ddd2]">
              Save your passport details, preferences and trips. Travellers and travel partners are both welcome.
            </p>
          </div>
          <p className="text-[11px] tracking-wide text-[#c9b8a9]">B2C guests · B2B travel partners</p>
        </div>

        <div className="p-8 md:p-10">
          <h1 className="font-serif text-[34px] leading-tight text-primary-dark">Create account</h1>
          <p className="mt-1 text-sm text-text-muted">It takes less than a minute.</p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <FloatingInput label="Full name" value={name} onChange={setName} required />
            <FloatingInput label="Email address" type="email" value={email} onChange={setEmail} required />
            <FloatingInput label="Phone / WhatsApp" type="tel" value={phone} onChange={setPhone} />
            <FloatingInput label="Password (min 8 characters)" type="password" value={password} onChange={setPassword} required />
            {error && <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">{error}</p>}
            <button type="submit" disabled={busy} className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full disabled:opacity-60">
              {busy ? "Creating account…" : "Create account"}
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-text-muted">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
