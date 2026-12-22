import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./coach/coach.css";
// @ts-expect-error — módulo vanilla sin tipos (se compila con esbuild, no con tsc)
import { initCoach } from "./coach/ui.js";

const boxStyle: CSSProperties = {
  maxWidth: 660,
  margin: "12vh auto",
  background: "#0f1520",
  border: "1px solid rgba(148,163,184,.2)",
  borderRadius: 14,
  padding: "26px 28px",
  color: "#e6ecf5",
  fontFamily: 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
  boxShadow: "0 20px 46px rgba(0,0,0,.55)",
};

/**
 * El motor del Draft Coach es vanilla (DOM directo, cero re-renders de React).
 * React sólo aporta el punto de montaje: monta una vez y deja el resto al coach.
 * Si algo falla, se muestra el error en pantalla en vez de dejar la página vacía.
 */
export default function App() {
  const ref = useRef<HTMLDivElement>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!ref.current || ref.current.dataset.mounted) return;
    ref.current.dataset.mounted = "1";
    try {
      initCoach(ref.current);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    }
  }, []);

  return (
    <>
      <div ref={ref} id="coach-root" />
      {err && (
        <div style={boxStyle}>
          <div style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "#f2747d", fontWeight: 700 }}>
            Error de arranque
          </div>
          <h1 style={{ fontSize: 25, lineHeight: 1.15, margin: "12px 0 8px" }}>La consola de draft no pudo iniciar</h1>
          <p style={{ color: "#b8c4d9", fontSize: 14.5, lineHeight: 1.65, margin: "0 0 12px" }}>
            El CSS cargó bien (esta pantalla está oscura, no en blanco), pero falló el motor al montar.
            Recargá con <b style={{ color: "#e6ecf5" }}>Ctrl/Cmd + R</b>; si vuelve a pasar, pasame este mensaje:
          </p>
          <code
            style={{
              display: "block",
              background: "#1b2537",
              border: "1px solid rgba(148,163,184,.2)",
              borderRadius: 6,
              padding: "10px 12px",
              color: "#fca5a5",
              fontSize: 12.5,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {err}
          </code>
        </div>
      )}
    </>
  );
}
