"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface InstallPrompt extends Event {
  prompt(): Promise<unknown>;
}

const InstallContext = createContext<(() => void) | null>(null);

// Keep the one-use prompt across route changes, even when the footer unmounts.
export function NotebookInstallProvider({ children }: { children: ReactNode }) {
  const [offer, setOffer] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" })
        .catch(() => console.warn("Notebook offline support is unavailable."));
    }
    function onOffer(event: Event) {
      event.preventDefault();
      setOffer(event as InstallPrompt);
    }
    function clear() { setOffer(null); }
    window.addEventListener("beforeinstallprompt", onOffer);
    window.addEventListener("appinstalled", clear);
    return () => {
      window.removeEventListener("beforeinstallprompt", onOffer);
      window.removeEventListener("appinstalled", clear);
    };
  }, []);

  const install = offer && (() => {
    setOffer(null);
    void offer.prompt().catch(() => console.warn("Notebook installation was unavailable."));
  });
  return <InstallContext value={install}>{children}</InstallContext>;
}

export function InstallNotebook() {
  const install = useContext(InstallContext);
  return install ? <button type="button" onClick={install}>Install Notebook</button> : null;
}
