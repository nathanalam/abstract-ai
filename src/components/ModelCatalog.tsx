const models = [
  {
    name: "MDLM-768B",
    type: "LANGUAGE DIFFUSION",
    description:
      "Masked diffusion language model. Generates all tokens simultaneously through iterative denoising. Superior for structured outputs, code generation, and long-form document synthesis.",
    tasks: ["CAD GENERATION", "CODE EDITING", "DOCUMENT SYNTHESIS"],
    latency: "~850MS",
    status: "AVAILABLE",
  },
  {
    name: "GENIE-2",
    type: "WORLD MODEL",
    description:
      "Generative interactive environment model. Learns world dynamics from unlabeled video. Enables simulation, planning, and agentic reasoning over physical and virtual environments.",
    tasks: ["ENVIRONMENT SIM", "AGENTIC PLANNING", "TOOL CALLING"],
    latency: "~1200MS",
    status: "AVAILABLE",
  },
  {
    name: "DREAM-7B",
    type: "DIFFUSION LLM",
    description:
      "Diffusion-based reasoning engine. Non-autoregressive generation enables parallel token refinement. Excels at brute document processing without RAG dependencies.",
    tasks: ["DOCUMENT PROCESSING", "NON-RAG ANALYSIS", "BATCH INFERENCE"],
    latency: "~640MS",
    status: "PREVIEW",
  },
];

const ModelCatalog = () => {
  return (
    <section className="py-32 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-mono text-sm tracking-widest text-graphite mb-16">
          MODEL CATALOG
        </h2>

        <div className="space-y-1">
          {models.map((model) => (
            <div
              key={model.name}
              className="bg-surface p-8 lg:p-10"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-baseline gap-4 mb-1">
                    <h3 className="font-mono text-xl lg:text-2xl text-surface-foreground tracking-wider">
                      {model.name}
                    </h3>
                    <span className="font-mono text-xs text-graphite">
                      {model.type}
                    </span>
                  </div>
                  <p className="font-body text-sm text-surface-foreground/70 max-w-xl mt-3 leading-relaxed">
                    {model.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mt-5">
                    {model.tasks.map((task) => (
                      <span
                        key={task}
                        className="font-mono text-xs text-graphite border border-graphite/30 px-3 py-1"
                      >
                        {task}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="font-mono text-xs text-graphite">
                    P50 LATENCY: {model.latency}
                  </span>
                  <span
                    className={`font-mono text-xs ${
                      model.status === "AVAILABLE"
                        ? "text-ionized"
                        : "text-graphite"
                    }`}
                  >
                    {model.status}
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

export default ModelCatalog;
