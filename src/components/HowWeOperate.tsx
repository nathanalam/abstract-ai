const infraLayers = [
  {
    number: "01",
    title: "MODEL ACQUISITION & OPTIMIZATION",
    description:
      "We work directly with research labs and open-source communities to identify the most promising non-autoregressive architectures. Each model undergoes a deep optimization pass — custom CUDA kernels for diffusion step scheduling, speculative decoding adaptations for hybrid models, and memory-efficient attention patterns tuned to non-sequential generation.",
  },
  {
    number: "02",
    title: "GPU INFRASTRUCTURE PARTNERSHIP",
    description:
      "We don't own data centers. We partner with Coreweave and emerging neo-cloud GPU vendors who specialize in high-density compute. This gives us access to A100/H100 clusters without the capital overhead, and lets us pass the cost savings directly to you. Our scheduling layer dynamically allocates across providers based on latency, cost, and model requirements.",
  },
  {
    number: "03",
    title: "EXOTIC INFERENCE ENGINE",
    description:
      "Standard inference servers are built for autoregressive decoding. Diffusion language models need iterative denoising loops. World models need environment state management. Our inference engine is purpose-built for these paradigms — batching across diffusion steps, caching intermediate denoising states, and managing the unique memory access patterns of non-sequential generation.",
  },
  {
    number: "04",
    title: "UNIFIED API SURFACE",
    description:
      "One endpoint. One authentication scheme. One billing system. Whether you're generating CAD geometry with a diffusion model, running agentic tool calls through a world model, or brute-processing documents without RAG — the interface is identical. Model-specific parameters like diffusion_steps or simulation_horizon are passed as optional fields.",
  },
];

const HowWeOperate = () => {
  return (
    <section className="py-32 lg:py-40 px-6 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-mono text-sm tracking-widest text-graphite mb-6">
          HOW WE OPERATE
        </h2>
        <p className="font-body text-base text-graphite max-w-2xl leading-relaxed mb-20">
          Deep expertise in exotic model inference, distilled into four layers 
          of infrastructure you never have to think about.
        </p>

        <div className="space-y-0">
          {infraLayers.map((layer) => (
            <div
              key={layer.number}
              className="border-t border-border py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-1">
                <span className="font-mono text-sm text-ionized">
                  {layer.number}
                </span>
              </div>
              <div className="lg:col-span-3">
                <h3 className="font-mono text-xs tracking-widest text-foreground leading-relaxed">
                  {layer.title}
                </h3>
              </div>
              <div className="lg:col-span-8">
                <p className="font-body text-sm text-foreground/70 leading-relaxed">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
};

export default HowWeOperate;
