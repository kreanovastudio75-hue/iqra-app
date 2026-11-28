// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Result({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "40px 20px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "stretch", minHeight: "100vh", justifyContent: "center" }}>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "28px", padding: "28px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center" }}>
          <div lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(34px * var(--ar))", color: "var(--em)" }}>
            {v.res.ar}
          </div>
          <div style={{ fontSize: "15px", color: "var(--ink2)" }}>
            {v.res.title}
          </div>
          <div style={{ fontSize: "64px", fontWeight: "700", letterSpacing: "-0.03em", lineHeight: "1" }}>
            {v.res.pct}{"%"}
          </div>
          <div style={{ fontSize: "15px", color: "var(--ink2)" }}>
            {v.res.correct}{" bonnes réponses sur "}{v.res.total}
          </div>
          <div style={{ marginTop: "6px", padding: "8px 16px", borderRadius: "999px", background: "rgba(252,195,92,.18)", color: "var(--gold-ink)", fontWeight: "700" }}>
            {"+"}{v.res.xp}{" XP"}
          </div>
          <div style={{ fontSize: "15px", lineHeight: "1.5", maxWidth: "320px", textWrap: "pretty" }}>
            {v.res.msg}
          </div>
        </div>
        {v.res.hasCert ? (
          <>
            <div style={{ borderRadius: "20px", padding: "18px", border: "2px solid var(--gold)", background: "var(--surface)", display: "flex", flexDirection: "column", gap: "4px", textAlign: "center" }}>
              <div style={{ fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold-ink)", fontWeight: "700" }}>
                {"Certificat obtenu"}
              </div>
              <div style={{ fontWeight: "700", fontSize: "16px" }}>
                {v.res.cert}
              </div>
            </div>
          </>
        ) : null}
        {(v.res.badges || []).map((b: any, $index: number) => (
          <React.Fragment key={$index}>
            <div style={{ borderRadius: "16px", padding: "14px 16px", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(252,195,92,.22)", color: "var(--gold-ink)", display: "grid", placeItems: "center" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
                  <circle cx="12" cy="8" r="6"></circle>
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
                </svg>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontWeight: "700" }}>
                  {"Nouveau badge : "}{b.t}
                </span>
                <span style={{ fontSize: "13px", color: "var(--ink2)" }}>
                  {b.d}
                </span>
              </div>
            </div>
          </React.Fragment>
        ))}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "10px" }}>
          <button onClick={v.res.retry} style={{ minHeight: "54px", borderRadius: "16px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", fontWeight: "600", fontSize: "15px", cursor: "pointer" }}>
            {"Recommencer"}
          </button>
          <button onClick={v.res.done} style={{ minHeight: "54px", borderRadius: "16px", border: "none", background: "var(--em)", color: "#fff", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}>
            {"Terminer"}
          </button>
        </div>
      </div>
    </>
  );
}
