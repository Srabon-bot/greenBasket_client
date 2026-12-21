"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import type { Profile } from "@/lib/dashboard-types";

/** Edit name, phone, address and photo URL; email/role are read-only. */
export function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [image, setImage] = useState(profile.image ?? "");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      address: String(form.get("address") ?? "").trim(),
      image: image.trim() || null,
    };
    if (payload.name.length < 2) {
      toast.error("Name must be at least 2 characters.");
      return;
    }
    if (payload.image && !/^https?:\/\//.test(payload.image)) {
      toast.error("Photo URL must start with http(s)://");
      return;
    }
    setBusy(true);
    try {
      await apiRequest("/profile", { method: "PATCH", body: JSON.stringify(payload) });
      toast.success("Profile updated");
      router.refresh();
    } catch (error) {
      toast.error("Could not update profile", {
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel dash-form" onSubmit={submit}>
      <div className="profile-head">
        <span className="avatar big" aria-hidden="true">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="" />
          ) : (
            (profile.name || profile.email).charAt(0).toUpperCase()
          )}
        </span>
        <div>
          <b>{profile.name || profile.email}</b>
          <p className="muted small" style={{ margin: 0 }}>
            {profile.email} · {profile.role}
            {profile.storeName ? ` · ${profile.storeName}` : ""} · <span className={`chip pay-${profile.status === "active" ? "paid" : "failed"}`}>{profile.status}</span>
          </p>
        </div>
      </div>

      <div className="field">
        <label htmlFor="pr-name">Name</label>
        <input id="pr-name" name="name" defaultValue={profile.name} minLength={2} maxLength={80} required />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="pr-phone">Phone</label>
          <input id="pr-phone" name="phone" defaultValue={profile.phone} maxLength={30} inputMode="tel" />
        </div>
        <div className="field">
          <label htmlFor="pr-image">Photo URL</label>
          <input id="pr-image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://…" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="pr-address">Address</label>
        <textarea id="pr-address" name="address" rows={2} defaultValue={profile.address} maxLength={300} />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-solid" disabled={busy}>{busy ? "Saving…" : "Save profile"}</button>
      </div>
    </form>
  );
}
