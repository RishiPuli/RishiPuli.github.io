import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface Props {
  email: string;
  compact?: boolean;
}

export default function CopyEmailButton({ email, compact = false }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
      className={`inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)] ${
        compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-sm'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--success)]" />
          <span className="text-[var(--success)]">Copied {email}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[var(--text-secondary)]" />
          <span>{compact ? 'Copy Email' : email}</span>
        </>
      )}
    </button>
  );
}
