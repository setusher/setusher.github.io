"use client";

import { AnimateIcon } from "@animate-ui/react/icons";
import { CheckIcon } from "@/components/animate-ui/icons/hugeicons/check";
import { Copy01Icon } from "@/components/animate-ui/icons/hugeicons/copy-01";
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
      <AnimateIcon asChild animateOnHover>
        <button type="button" onClick={copy} className="btn btn-outline">
          {copied ? copiedLabel : label}
          {copied ? <CheckIcon size={18} animate /> : <Copy01Icon size={18} />}
        </button>
      </AnimateIcon>
    </span>
  );
}
