"use client";

import { useEffect, useRef } from "react";

type Props = {
  siteUrl: string;
  landing: object;
  className?: string;
};

// Mount inside the editor's device-sized viewport. Only send the landing fields.
export default function PreviewFrame({ siteUrl, landing, className }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const url = new URL(siteUrl);
  url.searchParams.set("cmsPreview", "1");
  const origin = url.origin;

  useEffect(() => {
    const target = frame.current?.contentWindow;
    if (!target) return;
    function sendDraft() {
      target?.postMessage({ type: "sparelab:draft", landing }, origin);
    }
    function receive(event: MessageEvent) {
      if (event.source === target && event.origin === origin && event.data?.type === "sparelab:ready") {
        sendDraft();
      }
    }
    window.addEventListener("message", receive);
    sendDraft();
    return () => window.removeEventListener("message", receive);
  }, [landing, origin, siteUrl]);

  return (
    <iframe
      ref={frame}
      className={className}
      title="SpareLab homepage preview"
      src={url.href}
      style={{ width: "100%", height: "100%", display: "block", border: 0 }}
    />
  );
}
