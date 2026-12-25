"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";

export function EndpointCopy() {
  const [url, setUrl] = useState("/api/mcp");

  useEffect(() => {
    setUrl(`${window.location.origin}/api/mcp`);
  }, []);

  return (
    <div className="copy-row">
      <code>{url}</code>
      <CopyButton value={url} label="Copy URL" />
    </div>
  );
}
