// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Write({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "28px 20px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "4px" }}>
          <div style={{ fontSize: "26px", fontWeight: "700", letterSpacing: "-0.02em" }}>
            {"Atelier d'écriture"}
          </div>
          <div style={{ fontSize: "14px", color: "var(--ink2)" }}>
            {"Écris avec le doigt ou la souris, de droite à gauche."}
          </div>
        </div>
        <div style={{ display: "flex", gap: "4px", padding: "4px", background: "var(--surface2)", borderRadius: "14px" }}>
          {(v.wr.kindSeg || []).map((o: any, $index: number) => (
            <React.Fragment key={$index}>
              <button onClick={o.pick} style={{ flex: "1", minHeight: "40px", border: "none", borderRadius: "10px", background: o.bg, color: o.col, fontWeight: "600", fontSize: "14px", cursor: "pointer" }}>
                {o.label}
              </button>
            </React.Fragment>
          ))}
        </div>
        {v.wr.isForm ? (
          <>
            <div style={{ display: "flex", gap: "4px", padding: "4px", background: "var(--surface2)", borderRadius: "14px" }}>
              {(v.wr.formSeg || []).map((o: any, $index: number) => (
                <React.Fragment key={$index}>
                  <button onClick={o.pick} style={{ flex: "1", minHeight: "40px", border: "none", borderRadius: "10px", background: o.bg, color: o.col, fontWeight: "600", fontSize: "14px", cursor: "pointer" }}>
                    {o.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </>
        ) : null}
        <div dir="rtl" style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "2px 0 6px", scrollbarWidth: "none" }}>
          {(v.wr.strip || []).map((it: any, $index: number) => (
            <React.Fragment key={$index}>
              <button onClick={it.pick} style={{ flex: "none", minWidth: "48px", height: "52px", padding: "0 10px", borderRadius: "14px", border: `2px solid ${it.bd}`, background: it.bg, color: "var(--ink)", cursor: "pointer", fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(24px * var(--ar))" }}>
                {it.g}
              </button>
            </React.Fragment>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontWeight: "700", fontSize: "16px" }}>
              {v.wr.name}
            </div>
            <div style={{ fontSize: "13px", color: "var(--ink2)" }}>
              {v.wr.desc}
            </div>
          </div>
          <div style={{ display: "flex", gap: "4px", padding: "4px", background: "var(--surface2)", borderRadius: "12px" }}>
            {(v.wr.modeSeg || []).map((o: any, $index: number) => (
              <React.Fragment key={$index}>
                <button onClick={o.pick} style={{ minHeight: "36px", padding: "0 10px", border: "none", borderRadius: "9px", background: o.bg, color: o.col, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
                  {o.label}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", width: "100%", height: "300px", borderRadius: "22px", overflow: "hidden", background: "var(--paper)", border: "1px solid var(--line)", touchAction: "none" }}>
          <canvas ref={v.bgRef} style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}></canvas>
          <canvas ref={v.drawRef} aria-label="Zone d'écriture" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", touchAction: "none", cursor: "crosshair" }}></canvas>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: "8px" }}>
          <button onClick={v.wr.pen} style={{ minHeight: "56px", borderRadius: "14px", border: "1px solid var(--line)", background: v.wr.penBg, color: v.wr.penCol, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", fontSize: "11px", fontWeight: "600" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="M12 20h9"></path>
              <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"></path>
            </svg>
            {"Stylo"}
          </button>
          <button onClick={v.wr.eraser} style={{ minHeight: "56px", borderRadius: "14px", border: "1px solid var(--line)", background: v.wr.erBg, color: v.wr.erCol, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", fontSize: "11px", fontWeight: "600" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"></path>
              <path d="M22 21H7"></path>
              <path d="m5 11 9 9"></path>
            </svg>
            {"Gomme"}
          </button>
          <button onClick={v.wr.undo} style={{ minHeight: "56px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", fontSize: "11px", fontWeight: "600" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="M9 14 4 9l5-5"></path>
              <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"></path>
            </svg>
            {"Annuler"}
          </button>
          <button onClick={v.wr.clear} style={{ minHeight: "56px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", fontSize: "11px", fontWeight: "600" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
              <path d="M3 3v5h5"></path>
            </svg>
            {"Effacer"}
          </button>
          <button onClick={v.wr.animate} style={{ minHeight: "56px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", fontSize: "11px", fontWeight: "600" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <polygon points="6 3 20 12 6 21 6 3"></polygon>
            </svg>
            {"Sens"}
          </button>
        </div>
        <button onClick={v.wr.check} style={{ minHeight: "54px", borderRadius: "16px", border: "none", background: "var(--em)", color: "#fff", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>
          {"Vérifier mon tracé"}
        </button>
        {v.wr.hasRes ? (
          <>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                <div style={{ fontWeight: "700", fontSize: "17px", color: v.wr.res.col }}>
                  {v.wr.res.msg}
                </div>
                <div style={{ fontSize: "28px", fontWeight: "700" }}>
                  {v.wr.res.score}{"%"}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "10px" }}>
                <div style={{ background: "var(--surface2)", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "12px", color: "var(--ink2)" }}>
                    {"Forme couverte"}
                  </span>
                  <span style={{ fontWeight: "700", fontSize: "18px" }}>
                    {v.wr.res.recall}{"%"}
                  </span>
                </div>
                <div style={{ background: "var(--surface2)", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "12px", color: "var(--ink2)" }}>
                    {"Tracé dans la forme"}
                  </span>
                  <span style={{ fontWeight: "700", fontSize: "18px" }}>
                    {v.wr.res.precision}{"%"}
                  </span>
                </div>
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5" }}>
                {v.wr.res.tip}
              </div>
              <div style={{ fontSize: "12px", color: "var(--ink2)", lineHeight: "1.45" }}>
                {"Correction par superposition avec le modèle : elle mesure la forme, la position et la présence des points, pas l'ordre des traits."}
              </div>
            </div>
          </>
        ) : null}
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ fontWeight: "700", fontSize: "14px" }}>
            {"Règles de tracé"}
          </div>
          <div style={{ fontSize: "14px", lineHeight: "1.55", color: "var(--ink2)" }}>
            {"On écrit de droite à gauche, sur la ligne de base (pointillés). On trace d'abord le corps de la lettre ou du mot, puis on ajoute les points et les voyelles. Le bouton « Sens » montre le sens de lecture du modèle."}
          </div>
        </div>
      </div>
    </>
  );
}
