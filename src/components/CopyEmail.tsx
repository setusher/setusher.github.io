"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  email: string;
  label: string;
  copiedLabel: string;
};

export function CopyEmail({ email, label, copiedLabel }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <span aria-live="polite" className="inline-flex">
      <button type="button" onClick={copy} className="btn btn-outline">
        {copied ? copiedLabel : label}
      </button>
    </span>
  );
}
