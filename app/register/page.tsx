"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FloatingInput } from "@/components/ui/FloatingField";
import { usePreferences } from "@/lib/preferences";

export default function RegisterPage() {
  const router = useRouter();
  const { loginDemo } = usePreferences();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex min-h-[82svh] items-center justify-center bg-canvas px-4 pt-24 pb-16">
      <div className="w-full max-w-md rounded-[24px] border border-border bg-surface p-8 shadow-[var(--shadow-raised)]">
        <div className="mb-6 text-center">
          <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={180} height={60} className="mx-auto h-11 w-auto object-contain" />
          <h1 className="rw-h2 mt-4 text-primary-dark">Create account</h1>
          <p className="mt-1 text-xs text-text-muted">Demo preview profile saved only in your browser.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loginDemo(name, email);
            router.push("/my-trips");
          }}
          className="space-y-4"
        >
          <FloatingInput label="Full name" value={name} onChange={setName} required />
          <FloatingInput label="Email address" type="email" value={email} onChange={setEmail} required />
          <FloatingInput label="Password" type="password" value={password} onChange={setPassword} required />
          <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full">
            Register (demo)
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
