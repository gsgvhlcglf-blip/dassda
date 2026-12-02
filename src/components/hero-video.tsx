"use client";
import { useSiteText } from "./visual-text";
import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { VisualContext, useVisualTranslate } from "@/lib/visual";
import type { Lang } from "@/lib/types";
import { browserVideoBlob } from "@/lib/hero-video";
export function HomeVideo({
  placement = "banner",
  fallback = null,
  lang = "tr",
}: {
  placement?: "banner" | "studio";
  fallback?: ReactNode;
  lang?: Lang;
}) {
  const fixedText = useSiteText();
  const t = useVisualTranslate(lang);
  const design = useContext(VisualContext);
  const isStudio = placement === "studio";
  const asset = isStudio ? design.studioVideo : design.heroVideo;
  const source = isStudio && asset?.disabled ? undefined : asset?.src;
  const [src, setSrc] = useState(""),
    [failed, setFailed] = useState(false),
    [playing, setPlaying] = useState(false);
  const element = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    let active = true,
      url = "";
    setSrc("");
    setFailed(false);
    setPlaying(false);
    if (source) {
      if (source.startsWith("idb:"))
        browserVideoBlob(source)
          .then((blob) => {
            if (active && blob) {
              url = URL.createObjectURL(blob);
              setSrc(url);
            }
          })
          .catch(() => {
            if (active) setFailed(true);
          });
      else setSrc(source);
    }
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [source]);
  useEffect(() => {
    if (!src || !element.current) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (motion.matches) element.current?.pause();
      else void element.current?.play().catch(() => {});
    };
    apply();
    motion.addEventListener("change", apply);
    return () => motion.removeEventListener("change", apply);
  }, [src]);
  if (!source || !src || failed) return fallback;
  const playbackLabel = isStudio
    ? t(playing ? "homeStudioVideoPause" : "homeStudioVideoPlay")
    : playing
      ? "Banner videosunu duraklat"
      : "Banner videosunu oynat";
  return (
    <>
      <video
        ref={element}
        className="hero-video"
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={
          isStudio ? t("homeStudioVideo") : fixedText("copy.video.ndembnceocge")
        }
        onError={() => setFailed(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="hero-video-toggle"
        data-no-analytics
        aria-label={playbackLabel}
        onClick={() => {
          const video = element.current;
          if (video?.paused) void video.play().catch(() => {});
          else video?.pause();
        }}
      >
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
    </>
  );
}
