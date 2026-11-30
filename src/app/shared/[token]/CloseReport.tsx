"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { closeSharedReport } from "@/app/actions/reportShares";

/** Signs the reviewer out of the report straight away (useful on a shared computer). */
export function CloseReport() {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className="btn btn-sm"
      disabled={pending}
      onClick={() =>
        start(async () => {
          await closeSharedReport();
          router.refresh();
        })
      }
    >
      Close report
    </button>
  );
}
