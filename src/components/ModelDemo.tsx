import { useState, useRef, useEffect, useCallback } from "react";

const ModelDemo = () => {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGlowing, setIsGlowing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const simulateOutput = useCallback((promptText: string) => {
    setIsGenerating(true);
    setIsGlowing(true);

    const responses: Record<string, string> = {
      default: `// Processing prompt via MDLM-768B diffusion pipeline
// Tokens: ${promptText.split(" ").length} | Steps: 128 | Temp: 0.7

{
  "status": "complete",
  "model": "mdlm-768b-v2",
  "latency_ms": 847,
  "output": {
    "type": "structured_generation",
    "content": "The diffusion process converged in 128 steps. 
    Unlike autoregressive models, all tokens were generated 
    simultaneously and iteratively refined. This enables 
    superior long-range coherence for structured outputs.",
    "confidence": 0.94
  }
}`,
    };

    const response = responses.default;
    let i = 0;

    const interval = setInterval(() => {
      if (i < response.length) {
        setOutput(response.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        setIsGlowing(false);
      }
    }, 12);
  }, []);

  useEffect(() => {
    if (prompt.length > 0) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (prompt.trim().length > 3) {
          setIsGlowing(true);
          setTimeout(() => simulateOutput(prompt), 500);
        }
      }, 1500);
    } else {
      setIsGlowing(false);
      setOutput("");
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [prompt, simulateOutput]);

  return (
    <section className="py-32 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-mono text-sm tracking-widest text-graphite mb-12">
          MODEL DEMO — MDLM-768B
        </h2>

        <div
          className={`bg-surface p-8 lg:p-12 transition-shadow duration-700 ${
            isGlowing ? "glow-ionized" : ""
          }`}
        >
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              setOutput("");
              setIsGenerating(false);
            }}
            placeholder="ENTER PROMPT — OUTPUT BEGINS AFTER 1.5S PAUSE"
            className="w-full bg-transparent text-surface-foreground font-mono text-sm lg:text-base resize-none outline-none placeholder:text-graphite min-h-[60px]"
            rows={3}
            disabled={isGenerating}
          />

          {output && (
            <>
              <div className="border-t border-graphite/30 my-6" />
              <pre className="font-mono text-xs lg:text-sm text-surface-foreground/80 whitespace-pre-wrap leading-relaxed">
                {output}
                {isGenerating && (
                  <span className="inline-block w-2 h-4 bg-ionized ml-1 animate-pulse" />
                )}
              </pre>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ModelDemo;
