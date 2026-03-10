const capabilities = [
  {
    task: "CAD GENERATION",
    model: "MDLM-768B",
    description:
      "Generate parametric 3D geometry from natural language specifications. Diffusion models produce structured CAD output with global coherence that autoregressive models cannot achieve — every dimension, constraint, and relationship is resolved simultaneously.",
    metric: "4X STRUCTURAL COHERENCE VS GPT-4 ON CADEVAL BENCHMARK",
  },
  {
    task: "LONG-FORM DOCUMENT GENERATION",
    model: "DREAM-7B",
    description:
      "Produce 50,000+ token documents — legal contracts, technical specifications, research papers — with consistent internal logic. The diffusion process maintains cross-document references and argument coherence across the full context window.",
    metric: "92% CONSISTENCY SCORE ON 50K TOKEN OUTPUTS",
  },
  {
    task: "BRUTE DOCUMENT PROCESSING",
    model: "DREAM-7B",
    description:
      "Process entire document corpora without chunking, embedding, or retrieval pipelines. Feed raw documents directly to the model. No RAG infrastructure. No context window gymnastics. The model ingests and reasons over the full document in a single pass.",
    metric: "ELIMINATES RAG PIPELINE — 3X FEWER HALLUCINATIONS",
  },
  {
    task: "AGENTIC TOOL CALLING",
    model: "GENIE-2",
    description:
      "World models simulate the consequences of actions before executing them. Your agent doesn't just pick the next tool — it models the entire chain of tool interactions, predicts outcomes, and selects the path with the highest expected utility.",
    metric: "67% FEWER FAILED TOOL CHAINS VS REACT AGENTS",
  },
  {
    task: "CODE EDITING & REFACTORING",
    model: "MDLM-768B",
    description:
      "Edit code across multiple files simultaneously. Diffusion models see the entire codebase context and generate coordinated changes — renaming a function updates every call site, every import, every test, in a single generation pass.",
    metric: "MULTI-FILE EDITS IN A SINGLE INFERENCE CALL",
  },
];

const Capabilities = () => {
  return (
    <section className="py-32 lg:py-40 px-6 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-mono text-sm tracking-widest text-graphite mb-6">
          CAPABILITIES
        </h2>
        <p className="font-body text-base text-graphite max-w-2xl leading-relaxed mb-20">
          Tasks where exotic architectures don't just compete with 
          autoregressive models — they fundamentally outperform them.
        </p>

        <div className="space-y-1">
          {capabilities.map((cap) => (
            <div key={cap.task} className="bg-surface p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                <div className="lg:col-span-4">
                  <h3 className="font-mono text-base lg:text-lg text-surface-foreground tracking-wider mb-2">
                    {cap.task}
                  </h3>
                  <span className="font-mono text-xs text-graphite">
                    VIA {cap.model}
                  </span>
                </div>
                <div className="lg:col-span-5">
                  <p className="font-body text-sm text-surface-foreground/70 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
                <div className="lg:col-span-3 flex items-end">
                  <span className="font-mono text-xs text-ionized leading-relaxed">
                    {cap.metric}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
