"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { closure } from "@/lib/closure";
import "@/styles/closure.scss";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const glints = [
  [61, 10, 0], [79, 15, 2.4], [83, 21, 1.2], [72, 48, 3.5],
  [90, 57, 0.6], [84, 70, 4.1], [45, 69, 2.1], [32, 81, 1.5],
] as const;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export default function ClosureScreen() {
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [remaining, setRemaining] = useState<number>(closure.redirectSeconds);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!hydrated || paused) return;
    const timer = window.setInterval(() => setRemaining(seconds => Math.max(0, seconds - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [hydrated, paused]);

  useEffect(() => {
    if (hydrated && !paused && remaining === 0) window.location.replace(closure.destination);
  }, [hydrated, paused, remaining]);

  return <div className="closure-screen">
    <a href="#closure-notice" className="skip-link">Skip to closure notice</a>
    <div className="closure-screen__backdrop" aria-hidden="true" />
    <div className="closure-screen__glints" aria-hidden="true">
      {glints.map(([x, y, delay], i) => <i key={i} style={{ "--x": `${x}%`, "--y": `${y}%`, "--delay": `${delay}s` } as CSSProperties} />)}
    </div>
    <header className="closure-screen__brand">CarSpa Marbella</header>
    <main id="closure-notice" className="closure-screen__main">
      <div className="closure-screen__content">
        <h1>Permanently closed.</h1>
        <p className="closure-screen__intro">Our Marbella studio is permanently closed. Thank you for being part of our journey.</p>
        <p className="closure-screen__spanish" lang="es">Cerrado permanentemente. Gracias por acompañarnos.</p>
        <p className="closure-screen__chapter">Our next chapter is in Tromsø.</p>
        <div className="closure-screen__destination">
          <a className="closure-screen__cta" href={closure.destination}>
            Discover CarSpa Troms <Arrow diagonal />
          </a>
          <a className="closure-screen__domain" href={closure.destination}>{closure.destinationLabel}</a>
        </div>
        <div className="closure-screen__redirect">
          {hydrated ? <>
            <p aria-live="off">{paused ? "Automatic redirect paused" : `Continuing in ${remaining} ${remaining === 1 ? "second" : "seconds"}`}</p>
            <button type="button" onClick={() => setPaused(value => !value)}>
              {paused ? "Resume countdown" : "Stay on this page"}
            </button>
          </> : <p>Use the link above to visit CarSpa Troms.</p>}
        </div>
      </div>
    </main>
    <footer className="closure-screen__footer">
      <span aria-hidden="true" className="closure-screen__rule" />
      <p>Marbella <Arrow /> Tromsø</p>
      <span aria-hidden="true" className="closure-screen__rule" />
    </footer>
  </div>;
}
