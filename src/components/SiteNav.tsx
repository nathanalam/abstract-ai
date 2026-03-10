import { useState } from "react";

const SiteNav = ({ onGetApiKey }: { onGetApiKey: () => void }) => {
  const [section, setSection] = useState("about");

  const navItems = [
    { id: "about", label: "ABOUT" },
    { id: "capabilities", label: "CAPABILITIES" },
    { id: "infrastructure", label: "INFRASTRUCTURE" },
    { id: "models", label: "MODELS" },
    { id: "demo", label: "DEMO" },
    { id: "pricing", label: "PRICING" },
    { id: "docs", label: "DOCS" },
  ];

  const scrollTo = (id: string) => {
    setSection(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 h-screen w-48 lg:w-56 border-r border-border z-40 bg-background flex flex-col justify-between py-10 px-6">
      <div>
        <h1 className="font-mono text-sm tracking-widest text-foreground mb-16">
          ABSTRACT
          <br />
          AI
        </h1>

        <div className="space-y-5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`block font-mono text-xs tracking-widest transition-colors ${
                section === item.id ? "text-foreground" : "text-graphite hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onGetApiKey}
        className="font-mono text-xs tracking-widest text-ionized hover:underline text-left"
      >
        GET API KEY
      </button>
    </nav>
  );
};

export default SiteNav;
