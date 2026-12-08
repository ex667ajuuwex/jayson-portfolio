import { useCallback, useState } from "react";
import { profile } from "../data/resume";

// Mail fallback used when no résumé is configured or the file isn't uploaded yet
export const resumeMailto = `mailto:${profile.email}?subject=${encodeURIComponent("Résumé request")}&body=${encodeURIComponent(
  "Hi Jayson,\n\nCould you send me a copy of your résumé?\n\nThanks!"
)}`;

// Cache the check so we only ask the server once per visit
let availability = null; // null = unknown, true / false once checked

async function checkResume(url) {
  if (availability !== null) return availability;
  try {
    const res = await fetch(url, { method: "HEAD", cache: "no-store" });
    const type = res.headers.get("content-type") || "";
    // Dev servers and many hosts answer missing files with index.html (200 text/html),
    // so we require an actual PDF content type.
    availability = res.ok && type.includes("pdf");
  } catch {
    availability = null; // network/CORS problem - don't block, just try the link
    return true;
  }
  return availability;
}

/**
 * Résumé download behaviour shared by every button.
 * status: "idle" | "checking" | "missing"
 */
export function useResumeDownload() {
  const [status, setStatus] = useState("idle");
  const url = profile.resumeUrl;
  const configured = Boolean(url);

  const onClick = useCallback(
    async (e) => {
      if (!configured) return; // plain mailto link
      e.preventDefault();
      setStatus("checking");
      const ok = await checkResume(url);
      if (!ok) {
        setStatus("missing");
        return;
      }
      setStatus("idle");
      const a = document.createElement("a");
      a.href = url;
      a.download = profile.resumeFileName || "resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    },
    [configured, url]
  );

  return {
    configured,
    status,
    href: configured ? url : resumeMailto,
    onClick,
    reset: () => setStatus("idle"),
  };
}
