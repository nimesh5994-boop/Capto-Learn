"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Clock, PenLine } from "lucide-react";
import { beginPractical } from "@/app/actions/interviews";
import styles from "../interview.module.css";

/** Between the two tests: what is next, a short break, and the candidate's own click to start the practical. */
export function PracticalIntro({ testKey, label, minutes, breakEndsAt, journals, figures }: { testKey: string; label: string; minutes: number; breakEndsAt: string; journals: boolean; figures: boolean }) {
  const router = useRouter();
  const [left, setLeft] = useState(() => Math.max(0, Math.round((new Date(breakEndsAt).getTime() - Date.now()) / 1000)));
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((new Date(breakEndsAt).getTime() - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) router.refresh();
    }, 1000);
    return () => clearInterval(t);
  }, [breakEndsAt, router]);

  const go = () =>
    start(async () => {
      setError(null);
      try {
        await document.documentElement.requestFullscreen?.();
      } catch {}
      const r = await beginPractical(testKey);
      if (!r.ok) setError(r.error);
      router.refresh();
    });

  return (
    <div className={`card ${styles.panel}`}>
      <div className={styles.kicker}>Part 2 of 2</div>
      <h1>Practical test: {label}</h1>
      <p className="muted">
        The multiple-choice test is finished. The second part is a practical accounting task: {journals ? "journal entries" : ""}
        {journals && figures ? " and " : ""}
        {figures ? "figures from a set of accounts" : ""}. It is marked step by step, so show every journal and carry your figures through even if you are unsure of an earlier one.
      </p>
      <div className={styles.facts}>
        <span>
          <PenLine size={16} /> Work saved as you go
        </span>
        <span>
          <Clock size={16} /> {minutes} minutes once you start
        </span>
      </div>
      <p className="small muted" style={{ margin: 0 }}>
        The same rules apply: full screen, no AI tools or outside help, and copy and paste are switched off. You have a short break: the practical must be started within{" "}
        <strong>
          {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
        </strong>{" "}
        or it is forfeited.
      </p>
      {error && <div className="alert alert-error">{error}</div>}
      <div>
        <button type="button" className="btn btn-primary" onClick={go} disabled={pending || left === 0}>
          {pending ? "Starting…" : "Start the practical test"}
        </button>
      </div>
    </div>
  );
}
