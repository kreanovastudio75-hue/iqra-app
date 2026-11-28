// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Quiz({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "16px 20px 24px", display: "flex", flexDirection: "column", gap: "18px", minHeight: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <button onClick={v.quitQuiz} aria-label="Quitter" style={{ width: "44px", height: "44px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center", cursor: "pointer", flex: "none" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
          <div style={{ flex: "1", height: "10px", borderRadius: "10px", background: "var(--surface2)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: v.qz.progW, background: "var(--em)", borderRadius: "10px", transition: "width .35s" }}></div>
          </div>
          <div style={{ fontSize: "14px", color: "var(--ink2)", fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
            {v.qz.count}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <div style={{ fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold-ink)", fontWeight: "600" }}>
            {v.qz.title}
          </div>
          <div style={{ fontSize: "20px", fontWeight: "700", lineHeight: "1.3", textWrap: "pretty" }}>
            {v.qz.instr}
          </div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "24px", padding: "22px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center", minHeight: "150px", justifyContent: "center" }}>
          {v.qz.hasAr ? (
            <>
              <div lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: v.qz.arFs, lineHeight: "1.6" }}>
                {v.qz.ar}
              </div>
            </>
          ) : null}
          {v.qz.hasSub ? (
            <>
              <div style={{ fontSize: "15px", color: "var(--ink2)", lineHeight: "1.4" }}>
                {v.qz.sub}
              </div>
            </>
          ) : null}
          {v.qz.hasAudio ? (
            <>
              <button onClick={v.qz.play} style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "none", background: "var(--em-soft)", color: "var(--em)", fontWeight: "600", fontSize: "15px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
                  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
                  <path d="M16 9a5 5 0 0 1 0 6"></path>
                  <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
                </svg>
                {"Écouter"}
              </button>
            </>
          ) : null}
        </div>
        {v.qz.isMcq ? (
          <>
            <div style={{ display: "grid", gridTemplateColumns: v.qz.cols, gap: "10px" }}>
              {(v.qz.choices || []).map((ch: any, $index: number) => (
                <React.Fragment key={$index}>
                  <button onClick={ch.pick} style={{ minHeight: "60px", padding: "10px 14px", borderRadius: "16px", border: `2px solid ${ch.bd}`, background: ch.bg, color: "var(--ink)", opacity: ch.op, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "600", transition: "all .15s" }}>
                    {ch.hasAr ? (
                      <>
                        <span lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: ch.fs, fontWeight: "500", lineHeight: "1.5" }}>
                          {ch.ar}
                        </span>
                      </>
                    ) : null}
                    {ch.hasFr ? (
                      <>
                        <span>
                          {ch.fr}
                        </span>
                      </>
                    ) : null}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </>
        ) : null}
        {v.qz.isOrder ? (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ minHeight: "84px", borderRadius: "18px", border: "2px dashed var(--line)", background: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
                <span lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(44px * var(--ar))", lineHeight: "1.5" }}>
                  {v.qz.built}
                </span>
              </div>
              <div dir="rtl" style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
                {(v.qz.tiles || []).map((tl: any, $index: number) => (
                  <React.Fragment key={$index}>
                    <button onClick={tl.pick} style={{ width: "60px", height: "64px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", opacity: tl.op, cursor: "pointer", fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(30px * var(--ar))" }}>
                      {tl.ch}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,2fr)", gap: "10px" }}>
                <button onClick={v.qz.undo} style={{ minHeight: "52px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", fontWeight: "600", cursor: "pointer" }}>
                  {"Effacer"}
                </button>
                <button onClick={v.qz.check} style={{ minHeight: "52px", borderRadius: "14px", border: "none", background: "var(--em)", color: "#fff", fontWeight: "700", fontSize: "16px", cursor: "pointer", opacity: v.qz.checkOp }}>
                  {"Vérifier"}
                </button>
              </div>
            </div>
          </>
        ) : null}
        {v.qz.answered ? (
          <>
            <div style={{ marginTop: "auto", borderRadius: "20px", padding: "18px", background: v.qz.fbBg, border: `1px solid ${v.qz.fbBd}`, display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontWeight: "700", fontSize: "17px", color: v.qz.fbCol }}>
                {v.qz.fbTitle}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.5", color: "var(--ink)", textWrap: "pretty" }}>
                {v.qz.explain}
              </div>
              <button onClick={v.qz.next} style={{ minHeight: "52px", borderRadius: "14px", border: "none", background: "var(--em)", color: "#fff", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>
                {"Continuer"}
              </button>
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
