// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Learn({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "28px 20px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "6px" }}>
          <div style={{ fontSize: "26px", fontWeight: "700", letterSpacing: "-0.02em" }}>
            {"Apprendre"}
          </div>
          <div style={{ fontSize: "14px", color: "var(--ink2)" }}>
            {"12 niveaux progressifs · 15 à 20 minutes par jour"}
          </div>
        </div>
        {(v.levels || []).map((lv: any, $index: number) => (
          <React.Fragment key={$index}>
            <button onClick={lv.open} style={{ textAlign: "left", width: "100%", background: "var(--surface)", border: `1px solid ${lv.bd}`, borderRadius: "20px", padding: "16px", display: "grid", gridTemplateColumns: "44px minmax(0,1fr) auto", gap: "14px", alignItems: "center", cursor: "pointer", color: "var(--ink)" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "14px", background: lv.badgeBg, color: lv.badgeCol, display: "grid", placeItems: "center", fontWeight: "700", fontSize: "16px" }}>
                {lv.n}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                <div style={{ fontWeight: "600", fontSize: "16px" }}>
                  {lv.t}
                </div>
                <div style={{ fontSize: "13px", color: "var(--ink2)", lineHeight: "1.35" }}>
                  {lv.d}
                </div>
                <div style={{ height: "5px", borderRadius: "5px", background: "var(--surface2)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: lv.w, background: "var(--em)" }}></div>
                </div>
              </div>
              <div dir="rtl" lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(20px * var(--ar))", color: "var(--gold-ink)" }}>
                {lv.ar}
              </div>
            </button>
          </React.Fragment>
        ))}
      </div>
    </>
  );
}
