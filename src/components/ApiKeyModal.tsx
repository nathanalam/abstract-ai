import { useState } from "react";

const ApiKeyModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [copied, setCopied] = useState(false);
  const demoKey = "ab_live_7f3k9x2m4p8q1w6n5v0j_demo";

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(demoKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90"
      onClick={onClose}
    >
      <div
        className="bg-surface p-10 max-w-lg w-full mx-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-mono text-sm tracking-widest text-surface-foreground">
            API KEY
          </h3>
          <button
            onClick={onClose}
            className="font-mono text-xs text-graphite hover:text-surface-foreground transition-colors"
          >
            CLOSE
          </button>
        </div>

        <div className="bg-background p-4 mb-6">
          <code className="font-mono text-sm text-foreground break-all">
            {demoKey}
          </code>
        </div>

        <button
          onClick={handleCopy}
          className="font-mono text-xs text-ionized hover:underline transition-colors"
        >
          {copied ? "COPIED" : "COPY"}
        </button>

        <p className="font-body text-xs text-graphite mt-6 leading-relaxed">
          This is a demo key with rate-limited access. Production keys are
          available upon request.
        </p>
      </div>
    </div>
  );
};

export default ApiKeyModal;
