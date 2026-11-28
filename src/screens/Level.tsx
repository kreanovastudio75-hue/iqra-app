// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Level({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "16px 20px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button onClick={v.goLearn} aria-label="Retour" style={{ width: "44px", height: "44px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center", cursor: "pointer" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
          <div style={{ fontSize: "14px", color: "var(--ink2)", fontWeight: "500" }}>
            {"Niveau "}{v.lvl.n}{" / 12"}
          </div>
        </div>
        <div style={{ background: "var(--hero)", color: "#FAF7F0", borderRadius: "24px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <div dir="rtl" lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(30px * var(--ar))", color: "#FCC35C", lineHeight: "1.5" }}>
            {v.lvl.ar}
          </div>
          <div style={{ fontSize: "24px", fontWeight: "700" }}>
            {v.lvl.t}
          </div>
          <div style={{ fontSize: "14px", color: "rgba(250,247,240,.82)", lineHeight: "1.45" }}>
            {v.lvl.d}
          </div>
        </div>
        {v.lvl.letters ? (
          <>
            <button onClick={v.goLetters} style={{ minHeight: "56px", borderRadius: "18px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", fontWeight: "600", fontSize: "15px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px" }}>
              <span>
                {"Fiches pédagogiques des 28 lettres"}
              </span>
              <span dir="rtl" lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "22px", color: "var(--em)" }}>
                {"ا ب ت"}
              </span>
            </button>
          </>
        ) : null}
        {(v.lvlLessons || []).map((ls: any, $index: number) => (
          <React.Fragment key={$index}>
            <button onClick={ls.open} style={{ textAlign: "left", width: "100%", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "18px", padding: "14px 16px", display: "grid", gridTemplateColumns: "40px minmax(0,1fr) 20px", gap: "14px", alignItems: "center", cursor: "pointer", color: "var(--ink)" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: ls.dotBg, color: ls.dotCol, display: "grid", placeItems: "center", fontWeight: "700", fontSize: "14px" }}>
                {ls.mark}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <div style={{ fontWeight: "600", fontSize: "15px" }}>
                  {ls.t}
                </div>
                <div style={{ fontSize: "13px", color: "var(--ink2)" }}>
                  {ls.s}
                </div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "var(--ink2)", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          </React.Fragment>
        ))}
      </div>
    </>
  );
}
