// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Letters({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "16px 20px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button onClick={v.backFromLetters} aria-label="Retour" style={{ width: "44px", height: "44px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center", cursor: "pointer" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "20px", fontWeight: "700" }}>
              {"L'alphabet arabe"}
            </div>
            <div style={{ fontSize: "13px", color: "var(--ink2)" }}>
              {v.masteredCount}{" / 28 lettres maîtrisées · lecture de droite à gauche"}
            </div>
          </div>
        </div>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "10px" }}>
          {(v.letterGrid || []).map((lt: any, $index: number) => (
            <React.Fragment key={$index}>
              <button onClick={lt.open} style={{ aspectRatio: "1/1.1", borderRadius: "18px", border: lt.bd, background: lt.bg, color: "var(--ink)", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", padding: "6px" }}>
                <span lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(34px * var(--ar))", lineHeight: "1.3" }}>
                  {lt.c}
                </span>
                <span dir="ltr" style={{ fontSize: "11px", color: "var(--ink2)", fontWeight: "500" }}>
                  {lt.n}
                </span>
              </button>
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
