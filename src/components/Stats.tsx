const stats = [
  { value: "3", label: "MODEL FAMILIES", sublabel: "IN PRODUCTION" },
  { value: "<1S", label: "P50 LATENCY", sublabel: "MOST ENDPOINTS" },
  { value: "128", label: "DIFFUSION STEPS", sublabel: "MAX RESOLUTION" },
  { value: "$0.06", label: "INPUT COST", sublabel: "PER 1M TOKENS" },
];

const Stats = () => {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-muted p-8 lg:p-10">
              <span className="font-mono text-3xl lg:text-4xl text-foreground block mb-4">
                {stat.value}
              </span>
              <span className="font-mono text-xs tracking-widest text-graphite block mb-1">
                {stat.label}
              </span>
              <span className="font-body text-xs text-foreground/40">
                {stat.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
