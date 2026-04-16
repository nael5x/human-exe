// Design reminder for this page: Neo-Brutalist Cyber Anatomy — the body is a live executable under diagnostic analysis.
// Keep layouts asymmetric, motion diagnostic, and surfaces sharp, luminous, and technical rather than soft or generic.

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Cpu, Eye, Heart, MoveRight, ScanLine, Sparkles, TerminalSquare, Waves, Wind } from "lucide-react";

type BodyPart = {
  id: string;
  name: string;
  title: string;
  language: string;
  color: string;
  summary: string;
  detail: string;
  code: string;
  tooltip: string;
};

const bodyParts: BodyPart[] = [
  {
    id: "brain",
    name: "Brain",
    title: "Decision Kernel",
    language: "Python",
    color: "var(--signal-cyan)",
    summary: "Processes memory, pattern matching, and decision trees.",
    detail: "The brain operates like a prediction engine: it evaluates inputs, prioritizes outcomes, and caches memory for future reactions.",
    tooltip: "Thinking engine",
    code: `# brain.py\nclass BrainKernel:\n    def __init__(self):\n        self.memory = []\n        self.bias = {"curiosity": 0.83, "fear": 0.31}\n\n    def perceive(self, signal):\n        self.memory.append(signal)\n        return self.decide(signal)\n\n    def decide(self, signal):\n        if signal["risk"] > 0.7:\n            return "protect"\n        if signal["novelty"] > 0.6:\n            return "explore"\n        return "observe"\n\nbrain = BrainKernel()\nnext_action = brain.perceive({"risk": 0.22, "novelty": 0.91})`,
  },
  {
    id: "eyes",
    name: "Eyes",
    title: "Vision Pipeline",
    language: "C++",
    color: "var(--signal-violet)",
    summary: "Receives pixels, tracks contrast, and detects edges.",
    detail: "The eyes behave like low-level sensors, streaming raw visual frames into a perception pipeline before interpretation begins.",
    tooltip: "Optical input",
    code: `// eyes.cpp\n#include <vector>\n#include <cstdint>\n\nstruct Pixel { uint8_t r, g, b; };\n\nbool detectMovement(const std::vector<Pixel>& frameA, const std::vector<Pixel>& frameB) {\n    int delta = 0;\n    for (size_t i = 0; i < frameA.size(); ++i) {\n        delta += abs(frameA[i].r - frameB[i].r);\n        delta += abs(frameA[i].g - frameB[i].g);\n        delta += abs(frameA[i].b - frameB[i].b);\n    }\n    return delta > 4200;\n}`,
  },
  {
    id: "heart",
    name: "Heart",
    title: "Async Rhythm Engine",
    language: "JavaScript",
    color: "var(--signal-pink)",
    summary: "Pulses on a loop and dispatches emotional events.",
    detail: "The heart is modeled as an event-driven scheduler, maintaining rhythm, raising alerts, and synchronizing the system under pressure.",
    tooltip: "Pulse loop",
    code: `// heart.js\nconst heart = { bpm: 72, stress: 0.18 };\n\nfunction beat() {\n  const interval = 60000 / heart.bpm;\n\n  setTimeout(() => {\n    dispatchEvent(new CustomEvent("pulse", {\n      detail: { strength: 1 - heart.stress, rhythm: heart.bpm }\n    }));\n    beat();\n  }, interval);\n}\n\naddEventListener("danger", () => {\n  heart.bpm += 18;\n  heart.stress += 0.22;\n});\n\nbeat();`,
  },
  {
    id: "lungs",
    name: "Lungs",
    title: "Respiration Loop",
    language: "Python",
    color: "var(--signal-green)",
    summary: "Runs inhale and exhale cycles to keep the process alive.",
    detail: "The lungs are a regulated loop with timing, pressure control, and oxygen distribution as system fuel management.",
    tooltip: "Breath cycle",
    code: `# lungs.py\nimport time\n\noxygen_level = 0.98\n\ndef breathe(cycles=3):\n    global oxygen_level\n    for cycle in range(cycles):\n        oxygen_level = min(1.0, oxygen_level + 0.02)\n        print(f"cycle={cycle}: inhale -> oxygen={oxygen_level:.2f}")\n        time.sleep(0.8)\n        oxygen_level = max(0.94, oxygen_level - 0.01)\n        print(f"cycle={cycle}: exhale -> oxygen={oxygen_level:.2f}")\n\nbreathe()`,
  },
  {
    id: "hands",
    name: "Hands",
    title: "Manipulation Interface",
    language: "JavaScript",
    color: "var(--signal-amber)",
    summary: "Handles grabbing, shaping, building, and interacting with the world.",
    detail: "The hands act like a direct manipulation layer: high dexterity, rapid feedback, and event-based interaction with external objects.",
    tooltip: "Touch and build",
    code: `// hands.js\nconst hands = { gripStrength: 0.78, precision: 0.92 };\n\nfunction grab(target) {\n  if (!target) return "no-target";\n  return {\n    target,\n    locked: true,\n    pressure: Number((hands.gripStrength * 100).toFixed(1))\n  };\n}\n\nfunction build(component) {\n  return component + "-assembled";\n}\n\ndocument.addEventListener("pointerdown", (event) => {\n  console.log(grab(event.target?.id || "surface"));\n});`,
  },
  {
    id: "stomach",
    name: "Stomach",
    title: "Parsing & Conversion Core",
    language: "Mixed",
    color: "var(--signal-violet)",
    summary: "Breaks incoming fuel into usable energy packets.",
    detail: "The stomach behaves like a parsing and transformation engine, accepting raw input and converting it into structured resources.",
    tooltip: "Fuel parser",
    code: `# stomach.pipeline\ninput_stream = ["carbs", "protein", "minerals"]\n\nfunction digest(chunk) {\n  return { type: chunk, energy: chunk.length * 12 };\n}\n\nparsed = input_stream.map(digest)\nATP.reserve += parsed.reduce((sum, item) => sum + item.energy, 0)\nconsole.log("fuel converted", parsed)`,
  },
  {
    id: "legs",
    name: "Legs / Feet",
    title: "Locomotion Engine",
    language: "C++",
    color: "var(--signal-cyan)",
    summary: "Converts balance and force into movement across terrain.",
    detail: "The legs and feet translate physics into locomotion, constantly correcting balance, traction, and direction.",
    tooltip: "Movement system",
    code: `// legs.cpp\nstruct Vector2 { float x; float y; };\n\nclass LocomotionEngine {\n  public:\n    float balance = 0.96f;\n    float traction = 0.88f;\n\n    Vector2 step(float intent, float terrainFriction) {\n      float velocity = intent * traction * terrainFriction;\n      return { velocity, balance - 0.02f };\n    }\n};\n\nLocomotionEngine legs;\nauto stride = legs.step(1.0f, 0.93f);`,
  },
];

const bootLines = [
  "> boot sequence initialized",
  "> loading neural kernel...",
  "> mapping organs to runtime modules...",
  "> linking pulse, breath, motion, memory...",
  "> HUMAN.EXE online",
];

function renderHighlightedLine(line: string, keyPrefix: string) {
  if (line.trim().startsWith("//") || line.trim().startsWith("#")) {
    return <span className="token-comment">{line}</span>;
  }

  const pattern = /(\bclass\b|\bconst\b|\blet\b|\bfunction\b|\breturn\b|\bif\b|\bfor\b|\bwhile\b|\bimport\b|\bfrom\b|\bdef\b|\bglobal\b|\bin\b|\binclude\b|\bstruct\b|\bpublic\b|\bbool\b|\bauto\b|\bnew\b|\bprint\b|\bconsole\b|\baddEventListener\b|\bsetTimeout\b|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\btrue\b|\bfalse\b|\bnull\b|\bNone\b|\b\d+\.?\d*\b|\b[A-Za-z_][A-Za-z0-9_]*(?=\())/g;
  const segments = line.split(pattern);

  return segments.map((segment, index) => {
    if (!segment) return null;

    let className = "";
    if (/^"(?:[^"\\]|\\.)*"$|^'(?:[^'\\]|\\.)*'$/.test(segment)) {
      className = "token-string";
    } else if (/^(class|const|let|function|return|if|for|while|import|from|def|global|in|include|struct|public|bool|auto|new|print|console|addEventListener|setTimeout)$/.test(segment)) {
      className = "token-keyword";
    } else if (/^(true|false|null|None)$/.test(segment)) {
      className = "token-constant";
    } else if (/^\d+\.?\d*$/.test(segment)) {
      className = "token-number";
    } else if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(segment) && /\($/.test(line.slice(line.indexOf(segment) + segment.length))) {
      className = "token-function";
    }

    return (
      <span key={`${keyPrefix}-${index}`} className={className || undefined}>
        {segment}
      </span>
    );
  });
}

function renderHighlightedCode(code: string) {
  return code.split("\n").map((line, index, array) => (
    <span key={`line-${index}`} className="code-line">
      {renderHighlightedLine(line, `line-${index}`)}
      {index < array.length - 1 ? "\n" : ""}
    </span>
  ));
}

function BodySilhouette({
  activePart,
  hoveredPart,
  onHover,
  onSelect,
}: {
  activePart: BodyPart | null;
  hoveredPart: string | null;
  onHover: (id: string | null) => void;
  onSelect: (part: BodyPart) => void;
}) {
  return (
    <div className="body-stage">
      <div className="scanner-rings" aria-hidden="true" />
      <svg viewBox="0 0 360 760" className="human-svg" role="img" aria-label="Interactive human body map">
        <defs>
          <linearGradient id="bodyGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#77f7ff" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#ff4db8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#9cff4d" stopOpacity="0.85" />
          </linearGradient>
          <filter id="neonBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="body-core" filter="url(#neonBlur)">
          <circle cx="180" cy="82" r="42" className="body-shell" />
          <path className="body-shell" d="M130 138 C145 112 215 112 230 138 L244 218 C252 260 248 312 230 360 L210 436 C205 458 204 490 206 520 L214 650 C215 678 206 712 190 728 L170 728 C154 712 145 678 146 650 L152 520 C154 490 153 460 148 436 L130 360 C112 312 108 260 116 218 Z" />
          <path className="body-shell" d="M116 188 C76 232 62 278 76 322 C86 352 104 365 119 356 L131 322 C124 287 123 246 132 208 Z" />
          <path className="body-shell" d="M244 188 C284 232 298 278 284 322 C274 352 256 365 241 356 L229 322 C236 287 237 246 228 208 Z" />
          <path className="body-shell" d="M158 522 C132 568 124 628 126 706 L146 706 C144 642 149 586 168 538 Z" />
          <path className="body-shell" d="M202 522 C228 568 236 628 234 706 L214 706 C216 642 211 586 192 538 Z" />
        </g>

        <g className="body-wireframe" aria-hidden="true">
          <line x1="180" y1="122" x2="180" y2="708" />
          <line x1="112" y1="244" x2="248" y2="244" />
          <line x1="125" y1="376" x2="236" y2="376" />
          <line x1="138" y1="528" x2="222" y2="528" />
        </g>

        {bodyParts.map((part) => {
          const isActive = activePart?.id === part.id;
          const isHovered = hoveredPart === part.id;
          const stateClass = isActive ? "is-active" : isHovered ? "is-hovered" : "";

          if (part.id === "brain") {
            return (
              <g
                key={part.id}
                className={`hotspot ${stateClass}`}
                onMouseEnter={() => onHover(part.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(part.id)}
                onBlur={() => onHover(null)}
                onClick={() => onSelect(part)}
                role="button"
                tabIndex={0}
                aria-label="Open brain code"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(part);
                  }
                }}
              >
                <ellipse cx="180" cy="82" rx="28" ry="20" fill={part.color} opacity="0.25" />
                <ellipse cx="180" cy="82" rx="35" ry="25" className="hotspot-outline" />
              </g>
            );
          }

          if (part.id === "eyes") {
            return (
              <g
                key={part.id}
                className={`hotspot ${stateClass}`}
                onMouseEnter={() => onHover(part.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(part.id)}
                onBlur={() => onHover(null)}
                onClick={() => onSelect(part)}
                role="button"
                tabIndex={0}
                aria-label="Open eyes code"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(part);
                  }
                }}
              >
                <ellipse cx="164" cy="83" rx="10" ry="6" fill={part.color} opacity="0.35" />
                <ellipse cx="196" cy="83" rx="10" ry="6" fill={part.color} opacity="0.35" />
                <rect x="146" y="70" width="68" height="24" rx="12" className="hotspot-outline" />
              </g>
            );
          }

          if (part.id === "heart") {
            return (
              <g
                key={part.id}
                className={`hotspot ${stateClass}`}
                onMouseEnter={() => onHover(part.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(part.id)}
                onBlur={() => onHover(null)}
                onClick={() => onSelect(part)}
                role="button"
                tabIndex={0}
                aria-label="Open heart code"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(part);
                  }
                }}
              >
                <path d="M180 246 C172 228 148 228 145 247 C142 268 162 278 180 294 C198 278 218 268 215 247 C212 228 188 228 180 246 Z" fill={part.color} opacity="0.3" />
                <circle cx="180" cy="258" r="30" className="hotspot-outline" />
              </g>
            );
          }

          if (part.id === "lungs") {
            return (
              <g
                key={part.id}
                className={`hotspot ${stateClass}`}
                onMouseEnter={() => onHover(part.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(part.id)}
                onBlur={() => onHover(null)}
                onClick={() => onSelect(part)}
                role="button"
                tabIndex={0}
                aria-label="Open lungs code"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(part);
                  }
                }}
              >
                <ellipse cx="156" cy="238" rx="24" ry="42" fill={part.color} opacity="0.18" />
                <ellipse cx="204" cy="238" rx="24" ry="42" fill={part.color} opacity="0.18" />
                <rect x="124" y="186" width="112" height="106" rx="34" className="hotspot-outline" />
              </g>
            );
          }

          if (part.id === "hands") {
            return (
              <g
                key={part.id}
                className={`hotspot ${stateClass}`}
                onMouseEnter={() => onHover(part.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(part.id)}
                onBlur={() => onHover(null)}
                onClick={() => onSelect(part)}
                role="button"
                tabIndex={0}
                aria-label="Open hands code"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(part);
                  }
                }}
              >
                <circle cx="92" cy="352" r="18" fill={part.color} opacity="0.26" />
                <circle cx="268" cy="352" r="18" fill={part.color} opacity="0.26" />
                <circle cx="92" cy="352" r="24" className="hotspot-outline" />
                <circle cx="268" cy="352" r="24" className="hotspot-outline" />
              </g>
            );
          }

          if (part.id === "stomach") {
            return (
              <g
                key={part.id}
                className={`hotspot ${stateClass}`}
                onMouseEnter={() => onHover(part.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(part.id)}
                onBlur={() => onHover(null)}
                onClick={() => onSelect(part)}
                role="button"
                tabIndex={0}
                aria-label="Open stomach code"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(part);
                  }
                }}
              >
                <ellipse cx="180" cy="352" rx="34" ry="44" fill={part.color} opacity="0.2" />
                <ellipse cx="180" cy="352" rx="42" ry="56" className="hotspot-outline" />
              </g>
            );
          }

          return (
            <g
              key={part.id}
              className={`hotspot ${stateClass}`}
              onMouseEnter={() => onHover(part.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(part.id)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(part)}
              role="button"
              tabIndex={0}
              aria-label="Open legs code"
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(part);
                }
              }}
            >
              <rect x="132" y="504" width="96" height="204" rx="38" fill={part.color} opacity="0.1" />
              <rect x="126" y="496" width="108" height="220" rx="42" className="hotspot-outline" />
            </g>
          );
        })}
      </svg>

      <div className="body-callouts" aria-hidden="true">
        <span style={{ top: "9%", left: "65%" }}>brain.kernel</span>
        <span style={{ top: "24%", left: "70%" }}>vision.input</span>
        <span style={{ top: "35%", left: "66%" }}>heartbeat.async</span>
        <span style={{ top: "46%", left: "11%" }}>touch.interface</span>
        <span style={{ top: "47%", left: "67%" }}>respiration.loop</span>
        <span style={{ top: "58%", left: "62%" }}>digest.pipeline</span>
        <span style={{ top: "84%", left: "64%" }}>motion.engine</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [bootVisible, setBootVisible] = useState(true);
  const [bootIndex, setBootIndex] = useState(0);
  const [activePart, setActivePart] = useState<BodyPart | null>(bodyParts[0]);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [typedCode, setTypedCode] = useState("");
  const [scanProgress, setScanProgress] = useState(12);

  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setScanProgress((value) => (value >= 99 ? 99 : value + 1));
    }, 120);

    const bootTimer = window.setInterval(() => {
      setBootIndex((value) => {
        if (value >= bootLines.length) {
          window.clearInterval(bootTimer);
          return value;
        }
        return value + 1;
      });
    }, 500);

    const overlayTimer = window.setTimeout(() => {
      setBootVisible(false);
      setScanProgress(100);
    }, 3400);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(bootTimer);
      window.clearTimeout(overlayTimer);
    };
  }, []);

  useEffect(() => {
    if (!activePart) return;
    setTypedCode("");
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedCode(activePart.code.slice(0, index));
      if (index >= activePart.code.length) {
        window.clearInterval(interval);
      }
    }, 10);

    return () => window.clearInterval(interval);
  }, [activePart]);

  const compiledCode = useMemo(() => renderHighlightedCode(typedCode), [typedCode]);
  const activeIcon = useMemo(() => {
    switch (activePart?.id) {
      case "brain":
        return Cpu;
      case "eyes":
        return Eye;
      case "heart":
        return Heart;
      case "lungs":
        return Wind;
      case "hands":
        return Sparkles;
      case "stomach":
        return TerminalSquare;
      default:
        return Waves;
    }
  }, [activePart]);
  const ActiveIcon = activeIcon;

  return (
    <div className="human-exe-shell">
      <AnimatePresence>
        {bootVisible && (
          <motion.div
            className="boot-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.7 } }}
          >
            <div className="boot-overlay__grid" />
            <div className="boot-terminal">
              <div className="boot-terminal__header">
                <span>SYSTEM BOOT</span>
                <span>{scanProgress}%</span>
              </div>
              <div className="boot-terminal__body">
                <h1>BOOTING HUMAN.EXE...</h1>
                {bootLines.slice(0, bootIndex).map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="boot-progress">
                <span style={{ width: `${scanProgress}%` }} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="striped-backdrop" aria-hidden="true" />
      <div className="noise-layer" aria-hidden="true" />
      <div className="hud-layer" aria-hidden="true" />

      <main>
        <section className="hero-panel">
          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.1, duration: 0.85 }}
            >
              <p className="eyebrow">Executable anatomy / runtime overview</p>
              <h1>HUMAN.EXE</h1>
              <p className="hero-subtitle">Every organ. Every function. Every line of code.</p>
              <p className="hero-description">
                Imagine a human being as living software: perception as input, memory as cached state,
                emotion as events, and movement as compiled physics. Explore each organ and inspect the
                code that keeps the system running.
              </p>
              <div className="hero-actions">
                <a href="#body-map" className="signal-button">
                  Inspect the body <ChevronRight size={18} />
                </a>
                <div className="hero-metrics">
                  <span>
                    <strong>7</strong>
                    modules
                  </span>
                  <span>
                    <strong>Live</strong>
                    typing engine
                  </span>
                  <span>
                    <strong>Scroll</strong>
                    animated runtime
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-aside"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 3.2, duration: 0.9 }}
            >
              <div className="status-card glass-panel">
                <div className="status-card__label">
                  <ScanLine size={16} /> Current runtime state
                </div>
                <div className="status-grid">
                  <div>
                    <span>Core process</span>
                    <strong>human.exe</strong>
                  </div>
                  <div>
                    <span>Active module</span>
                    <strong>{activePart?.name}</strong>
                  </div>
                  <div>
                    <span>Theme</span>
                    <strong>Neo-Cyber Anatomy</strong>
                  </div>
                  <div>
                    <span>Status</span>
                    <strong>Compiling</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <motion.section
          id="body-map"
          className="body-panel"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container body-grid">
            <div className="body-intro">
              <p className="eyebrow">Interactive body map</p>
              <h2>Click an organ and inspect its executable logic.</h2>
              <p>
                Hover to illuminate the subsystem. Click to open the live drawer and watch the module type itself into memory.
              </p>
              <div className="part-list">
                {bodyParts.map((part) => (
                  <button
                    key={part.id}
                    type="button"
                    className={`part-chip ${activePart?.id === part.id ? "is-selected" : ""}`}
                    onClick={() => setActivePart(part)}
                  >
                    <span className="part-chip__dot" style={{ backgroundColor: part.color }} />
                    {part.name}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              className="body-visual glass-panel"
              animate={{ boxShadow: activePart ? `0 0 80px color-mix(in srgb, ${activePart.color} 22%, transparent)` : undefined }}
              transition={{ duration: 0.4 }}
            >
              <BodySilhouette
                activePart={activePart}
                hoveredPart={hoveredPart}
                onHover={setHoveredPart}
                onSelect={setActivePart}
              />
              <div className="body-caption">
                <span>Hover for labels</span>
                <span>Click to compile module</span>
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              {activePart && (
                <motion.aside
                  key={activePart.id}
                  className="code-drawer glass-panel"
                  initial={{ opacity: 0, x: 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 80 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="drawer-header">
                    <div>
                      <p className="drawer-kicker">Module loaded</p>
                      <h3>{activePart.title}</h3>
                    </div>
                    <div className="drawer-language" style={{ borderColor: activePart.color }}>
                      <ActiveIcon size={16} />
                      {activePart.language}
                    </div>
                  </div>

                  <p className="drawer-summary">{activePart.detail}</p>

                  <div className="drawer-meta">
                    <div>
                      <span>Subsystem</span>
                      <strong>{activePart.name}</strong>
                    </div>
                    <div>
                      <span>Behavior</span>
                      <strong>{activePart.summary}</strong>
                    </div>
                  </div>

                  <div className="code-window">
                    <div className="code-window__top">
                      <span />
                      <span />
                      <span />
                      <p>runtime://{activePart.id}</p>
                    </div>
                    <pre className="code-block">
                      <code>{typedCode ? compiledCode : <span className="token-comment">// waiting for compile...</span>}</code>
                      <span className="typing-cursor" aria-hidden="true" />
                    </pre>
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        <motion.section
          className="systems-panel"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container systems-grid">
            <div className="systems-copy glass-panel">
              <p className="eyebrow">Execution architecture</p>
              <h2>The body behaves like an ecosystem of cooperative modules.</h2>
              <p>
                Sensors collect data, the brain decides, the heart dispatches tempo, the lungs sustain runtime, and the limbs execute the world-facing response.
              </p>
            </div>

            <div className="systems-cards">
              {[
                ["Input", "Eyes stream pixels. Skin and hands read pressure, shape, and heat."],
                ["Processing", "The brain ranks signals, recalls memory, and chooses the next branch."],
                ["Power", "The lungs oxygenate the process while the stomach converts raw fuel into energy."],
                ["Output", "The heart synchronizes rhythm while the legs and hands execute motion and touch."],
              ].map(([title, text]) => (
                <motion.article
                  key={title}
                  className="system-card glass-panel"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <MoveRight size={18} />
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>// End of program. Human v1.0 — still in beta.</p>
        </div>
      </footer>
    </div>
  );
}
