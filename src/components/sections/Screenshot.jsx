"use client";

import Image from "next/image";
import { useState } from "react";

export default function Screenshot({ src, alt }) {
  const [state, setState] = useState("loading");
  const [attempt, retry] = useState(0);
  return (
    <>
      {state === "loading" && <span className="preview-message" role="status">Loading screenshot…</span>}
      {state === "error" ? (
        <div className="preview-message" role="alert">
          Screenshot unavailable.
          <button onClick={() => { retry(attempt + 1); setState("loading"); }}>Try again</button>
        </div>
      ) : (
        <Image src={attempt ? src + "?retry=" + attempt : src} alt={alt} unoptimized fill loading="eager"
          onLoad={() => setState("ready")} onError={() => setState("error")} />
      )}
    </>
  );
}
