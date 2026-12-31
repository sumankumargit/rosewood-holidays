"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FloatingInput } from "@/components/ui/FloatingField";
import { usePreferences } from "@/lib/preferences";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = usePreferences();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex min-h-[82svh] items-center justify-center bg-canvas px-4 pt-24 pb-16">
      <div className="w-full max-w-md rounded-[24px] border border-border bg-surface p-8 shadow-[var(--shadow-raised)]">
        <div className="mb-6 text-center">
          <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={180} height={60} className="mx-auto h-11 w-auto object-contain" />
          <h1 className="rw-h2 mt-4 text-primary-dark">Sign in</h1>
          <p className="mt-1 text-xs text-text-muted">Demo client-side session — real hashed auth required before live launch.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fallbackName = email.split("@")[0] || "Traveller";
            loginDemo(fallbackName, email);
            router.push("/my-trips");
          }}
          className="space-y-4"
        >
          <FloatingInput label="Email address" type="email" value={email} onChange={setEmail} required />
          <FloatingInput label="Password" type="password" value={password} onChange={setPassword} required />
          <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full">
            Sign in (demo)
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted">
          New to RoseWood?{" "}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
