"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Ev = { t: string; type: string; ms?: number };

/**
 * Integrity monitoring for the practical test: leaving the page, exiting full screen, and copy/paste attempts are logged
 * (and copy, paste, cut, right-click and drag blocked), the same rules as the multiple-choice test. `flush` is called
 * with whatever has been recorded since the last send.
 */
export function useIntegrity(flush: (events: Ev[]) => void) {
  const buffer = useRef<Ev[]>([]);
  const awaySince = useRef<number | null>(null);
  const flushRef = useRef(flush);
  const [fullscreen, setFullscreen] = useState(true);
  const [warning, setWarning] = useState<string | null>(null);

  useEffect(() => {
    flushRef.current = flush;
  });

  // Stable across renders: callers use it in effect dependencies, and a new function each render would keep resetting their timers.
  const take = useCallback(() => buffer.current.splice(0, buffer.current.length), []);

  useEffect(() => {
    const log = (e: Omit<Ev, "t">) => buffer.current.push({ t: new Date().toISOString(), ...e });
    const goAway = (why: string) => {
      if (awaySince.current !== null) return;
      awaySince.current = Date.now();
      log({ type: "left" });
      setWarning(why);
    };
    const comeBack = () => {
      if (awaySince.current === null) return;
      log({ type: "returned", ms: Date.now() - awaySince.current });
      awaySince.current = null;
    };
    const onVisibility = () => (document.hidden ? goAway("You left the assessment page. This has been recorded.") : comeBack());
    const onBlur = () => goAway("The assessment window lost focus (another app or window). This has been recorded.");
    const onFullscreen = () => {
      const on = !!document.fullscreenElement;
      setFullscreen(on);
      if (!on) {
        log({ type: "fullscreen-exit" });
        setWarning("You left full screen. This has been recorded. Please return to full screen to continue.");
      }
    };
    const block = (type: string) => (e: Event) => {
      e.preventDefault();
      log({ type });
      setWarning(type === "paste" ? "Pasting is switched off and the attempt has been recorded." : "Copying is switched off during the assessment.");
    };
    const onPaste = block("paste");
    const onCopy = block("copy");
    const noMenu = (e: Event) => e.preventDefault();
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ["c", "v", "x", "a", "p", "s", "u"].includes(k)) {
        e.preventDefault();
        if (k === "v") log({ type: "paste" });
        else if (k === "c" || k === "x") log({ type: "copy" });
      }
      if (k === "f12") e.preventDefault();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", comeBack);
    document.addEventListener("fullscreenchange", onFullscreen);
    document.addEventListener("paste", onPaste);
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCopy);
    document.addEventListener("contextmenu", noMenu);
    document.addEventListener("dragstart", noMenu);
    window.addEventListener("keydown", onKey);
    const fsCheck = setTimeout(() => setFullscreen(!!document.fullscreenElement), 800);
    const timer = setInterval(() => {
      if (buffer.current.length) flushRef.current(buffer.current.splice(0, buffer.current.length));
    }, 15_000);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", comeBack);
      document.removeEventListener("fullscreenchange", onFullscreen);
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCopy);
      document.removeEventListener("contextmenu", noMenu);
      document.removeEventListener("dragstart", noMenu);
      window.removeEventListener("keydown", onKey);
      clearInterval(timer);
      clearTimeout(fsCheck);
    };
  }, []);

  return { fullscreen, warning, clearWarning: () => setWarning(null), take };
}
