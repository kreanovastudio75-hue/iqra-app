// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Reader({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "16px 20px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button onClick={v.rd.back} aria-label="Retour" style={{ width: "44px", height: "44px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center", cursor: "pointer" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
          <div style={{ fontSize: "14px", color: "var(--ink2)", fontWeight: "500" }}>
            {v.rd.kicker}
          </div>
        </div>
        <div style={{ background: "var(--hero)", color: "#FAF7F0", borderRadius: "24px", padding: "22px", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", textAlign: "center" }}>
          <div lang="ar" dir="rtl" style={{ fontFamily: "'Amiri Quran','Noto Naskh Arabic',serif", fontSize: "calc(34px * var(--ar))", color: "#FCC35C", lineHeight: "1.8" }}>
            {v.rd.ar}
          </div>
          <div style={{ fontSize: "22px", fontWeight: "700" }}>
            {v.rd.title}
          </div>
          <div style={{ fontSize: "14px", color: "rgba(250,247,240,.82)" }}>
            {v.rd.sub}
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button onClick={v.st.togglePh} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "999px", border: "1px solid var(--line)", background: v.rd.phBg, color: v.rd.phCol, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
            {"Phonétique"}
          </button>
          <button onClick={v.st.toggleTr} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "999px", border: "1px solid var(--line)", background: v.rd.trBg, color: v.rd.trCol, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
            {"Traduction"}
          </button>
          <button onClick={v.rd.toggleRepeat} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "999px", border: "1px solid var(--line)", background: v.rd.rpBg, color: v.rd.rpCol, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
            {"Répéter le verset"}
          </button>
          <button onClick={v.rd.playAll} style={{ minHeight: "40px", padding: "0 16px", borderRadius: "999px", border: "none", background: "var(--em)", color: "#fff", fontWeight: "700", fontSize: "13px", cursor: "pointer", marginLeft: "auto" }}>
            {v.rd.allLabel}
          </button>
        </div>
        {v.rd.hasBasmala ? (
          <>
            <div lang="ar" dir="rtl" style={{ textAlign: "center", fontFamily: "'Amiri Quran','Noto Naskh Arabic',serif", fontSize: "calc(26px * var(--ar))", lineHeight: "2", color: "var(--em)" }}>
              {"بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"}
            </div>
          </>
        ) : null}
        {(v.rd.verses || []).map((verse: any, $index: number) => (
          <React.Fragment key={$index}>
            <div style={{ background: "var(--surface)", border: `2px solid ${verse.bd}`, borderRadius: "20px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                <div style={{ minWidth: "32px", height: "32px", padding: "0 8px", borderRadius: "999px", background: "var(--em-soft)", color: "var(--em)", display: "grid", placeItems: "center", fontWeight: "700", fontSize: "13px" }}>
                  {verse.n}
                </div>
                <button onClick={verse.play} style={{ minHeight: "40px", padding: "0 14px", borderRadius: "999px", border: "1px solid var(--line)", background: "var(--surface2)", color: "var(--em)", fontWeight: "600", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" style={{ fill: "currentColor", stroke: "none" }}>
                    <polygon points="6 3 20 12 6 21 6 3"></polygon>
                  </svg>
                  {verse.playLabel}
                </button>
              </div>
              <div lang="ar" dir="rtl" style={{ fontFamily: v.rd.font, fontSize: "calc(30px * var(--ar))", lineHeight: "2.1", textAlign: "right" }}>
                {verse.ar}
              </div>
              {v.showPh ? (
                <>
                  <div style={{ fontSize: "14px", color: "var(--ink2)", fontStyle: "italic", lineHeight: "1.5" }}>
                    {verse.ph}
                  </div>
                </>
              ) : null}
              {v.showTr ? (
                <>
                  <div style={{ fontSize: "15px", lineHeight: "1.55", textWrap: "pretty" }}>
                    {verse.fr}
                  </div>
                </>
              ) : null}
            </div>
          </React.Fragment>
        ))}
        {v.rd.isSurah ? (
          <>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontWeight: "700", fontSize: "15px" }}>
                {"Initiation au Tajwid"}
              </div>
              {(v.tajwid || []).map((tj: any, $index: number) => (
                <React.Fragment key={$index}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingTop: "10px", borderTop: "1px solid var(--line)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
                      <span style={{ fontWeight: "600", fontSize: "14px" }}>
                        {tj.t}
                      </span>
                      <span lang="ar" dir="rtl" style={{ fontFamily: "'Amiri Quran','Noto Naskh Arabic',serif", fontSize: "calc(22px * var(--ar))", color: "var(--em)" }}>
                        {tj.ex}
                      </span>
                    </div>
                    <div style={{ fontSize: "13px", lineHeight: "1.5", color: "var(--ink2)" }}>
                      {tj.d}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </>
        ) : null}
        <button onClick={v.rd.mark} style={{ minHeight: "54px", borderRadius: "16px", border: "2px solid var(--em)", background: v.rd.mBg, color: v.rd.mCol, fontWeight: "700", fontSize: "15px", cursor: "pointer" }}>
          {v.rd.mLabel}
        </button>
        <div style={{ fontSize: "12px", color: "var(--ink2)", lineHeight: "1.5" }}>
          {v.rd.source}
        </div>
      </div>
    </>
  );
}
