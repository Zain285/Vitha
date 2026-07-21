"use client";

import { useEffect, useRef } from "react";

type VideoPlayerProps = {
  video: string;
  onEnded?: () => void;
  className?: string;
};

/** Local booth video player. Files are served directly from public/videos. */
export default function VideoPlayer({ video, onEnded, className = "" }: VideoPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { ref.current?.play().catch(() => undefined); }, [video]);
  return <video ref={ref} key={video} src={`/videos/${video}`} autoPlay playsInline preload="auto" controls={false} onEnded={onEnded} className={`h-full w-full object-cover ${className}`} />;
}
