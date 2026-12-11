import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./sprite-journey.css";

const clamp = (value) => Math.max(0, Math.min(1, value));
const crewLines = {
  ironman: "Let's engineer something brilliant.",
  batman: "Your next big idea is under my watch.",
  wolverine: "Let's cut through the tough problems.",
  optimus: "Together, we can transform your idea.",
  hulk: "Big project? Let's smash the bottlenecks.",
  webhero: "Let's connect the pieces and build.",
};
const scenes = [
  {
    key: "ironman",
    selector: ".hero",
    label: "ENGINEERING THAT TAKES FLIGHT",
    asset: () => import("../public/sprites/armored-inventor.webp").then((module) => module.default),
  },
  {
    key: "batman",
    selector: "#about",
    label: "ON NIGHT WATCH FOR YOUR PRODUCT",
    asset: () => import("../public/sprites/night-guardian-v2.webp").then((module) => module.default),
  },
  {
    key: "wolverine",
    selector: "#work",
    label: "CUTTING THROUGH COMPLEXITY",
    asset: () => import("../public/sprites/clawed-hero.webp").then((module) => module.default),
  },
  {
    key: "optimus",
    selector: "#experience",
    label: "BUILT TO ADAPT AND SCALE",
    asset: () => import("../public/sprites/transforming-robot.webp").then((module) => module.default),
  },
  {
    key: "hulk",
    selector: "#stack",
    label: "POWERING HEAVY WORKLOADS",
    asset: () => import("../public/sprites/green-powerhouse.webp").then((module) => module.default),
  },
  {
    key: "webhero",
    selector: ".education-section",
    label: "CONNECTING EVERY MOVING PART",
    asset: () => import("../public/sprites/web-slinger.webp").then((module) => module.default),
  },
];

function getScene() {
  const point = window.innerHeight * 0.52;
  const contact = document.querySelector("#contact")?.getBoundingClientRect();
  if (contact && contact.top <= point && contact.bottom >= point) {
    return {
      key: "team",
      progress: clamp((point - contact.top) / Math.max(contact.height, 1)),
      label: "THE WHOLE CREW",
      asset: "",
      secondary: null,
    };
  }
  const candidates = [];
  for (const item of scenes) {
    const node = document.querySelector(item.selector);
    if (!node) continue;
    const rect = node.getBoundingClientRect();
    if (rect.top <= point && rect.bottom >= point) {
      candidates.push({
        ...item,
        progress: clamp((point - rect.top) / Math.max(rect.height, 1)),
      });
    }
  }
  if (!candidates.length)
    return { key: null, progress: 0, label: "", asset: "", secondary: null };
  const primary = candidates[candidates.length - 1];
  return {
    ...primary,
    secondary: candidates.length > 1 ? candidates[candidates.length - 2] : null,
  };
}

function frameFor(key, progress) {
  const frame = Math.min(7, Math.floor(progress * 8));
  if (key === "ironman") return frame;
  return frame;
}

function Sprite({ item, progress = 0, companion = false, className = "", position, speech, speaking, onToggleSpeech, onActivate, activateLabel, booting = false, smashing = false }) {
  const frame = frameFor(item.key, progress);
  const col = frame % 4;
  const row = Math.floor(frame / 4);
  const activeThrow =
    !companion && item.key === "batman" && progress > 0.34 && progress < 0.68;
  const slam = item.key === "hulk" && (smashing || (progress > 0.54 && progress < 0.73));
  const pathDistance = window.innerWidth < 700 ? 52 : 175;
  const style = {
    backgroundImage: `url(${item.asset})`,
    backgroundPosition: `${(col * 100) / 3}% ${row * 100}%`,
    "--travel": `${item.key === "ironman" ? -Math.sin(progress * Math.PI) * 55 : item.key === "optimus" ? -Math.sin(progress * Math.PI) * 25 : -Math.sin(progress * Math.PI) * 35}px`,
    "--travel-x": `${["ironman", "wolverine", "optimus", "hulk", "webhero"].includes(item.key) ? -progress * pathDistance : 0}px`,
    "--underline-progress": clamp((progress - 0.22) / 0.22),
  };
  const throwProgress = clamp((progress - 0.34) / 0.34);
  const travel = window.innerWidth < 700 ? 95 : 285;
  const arc = window.innerWidth < 700 ? 55 : 115;
  return (
    <div
      className={`sprite-journey sprite-${item.key} ${companion ? "sprite-companion" : ""} ${className} ${booting ? "booting" : ""} ${smashing ? "smashing" : ""} ${activeThrow ? "batman-throwing" : ""} ${slam ? "hulk-impact" : ""}`}
      style={position ? { left: position.left, top: position.top, right: "auto", bottom: "auto" } : undefined}
      aria-hidden={onActivate ? undefined : true}
    >
      {item.key === "ironman" && !companion && (
        <span className="thruster-trail">
          <i />
          <b />
          <em />
        </span>
      )}
      {activeThrow && (
        <span
          className="batarang-flight"
          style={{
            "--flight-x": `${throwProgress * travel}px`,
            "--flight-y": `${-Math.sin(throwProgress * Math.PI) * arc}px`,
            "--throw-progress": throwProgress,
          }}
        >
          <span className="journey-batarang" />
        </span>
      )}
      {item.key === "wolverine" && !companion && progress > 0.24 && progress < 0.78 && (
        <span className="journey-slash">
          <i />
          <b />
          <em />
        </span>
      )}
      {slam && (
        <div className="hulk-effects">
          <span className="hulk-dust dust-one" />
          <span className="hulk-dust dust-two" />
          <i />
          <b />
          <em />
        </div>
      )}
      <span
        className="journey-sprite"
        style={style}
        role={onActivate ? "button" : undefined}
        tabIndex={onActivate ? 0 : undefined}
        aria-label={onActivate ? activateLabel : undefined}
        onClick={onActivate}
        onKeyDown={onActivate ? (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onActivate();
          }
        } : undefined}
      />
      {speech && (
        <>
          <button
            type="button"
            className="team-hitbox"
            aria-label={`Hear ${item.label.toLowerCase()}`}
            aria-expanded={speaking}
            onClick={onToggleSpeech}
          />
          <span className={`comic-bubble ${speaking ? "is-speaking" : ""}`} role="status">
            {speech}
          </span>
        </>
      )}
      {!companion && (
        <span className="journey-label">
          {item.label}
          <span> ✳</span>
        </span>
      )}
    </div>
  );
}

export default function SpriteJourney() {
  const [speaking, setSpeaking] = useState(null);
  const [booting, setBooting] = useState(false);
  const [nightWatch, setNightWatch] = useState(false);
  const [clawing, setClawing] = useState(false);
  const [transforming, setTransforming] = useState(false);
  const [transformed, setTransformed] = useState(false);
  const [smashing, setSmashing] = useState(false);
  const [webConnect, setWebConnect] = useState(null);
  const [scene, setScene] = useState({
    key: null,
    progress: 0,
    label: "",
    asset: "",
    secondary: null,
  });
  const [loadedAssets, setLoadedAssets] = useState({});
  const [scrolling, setScrolling] = useState(false);
  const [teamPositions, setTeamPositions] = useState({});
  useEffect(() => {
    if (scene.key !== "team") return;
    const section = document.querySelector("#contact");
    const intro = section?.querySelector(".contact-intro");
    const heading = section?.querySelector(".contact-content h2");
    const email = section?.querySelector(".email-link");
    const footer = section?.querySelector(".footer");
    if (!section || !intro || !heading || !email || !footer) return;
    const update = () => {
      const area = section.getBoundingClientRect();
      const a = intro.getBoundingClientRect();
      const h = heading.getBoundingClientRect();
      const e = email.getBoundingClientRect();
      const f = footer.getBoundingClientRect();
      const mobile = area.width <= 700;
      const size = mobile
        ? Math.max(70, Math.min(92, area.width * .19))
        : Math.max(100, Math.min(150, area.width * .08));
      const x = (value) => Math.max(12, Math.min(area.width - size - 12, value - area.left));
      const y = (value) => value - area.top;
      const lower = y(f.top) - size - (mobile ? 24 : 16);
      setTeamPositions({
        batman: { left: x(a.left + a.width * .22), top: y(a.top) - size - 22 },
        webhero: { left: x(h.left + h.width * .55), top: y(h.top) - size * .72 },
        ironman: { left: x(area.right - size - 20), top: y(h.top) - size * .95 },
        wolverine: { left: x(e.left + e.width * .18), top: lower },
        hulk: { left: x(area.left + area.width * .5 - size * .5), top: lower },
        optimus: { left: x(area.right - size - 20), top: lower },
      });
    };
    const observer = new ResizeObserver(update);
    [section, intro, heading, email, footer].forEach((node) => observer.observe(node));
    let active = true;
    const refresh = () => { if (active) update(); };
    const firstFrame = requestAnimationFrame(refresh);
    const settledFrame = requestAnimationFrame(() => requestAnimationFrame(refresh));
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);
    window.visualViewport?.addEventListener("resize", refresh);
    section.querySelector(".contact-content")?.addEventListener("transitionend", refresh);
    refresh();
    return () => {
      active = false;
      observer.disconnect();
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(settledFrame);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
      window.visualViewport?.removeEventListener("resize", refresh);
      section.querySelector(".contact-content")?.removeEventListener("transitionend", refresh);
    };
  }, [scene.key]);
  useEffect(() => {
    const keys = scene.key === "team" ? scenes.map((item) => item.key) : [scene.key, scene.secondary?.key].filter(Boolean);
    keys.forEach((key) => {
      if (loadedAssets[key]) return;
      const item = scenes.find((candidate) => candidate.key === key);
      if (item) item.asset().then((asset) => setLoadedAssets((current) => current[key] ? current : { ...current, [key]: asset }));
    });
  }, [scene.key, scene.secondary?.key, loadedAssets]);
  useEffect(() => {
    let frame = 0;
    let idleTimer;
    const update = () => {
      frame = 0;
      setScene(getScene());
    };
    const onScroll = () => {
      setScrolling(true);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setScrolling(false), 140);
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle(
      "sprite-scene-wolverine",
      scene.key === "wolverine",
    );
    return () =>
      document.documentElement.classList.remove("sprite-scene-wolverine");
  }, [scene.key]);
  useEffect(() => {
    if (!booting) return;
    document.documentElement.classList.add("iron-boot");
    const timer = window.setTimeout(() => setBooting(false), 2400);
    return () => {
      window.clearTimeout(timer);
      document.documentElement.classList.remove("iron-boot");
    };
  }, [booting]);
  useEffect(() => {
    if (!nightWatch) return;
    document.documentElement.classList.add("night-watch");
    const timer = window.setTimeout(() => setNightWatch(false), 2800);
    return () => {
      window.clearTimeout(timer);
      document.documentElement.classList.remove("night-watch");
    };
  }, [nightWatch]);
  useEffect(() => {
    if (!clawing) return;
    document.documentElement.classList.add("claw-reveal");
    let tearLayer;
    const tearTimer = window.setTimeout(() => {
      const source = document.querySelector("#root");
      if (!source || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      tearLayer = document.createElement("div");
      tearLayer.className = "claw-page-tear";
      document.body.append(tearLayer);
      const bounds = tearLayer.getBoundingClientRect();
      for (const side of ["top", "right", "bottom", "left"]) {
        const piece = document.createElement("div");
        piece.className = `claw-page-piece claw-page-${side}`;
        const copy = source.cloneNode(true);
        copy.removeAttribute("id");
        copy.classList.add("claw-page-copy");
        copy.style.top = `${-window.scrollY - bounds.top}px`;
        copy.style.left = `${-bounds.left}px`;
        piece.append(copy);
        tearLayer.append(piece);
      }
    }, 1080);
    const endTimer = window.setTimeout(() => setClawing(false), 2150);
    return () => {
      window.clearTimeout(tearTimer);
      window.clearTimeout(endTimer);
      tearLayer?.remove();
      document.documentElement.classList.remove("claw-reveal");
    };
  }, [clawing]);
  useEffect(() => {
    document.documentElement.classList.toggle("optimus-transformed", transformed);
    return () => document.documentElement.classList.remove("optimus-transformed");
  }, [transformed]);
  useEffect(() => {
    if (!transforming) return;
    const swapTimer = window.setTimeout(() => setTransformed((current) => !current), 640);
    const endTimer = window.setTimeout(() => setTransforming(false), 1550);
    return () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(endTimer);
    };
  }, [transforming]);
  useEffect(() => {
    if (!smashing) return;
    document.documentElement.classList.add("hulk-smash");
    const timer = window.setTimeout(() => setSmashing(false), 1050);
    return () => {
      window.clearTimeout(timer);
      document.documentElement.classList.remove("hulk-smash");
    };
  }, [smashing]);
  useEffect(() => {
    if (!webConnect) return;
    const { targets } = webConnect;
    targets.forEach((target) => {
      const rect = target.getBoundingClientRect();
      const pullX = Math.max(-28, Math.min(28, (window.innerWidth / 2 - rect.left - rect.width / 2) * .1));
      const pullY = Math.max(-18, Math.min(18, (window.innerHeight / 2 - rect.top - rect.height / 2) * .1));
      target.style.setProperty("--web-pull-x", `${pullX}px`);
      target.style.setProperty("--web-pull-y", `${pullY}px`);
      target.classList.add("web-connected");
    });
    const timer = window.setTimeout(() => setWebConnect(null), 1600);
    return () => {
      window.clearTimeout(timer);
      targets.forEach((target) => {
        target.classList.remove("web-connected");
        target.style.removeProperty("--web-pull-x");
        target.style.removeProperty("--web-pull-y");
      });
    };
  }, [webConnect]);
  const startWebConnect = (event) => {
    if (webConnect) return;
    const sprite = event?.currentTarget ?? document.querySelector(".sprite-motion:not(.team-scene) .sprite-webhero .journey-sprite");
    if (!sprite) return;
    const rect = sprite.getBoundingClientRect();
    const targets = [...document.querySelectorAll(".education-layout h2, .education-row")]
      .filter((target) => {
        const box = target.getBoundingClientRect();
        return box.bottom > 0 && box.top < window.innerHeight;
      })
      .slice(0, 3);
    if (!targets.length) return;
    setWebConnect({
      from: { x: rect.left + rect.width * .48, y: rect.top + rect.height * .58 },
      lines: targets.map((target) => {
        const box = target.getBoundingClientRect();
        return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      }),
      targets,
    });
  };
  if (!scene.key) return null;
  if (scene.key === "team")
    return createPortal(
      <div
        className={`sprite-motion team-scene ${scrolling ? "scrolling" : "idle"}`}
        aria-label="Character crew gathering"
      >
        {scenes.map((item) => (
          <Sprite
            key={item.key}
            item={{ ...item, asset: loadedAssets[item.key] }}
            progress={
              item.key === "ironman"
                ? 0.375
                : item.key === "batman"
                  ? 0.375
                : item.key === "wolverine"
                  ? 0.375
                : item.key === "optimus"
                  ? 0.0625
                  : 0.0625
            }
            companion
            className={`team-${item.key}`}
            position={teamPositions[item.key]}
            speech={crewLines[item.key]}
            speaking={speaking === item.key}
            onToggleSpeech={() => setSpeaking((current) => current === item.key ? null : item.key)}
          />
        ))}
      </div>,
      document.querySelector("#contact"),
    );
  return (
    <div className={`sprite-motion ${scrolling ? "scrolling" : "idle"}`}>
      {nightWatch && createPortal(
        <div className="bat-signal-screen" aria-hidden="true">
          <span className="bat-signal-beam" />
          <span className="bat-signal-light">
            <svg viewBox="0 0 240 120" focusable="false" aria-hidden="true">
              <path d="M120 25 109 8 104 31C79 24 48 14 0 10c18 15 25 31 23 48 13-12 26-10 38 7 12-13 22-9 33 13 10-9 18-4 26 21 8-25 16-30 26-21 11-22 21-26 33-13 12-17 25-19 38-7-2-17 5-33 23-48-48 4-79 14-104 21L131 8z" />
            </svg>
          </span>
        </div>,
        document.body,
      )}
      {clawing && createPortal(
        <div className="claw-screen" aria-hidden="true">
          <svg className="claw-marks" viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
            <g className="claw-pass claw-pass-right">
              <path pathLength="1" d="M 244 270 L 690 716" />
              <path pathLength="1" d="M 277 249 L 723 695" />
              <path pathLength="1" d="M 310 228 L 756 674" />
            </g>
            <g className="claw-pass claw-pass-left">
              <path pathLength="1" d="M 756 270 L 310 716" />
              <path pathLength="1" d="M 723 249 L 277 695" />
              <path pathLength="1" d="M 690 228 L 244 674" />
            </g>
            <path className="claw-tear-seam" pathLength="1" d="M 244 270 L 690 716 M 310 228 L 756 674" />
          </svg>
        </div>,
        document.body,
      )}
      {transforming && createPortal(
        <div className="transform-screen" aria-hidden="true"><span /><span /></div>,
        document.body,
      )}
      {webConnect && createPortal(
        <svg className="web-connect-screen" aria-hidden="true" width="100%" height="100%">
          {webConnect.lines.map((point, index) => (
            <line key={index} pathLength="1" x1={webConnect.from.x} y1={webConnect.from.y} x2={point.x} y2={point.y} style={{ animationDelay: `${index * .1}s` }} />
          ))}
        </svg>,
        document.body,
      )}
      {scene.secondary &&
        !["batman", "hulk", "webhero"].includes(scene.key) && (
          <Sprite item={{ ...scene.secondary, asset: loadedAssets[scene.secondary.key] }} progress={1} companion />
        )}
      <Sprite
        item={{ ...scene, asset: loadedAssets[scene.key] }}
        progress={scene.progress}
        onActivate={scene.key === "ironman" ? () => setBooting(true) : scene.key === "batman" ? () => setNightWatch(true) : scene.key === "wolverine" ? () => setClawing(true) : scene.key === "optimus" ? () => { if (!transforming) setTransforming(true); } : scene.key === "hulk" ? () => setSmashing(true) : scene.key === "webhero" ? startWebConnect : undefined}
        activateLabel={scene.key === "batman" ? "Activate Batman night watch" : scene.key === "wolverine" ? "Reveal the next project with Wolverine" : scene.key === "optimus" ? "Transform the experience layout" : scene.key === "hulk" ? "Activate Hulk smash" : scene.key === "webhero" ? "Connect the page with Spider-Man's webs" : "Activate Iron Man system boot"}
        booting={scene.key === "ironman" && booting}
        smashing={scene.key === "hulk" && smashing}
      />
    </div>
  );
}
