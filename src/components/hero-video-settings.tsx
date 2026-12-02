"use client";
import { useId, useState } from "react";
import {
  validateHeroVideoFile,
  validateBrowserVideo,
  type HeroVideoAsset,
} from "@/lib/hero-video";
export function HeroVideoSettings({
  title,
  uploadLabel,
  value,
  busy,
  disabled,
  onBusyChange,
  onSave,
}: {
  title: string;
  uploadLabel: string;
  value?: HeroVideoAsset;
  busy: boolean;
  disabled: boolean;
  onBusyChange: (busy: boolean) => void;
  onSave: (video: HeroVideoAsset | null) => Promise<void>;
}) {
  const heading = useId();
  const [error, setError] = useState("");
  async function upload(file: File) {
    onBusyChange(true);
    setError("");
    try {
      await validateHeroVideoFile(file);
      await validateBrowserVideo(file);
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/upload-video", {
        method: "POST",
        body,
      });
      const data = await response.json();
      if (!response.ok) throw Error(data.error || "Video yüklenemedi.");
      await onSave(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Video kaydedilemedi.");
    } finally {
      onBusyChange(false);
    }
  }
  return (
    <section className="analytics-card" aria-labelledby={heading}>
      <h3 id={heading}>{title}</h3>
      <p>
        MP4 (H.264) veya WebM · En fazla 50 MB. Video sessiz ve döngüde oynar.
      </p>
      <label>
        {uploadLabel}
        <input
          type="file"
          accept="video/mp4,video/webm"
          disabled={disabled}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void upload(file);
          }}
        />
      </label>
      {value && (
        <>
          <p>{value.name}</p>
          <button
            type="button"
            className="button secondary"
            disabled={disabled}
            onClick={async () => {
              onBusyChange(true);
              try {
                await onSave(null);
                setError("");
              } catch (e) {
                setError(e instanceof Error ? e.message : "Kaydedilemedi.");
              } finally {
                onBusyChange(false);
              }
            }}
          >
            Videoyu kaldır
          </button>
        </>
      )}
      {busy && <p role="status">Video kaydediliyor…</p>}
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <p>Taslağı önizleyip Yayın & sürümler bölümünden yayınlayın.</p>
    </section>
  );
}
