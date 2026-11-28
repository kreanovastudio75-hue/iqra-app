// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function LetterCard({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "16px 20px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <button onClick={v.goLetters} aria-label="Retour" style={{ width: "44px", height: "44px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center", cursor: "pointer" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
          <div style={{ fontSize: "14px", color: "var(--ink2)", fontWeight: "500" }}>
            {"Lettre "}{v.L.num}{" / 28"}
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={v.nextLetter} aria-label="Lettre suivante" style={{ width: "44px", height: "44px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center", cursor: "pointer" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
                <path d="m15 18-6-6 6-6"></path>
              </svg>
            </button>
            <button onClick={v.prevLetter} aria-label="Lettre précédente" style={{ width: "44px", height: "44px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center", cursor: "pointer" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          </div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "24px", padding: "22px", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center" }}>
          <div lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(150px * var(--ar))", lineHeight: "1.25", color: "var(--ink)" }}>
            {v.L.c}
          </div>
          <div lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(26px * var(--ar))", color: "var(--em)" }}>
            {v.L.ar}
          </div>
          <div style={{ fontSize: "22px", fontWeight: "700" }}>
            {v.L.n}
          </div>
          <div style={{ fontSize: "14px", color: "var(--ink2)" }}>
            {"Son : "}{v.L.t}{" · "}{v.L.d}
          </div>
          <button onClick={v.playLetter} style={{ marginTop: "10px", minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "none", background: "var(--em)", color: "#fff", fontWeight: "600", fontSize: "15px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
              <path d="M16 9a5 5 0 0 1 0 6"></path>
              <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
            </svg>
            {"Écouter / réécouter"}
          </button>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontWeight: "700", fontSize: "15px" }}>
            {"Prononciation"}
          </div>
          <div style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--ink)", textWrap: "pretty" }}>
            {v.L.art}
          </div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ fontWeight: "700", fontSize: "15px" }}>
            {"Les quatre formes"}
          </div>
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "8px" }}>
            {(v.L.forms || []).map((f: any, $index: number) => (
              <React.Fragment key={$index}>
                <div style={{ background: "var(--surface2)", borderRadius: "14px", padding: "10px 4px", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
                  <span lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(38px * var(--ar))", lineHeight: "1.5" }}>
                    {f.g}
                  </span>
                  <span dir="ltr" style={{ fontSize: "12px", color: "var(--ink2)", fontWeight: "500" }}>
                    {f.l}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
          {v.L.nc ? (
            <>
              <div style={{ fontSize: "13px", color: "var(--gold-ink)", lineHeight: "1.45" }}>
                {"Cette lettre ne s'attache jamais à la lettre qui la suit : ses formes initiale et isolée sont identiques."}
              </div>
            </>
          ) : null}
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <div style={{ fontWeight: "700", fontSize: "15px" }}>
              {"Exemple"}
            </div>
            {v.showPh ? (
              <>
                <div style={{ fontSize: "14px", color: "var(--ink2)", fontStyle: "italic" }}>
                  {v.L.wt}
                </div>
              </>
            ) : null}
            {v.showTr ? (
              <>
                <div style={{ fontSize: "15px" }}>
                  {v.L.wf}
                </div>
              </>
            ) : null}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(36px * var(--ar))" }}>
              {v.L.w}
            </span>
            <button onClick={v.playWord} aria-label="Écouter le mot" style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid var(--line)", background: "var(--surface2)", color: "var(--em)", display: "grid", placeItems: "center", cursor: "pointer" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
                <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
                <path d="M16 9a5 5 0 0 1 0 6"></path>
              </svg>
            </button>
          </div>
        </div>
        {v.L.hasSim ? (
          <>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontWeight: "700", fontSize: "15px" }}>
                {"Ne pas confondre"}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {(v.L.sim || []).map((s: any, $index: number) => (
                  <React.Fragment key={$index}>
                    <button onClick={s.open} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 14px 8px 10px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface2)", color: "var(--ink)", cursor: "pointer" }}>
                      <span lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(30px * var(--ar))", lineHeight: "1.3" }}>
                        {s.c}
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                        <span style={{ fontWeight: "600", fontSize: "14px" }}>
                          {s.n}
                        </span>
                        <span style={{ fontSize: "12px", color: "var(--ink2)" }}>
                          {s.d}
                        </span>
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </>
        ) : null}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "10px" }}>
          <button onClick={v.writeLetter} style={{ minHeight: "52px", borderRadius: "16px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", fontWeight: "600", fontSize: "15px", cursor: "pointer" }}>
            {"Tracer la lettre"}
          </button>
          <button onClick={v.practiceLetter} style={{ minHeight: "52px", borderRadius: "16px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", fontWeight: "600", fontSize: "15px", cursor: "pointer" }}>
            {"Mémoriser (quiz)"}
          </button>
        </div>
        <button onClick={v.toggleMastered} style={{ minHeight: "54px", borderRadius: "16px", border: "2px solid var(--em)", background: v.L.mBg, color: v.L.mCol, fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>
          {v.L.mLabel}
        </button>
      </div>
    </>
  );
}
