"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Briefcase, Check, LogOut, Save, UserRound } from "lucide-react";
import { formatShortDate } from "@/lib/format";
import { usePreferences } from "@/lib/preferences";

type Profile = {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationality: string;
  city: string;
  userType: string;
  company: string;
  gstin: string;
  passportName: string;
  passportExpiry: string;
  dietary: string;
  emergencyContact: string;
};

const EMPTY: Profile = {
  id: "", name: "", email: "", phone: "", nationality: "", city: "", userType: "B2C",
  company: "", gstin: "", passportName: "", passportExpiry: "", dietary: "", emergencyContact: "",
};

export default function ProfilePage() {
  const { user, logoutDemo, trips, toast, formatPrice } = usePreferences();
  const [profile, setProfile] = useState<Profile>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    let active = true;
    fetch(`/api/users?email=${encodeURIComponent(user.email)}`)
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (!active) return;
        if (ok && j.user) setProfile({ ...EMPTY, ...j.user });
        else setError(j.error || "Could not load profile.");
      })
      .catch(() => active && setError("Could not load profile."))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [user]);

  if (!user) {
    return (
      <div className="bg-canvas pt-[120px] pb-24">
        <div className="rw-container max-w-lg rounded-[28px] border border-border bg-surface p-10 text-center shadow-[var(--shadow-resting)]">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold-text">
            <UserRound className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <h1 className="mt-5 font-serif text-4xl text-primary-dark">Sign in to view your profile</h1>
          <p className="mt-2 text-sm text-text-muted">Your traveller profile, saved trips and preferences live behind your account.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/login" className="rw-btn rw-btn-primary">Sign in</Link>
            <Link href="/register" className="rw-btn rw-btn-secondary">Create account</Link>
          </div>
        </div>
      </div>
    );
  }

  const set = (key: keyof Profile, value: string) => setProfile((p) => ({ ...p, [key]: value }));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update", ...profile, email: user.email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not save profile.");
      setProfile({ ...EMPTY, ...json.user });
      toast("Profile saved.", "success");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const field = "h-12 w-full rounded-[12px] border border-border-input/50 bg-canvas px-4 text-sm text-text focus:border-primary focus:outline-2 focus:outline-gold-text";
  const label = "mb-1.5 block text-[10px] font-bold tracking-[0.18em] text-text-muted uppercase";

  return (
    <div className="bg-canvas pt-[104px] pb-24 md:pt-[120px]">
      <div className="rw-container">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-7">
          <div>
            <p className="rw-overline mb-3">Traveller profile</p>
            <h1 className="rw-h1 text-primary-dark">Hello, {profile.name || user.name}</h1>
            <p className="mt-2 text-sm text-text-muted">
              {profile.email || user.email} · {profile.userType === "B2B" ? "Travel partner (B2B)" : "Guest (B2C)"}
              {profile.id ? ` · Member ${profile.id}` : ""}
            </p>
          </div>
          <button type="button" onClick={logoutDemo} className="rw-btn rw-btn-secondary">
            <LogOut className="h-4 w-4" strokeWidth={1.6} />
            Sign out
          </button>
        </header>

        <div className="mt-9 grid gap-8 lg:grid-cols-12">
          <form onSubmit={save} className="rounded-[28px] border border-border bg-surface p-6 shadow-[var(--shadow-resting)] md:p-8 lg:col-span-8">
            <h2 className="font-serif text-[30px] leading-tight text-primary-dark">Your details</h2>
            <p className="mt-1 text-sm text-text-muted">Used to pre-fill quotes, tickets and visa forms.</p>

            {loading ? (
              <div className="mt-6 space-y-3">
                {[0, 1, 2, 3].map((i) => <div key={i} className="rw-skeleton h-12 rounded-xl" />)}
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pf-name" className={label}>Full name</label>
                  <input id="pf-name" value={profile.name} onChange={(e) => set("name", e.target.value)} required maxLength={80} className={field} />
                </div>
                <div>
                  <label htmlFor="pf-email" className={label}>Email (login)</label>
                  <input id="pf-email" value={profile.email} readOnly className={`${field} opacity-70`} />
                </div>
                <div>
                  <label htmlFor="pf-phone" className={label}>Phone / WhatsApp</label>
                  <input id="pf-phone" value={profile.phone} onChange={(e) => set("phone", e.target.value)} maxLength={30} className={field} />
                </div>
                <div>
                  <label htmlFor="pf-nat" className={label}>Nationality</label>
                  <input id="pf-nat" value={profile.nationality} onChange={(e) => set("nationality", e.target.value)} maxLength={60} className={field} />
                </div>
                <div>
                  <label htmlFor="pf-city" className={label}>City</label>
                  <input id="pf-city" value={profile.city} onChange={(e) => set("city", e.target.value)} maxLength={60} className={field} />
                </div>
                <div>
                  <label htmlFor="pf-type" className={label}>Account type</label>
                  <select id="pf-type" value={profile.userType} onChange={(e) => set("userType", e.target.value)} className={`${field} appearance-none`}>
                    <option value="B2C">Guest (B2C)</option>
                    <option value="B2B">Travel partner (B2B)</option>
                  </select>
                </div>
                {profile.userType === "B2B" && (
                  <>
                    <div>
                      <label htmlFor="pf-company" className={label}>Company</label>
                      <input id="pf-company" value={profile.company} onChange={(e) => set("company", e.target.value)} maxLength={100} className={field} />
                    </div>
                    <div>
                      <label htmlFor="pf-gstin" className={label}>GSTIN</label>
                      <input id="pf-gstin" value={profile.gstin} onChange={(e) => set("gstin", e.target.value)} maxLength={20} className={field} />
                    </div>
                  </>
                )}
                <div>
                  <label htmlFor="pf-passport" className={label}>Passport name</label>
                  <input id="pf-passport" value={profile.passportName} onChange={(e) => set("passportName", e.target.value)} maxLength={100} className={field} />
                </div>
                <div>
                  <label htmlFor="pf-expiry" className={label}>Passport expiry</label>
                  <input id="pf-expiry" type="date" value={profile.passportExpiry} onChange={(e) => set("passportExpiry", e.target.value)} className={field} />
                </div>
                <div>
                  <label htmlFor="pf-diet" className={label}>Dietary preferences</label>
                  <input id="pf-diet" value={profile.dietary} onChange={(e) => set("dietary", e.target.value)} maxLength={100} className={field} />
                </div>
                <div>
                  <label htmlFor="pf-emergency" className={label}>Emergency contact</label>
                  <input id="pf-emergency" value={profile.emergencyContact} onChange={(e) => set("emergencyContact", e.target.value)} maxLength={140} className={field} />
                </div>
              </div>
            )}

            {error && <p role="alert" className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">{error}</p>}

            <button type="submit" disabled={saving || loading} className="rw-btn rw-btn-primary rw-btn-lg rw-shine mt-6 disabled:opacity-60">
              {saving ? "Saving…" : "Save profile"}
              {saving ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" strokeWidth={1.7} />}
            </button>
          </form>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-[28px] [background-image:var(--grad-burgundy)] p-7 text-canvas">
              <p className="rw-overline rw-overline-light mb-3">Member benefits</p>
              <h2 className="font-serif text-[28px] leading-tight text-white">Faster quotes, fewer forms.</h2>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#d5e6ec]">
                {["Passport & preferences saved", "Booking history in one place", "Dedicated designer contact"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ecd093]" strokeWidth={1.8} />
                    {t}
                  </li>
                ))}
              </ul>
              <Link href="/my-trips" className="rw-btn rw-btn-gold mt-6 w-full">View my trips</Link>
            </div>

            <div className="rounded-[28px] border border-border bg-surface p-6">
              <p className="rw-overline mb-3"><Briefcase className="h-4 w-4" strokeWidth={1.5} /> Recent trips</p>
              {trips.length === 0 ? (
                <p className="text-sm text-text-muted">No trips yet. Explore our <Link href="/services/packages" className="font-semibold text-primary underline">holiday packages</Link>.</p>
              ) : (
                <ul className="space-y-3">
                  {trips.slice(0, 4).map((trip) => (
                    <li key={trip.id} className="rounded-2xl bg-canvas p-4">
                      <p className="text-[10px] font-bold tracking-[0.14em] text-gold-text uppercase">{trip.id} · {trip.status}</p>
                      <p className="mt-1 font-serif text-[20px] leading-tight text-primary-dark">{trip.title}</p>
                      <p className="mt-1 text-xs text-text-muted">
                        {trip.place} {trip.checkIn ? `· ${formatShortDate(trip.checkIn)}` : ""} · {formatPrice(trip.totalAmount)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
