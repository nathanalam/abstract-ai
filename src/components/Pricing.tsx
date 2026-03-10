const pricingData = [
  { model: "MDLM-768B", input: "$0.12", output: "$0.36", unit: "/ 1M TOKENS" },
  { model: "GENIE-2", input: "$0.08", output: "$0.24", unit: "/ 1M TOKENS" },
  { model: "DREAM-7B", input: "$0.06", output: "$0.18", unit: "/ 1M TOKENS" },
];

const Pricing = () => {
  return (
    <section className="py-32 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-mono text-sm tracking-widest text-graphite mb-16">
          PRICING
        </h2>

        <div className="border border-border">
          <div className="grid grid-cols-4 gap-0 border-b border-border px-6 py-4">
            <span className="font-mono text-xs text-graphite">MODEL</span>
            <span className="font-mono text-xs text-graphite text-right">INPUT</span>
            <span className="font-mono text-xs text-graphite text-right">OUTPUT</span>
            <span className="font-mono text-xs text-graphite text-right">UNIT</span>
          </div>

          {pricingData.map((row) => (
            <div
              key={row.model}
              className="grid grid-cols-4 gap-0 border-b border-border last:border-b-0 px-6 py-5"
            >
              <span className="font-mono text-sm text-foreground">{row.model}</span>
              <span className="font-mono text-sm text-foreground text-right">{row.input}</span>
              <span className="font-mono text-sm text-foreground text-right">{row.output}</span>
              <span className="font-mono text-xs text-graphite text-right self-center">
                {row.unit}
              </span>
            </div>
          ))}
        </div>

        <p className="font-body text-xs text-graphite mt-6 leading-relaxed">
          GPU optimization via Coreweave and neo-cloud partners. No markup on
          compute. Volume discounts available.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
