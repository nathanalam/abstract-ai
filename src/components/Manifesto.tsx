const Manifesto = () => {
  return (
    <section className="py-32 lg:py-40 px-6 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-mono text-sm tracking-widest text-graphite mb-16">
          WHAT WE ARE
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: Big statement */}
          <div className="lg:col-span-3">
            <p className="font-body text-lg lg:text-xl text-foreground leading-relaxed mb-8">
              The next generation of AI does not predict one token at a time. 
              It reasons across entire sequences simultaneously. It simulates 
              worlds. It generates structure, not strings.
            </p>
            <p className="font-body text-lg lg:text-xl text-foreground leading-relaxed mb-8">
              Abstract AI is the infrastructure layer for this paradigm shift. 
              We provide low-cost, production-grade API access to language 
              diffusion models, world models, and other architectures that 
              the major providers have ignored — or haven't figured out how 
              to serve yet.
            </p>
            <p className="font-body text-base text-graphite leading-relaxed">
              We exist because these models are powerful, their serving is 
              hard, and someone needs to solve the inference problem with the 
              same rigor applied to training them.
            </p>
          </div>

          {/* Right: Key facts */}
          <div className="lg:col-span-2 space-y-10 lg:border-l lg:border-border lg:pl-12">
            <div>
              <span className="font-mono text-xs text-graphite tracking-widest block mb-2">
                FOCUS
              </span>
              <p className="font-body text-sm text-foreground leading-relaxed">
                Non-autoregressive and hybrid architectures. Models that 
                generate via diffusion, energy-based refinement, or world 
                simulation rather than sequential token prediction.
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-graphite tracking-widest block mb-2">
                POSITIONING
              </span>
              <p className="font-body text-sm text-foreground leading-relaxed">
                Not a general-purpose LLM provider. We serve exotic models 
                for specialized tasks where their architecture gives them a 
                fundamental advantage over transformers.
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-graphite tracking-widest block mb-2">
                STAGE
              </span>
              <p className="font-body text-sm text-foreground leading-relaxed">
                Live API with three model families. Scaling compute 
                partnerships with Coreweave and neo-cloud GPU vendors. 
                Research collaborations ongoing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
