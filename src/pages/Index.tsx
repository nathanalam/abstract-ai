import { useState } from "react";
import SiteNav from "@/components/SiteNav";
import Manifesto from "@/components/Manifesto";
import Stats from "@/components/Stats";
import HowWeOperate from "@/components/HowWeOperate";
import Capabilities from "@/components/Capabilities";
import ModelCatalog from "@/components/ModelCatalog";
import ModelDemo from "@/components/ModelDemo";
import Pricing from "@/components/Pricing";
import ApiKeyModal from "@/components/ApiKeyModal";

const Divider = () => (
  <div className="border-t border-border mx-6 lg:mx-16" />
);

const Index = () => {
  const [apiKeyOpen, setApiKeyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop nav pillar */}
      <div className="hidden lg:block">
        <SiteNav onGetApiKey={() => setApiKeyOpen(true)} />
      </div>

      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
        <span className="font-mono text-sm tracking-widest text-foreground">
          ABSTRACT AI
        </span>
        <button
          onClick={() => setApiKeyOpen(true)}
          className="font-mono text-xs tracking-widest text-ionized"
        >
          GET API KEY
        </button>
      </header>

      {/* Main content */}
      <main className="lg:ml-56 pt-20 lg:pt-0">
        {/* Hero */}
        <section className="min-h-screen flex flex-col justify-center px-6 lg:px-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-widest text-graphite mb-8">
              API PLATFORM FOR EXOTIC AI MODELS
            </p>
            <h2 className="font-mono text-3xl lg:text-5xl xl:text-6xl text-foreground tracking-wider leading-tight mb-8">
              THE FRONTIER
              <br />
              IS NOT
              <br />
              AUTOREGRESSIVE
            </h2>
            <p className="font-body text-base lg:text-lg text-foreground/70 max-w-xl leading-relaxed mb-4">
              Production-grade inference for the models that don't fit the 
              standard playbook. Language diffusion. World simulation. 
              Non-sequential generation.
            </p>
            <p className="font-body text-sm text-graphite max-w-xl leading-relaxed">
              We handle the GPU optimization and exotic serving logic so you 
              can access these architectures through a single, unified API — 
              at a fraction of the cost of building the infrastructure yourself.
            </p>
            <div className="flex items-center gap-8 mt-14">
              <button
                onClick={() => setApiKeyOpen(true)}
                className="font-mono text-sm tracking-widest text-ionized hover:underline"
              >
                GET API KEY
              </button>
              <a
                href="#about"
                className="font-mono text-sm tracking-widest text-graphite hover:text-foreground transition-colors"
              >
                LEARN MORE
              </a>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <Stats />

        <Divider />

        {/* About / Manifesto */}
        <div id="about">
          <Manifesto />
        </div>

        <Divider />

        {/* Capabilities */}
        <div id="capabilities">
          <Capabilities />
        </div>

        <Divider />

        {/* How We Operate */}
        <div id="infrastructure">
          <HowWeOperate />
        </div>

        <Divider />

        {/* Models */}
        <div id="models">
          <ModelCatalog />
        </div>

        <Divider />

        {/* Demo */}
        <div id="demo">
          <ModelDemo />
        </div>

        <Divider />

        {/* Pricing */}
        <div id="pricing">
          <Pricing />
        </div>

        <Divider />

        {/* Docs */}
        <section id="docs" className="py-32 px-6 lg:px-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-mono text-sm tracking-widest text-graphite mb-6">
              DOCUMENTATION
            </h2>
            <p className="font-body text-base text-graphite max-w-2xl leading-relaxed mb-16">
              One endpoint. One auth scheme. Model-specific parameters are 
              optional fields on a universal request format.
            </p>

            <div className="bg-surface p-8 lg:p-12">
              <pre className="font-mono text-sm text-surface-foreground leading-relaxed overflow-x-auto">
{`curl -X POST https://api.abstract.ai/v1/generate \\
  -H "Authorization: Bearer ab_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "mdlm-768b",
    "prompt": "Generate a parametric bracket with 
               4 mounting holes and 2mm wall thickness",
    "max_tokens": 4096,
    "diffusion_steps": 128,
    "temperature": 0.7
  }'`}
              </pre>
            </div>

            <div className="mt-12 space-y-6">
              <div className="flex items-baseline gap-6">
                <span className="font-mono text-sm text-ionized shrink-0">01</span>
                <div>
                  <p className="font-body text-sm text-foreground mb-1">
                    Unified REST API across all model families.
                  </p>
                  <p className="font-body text-xs text-graphite">
                    Specify model ID and parameters. Language diffusion, world 
                    models, and hybrid architectures share the same endpoint.
                  </p>
                </div>
              </div>
              <div className="flex items-baseline gap-6">
                <span className="font-mono text-sm text-ionized shrink-0">02</span>
                <div>
                  <p className="font-body text-sm text-foreground mb-1">
                    Diffusion-specific parameters.
                  </p>
                  <p className="font-body text-xs text-graphite">
                    Control <code className="font-mono">diffusion_steps</code> for 
                    quality-latency tradeoff. Higher steps produce more refined 
                    outputs at increased compute cost.
                  </p>
                </div>
              </div>
              <div className="flex items-baseline gap-6">
                <span className="font-mono text-sm text-ionized shrink-0">03</span>
                <div>
                  <p className="font-body text-sm text-foreground mb-1">
                    Streaming reflects denoising state.
                  </p>
                  <p className="font-body text-xs text-graphite">
                    Unlike autoregressive streaming, diffusion model streams 
                    show the output being iteratively refined. Watch tokens 
                    converge from noise to coherent structure.
                  </p>
                </div>
              </div>
              <div className="flex items-baseline gap-6">
                <span className="font-mono text-sm text-ionized shrink-0">04</span>
                <div>
                  <p className="font-body text-sm text-foreground mb-1">
                    SDKs for Python, TypeScript, and Go.
                  </p>
                  <p className="font-body text-xs text-graphite">
                    Typed clients with full autocomplete. Install 
                    via <code className="font-mono">pip install abstract-ai</code> or <code className="font-mono">npm install @abstract-ai/sdk</code>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* CTA */}
        <section className="py-32 lg:py-40 px-6 lg:px-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-mono text-2xl lg:text-4xl text-foreground tracking-wider mb-6">
              START BUILDING
            </h2>
            <p className="font-body text-sm text-graphite max-w-lg mx-auto leading-relaxed mb-12">
              Get an API key and make your first request in under a minute. 
              No waitlist. No credit card required for the free tier. 
              Pay only for what you use.
            </p>
            <button
              onClick={() => setApiKeyOpen(true)}
              className="font-mono text-sm tracking-widest text-ionized hover:underline"
            >
              GET API KEY
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border px-6 lg:px-16 py-12">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
              <div>
                <span className="font-mono text-sm tracking-widest text-foreground block mb-4">
                  ABSTRACT AI
                </span>
                <p className="font-body text-xs text-graphite leading-relaxed">
                  Exotic model inference, 
                  delivered as a simple API.
                </p>
              </div>
              <div>
                <span className="font-mono text-xs tracking-widest text-graphite block mb-4">
                  PLATFORM
                </span>
                <div className="space-y-2">
                  <a href="#models" className="font-body text-xs text-foreground/60 hover:text-foreground block transition-colors">Models</a>
                  <a href="#pricing" className="font-body text-xs text-foreground/60 hover:text-foreground block transition-colors">Pricing</a>
                  <a href="#docs" className="font-body text-xs text-foreground/60 hover:text-foreground block transition-colors">Documentation</a>
                  <a href="#demo" className="font-body text-xs text-foreground/60 hover:text-foreground block transition-colors">Demo</a>
                </div>
              </div>
              <div>
                <span className="font-mono text-xs tracking-widest text-graphite block mb-4">
                  RESOURCES
                </span>
                <div className="space-y-2">
                  <span className="font-body text-xs text-foreground/60 block">API Reference</span>
                  <span className="font-body text-xs text-foreground/60 block">Status Page</span>
                  <span className="font-body text-xs text-foreground/60 block">Research Papers</span>
                </div>
              </div>
              <div>
                <span className="font-mono text-xs tracking-widest text-graphite block mb-4">
                  INFRASTRUCTURE
                </span>
                <div className="space-y-2">
                  <span className="font-body text-xs text-foreground/60 block">Powered by Coreweave</span>
                  <span className="font-body text-xs text-foreground/60 block">Neo-cloud GPU partners</span>
                  <span className="font-body text-xs text-foreground/60 block">Custom inference engine</span>
                </div>
              </div>
            </div>
            <div className="border-t border-border pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <span className="font-mono text-xs tracking-widest text-graphite">
                © 2026 ABSTRACT AI
              </span>
              <span className="font-body text-xs text-graphite">
                The frontier is not autoregressive.
              </span>
            </div>
          </div>
        </footer>
      </main>

      <ApiKeyModal isOpen={apiKeyOpen} onClose={() => setApiKeyOpen(false)} />
    </div>
  );
};

export default Index;
