// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Review({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "28px 20px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <div style={{ fontSize: "26px", fontWeight: "700", letterSpacing: "-0.02em" }}>
            {"Réviser"}
          </div>
          <div style={{ fontSize: "14px", color: "var(--ink2)", lineHeight: "1.45" }}>
            {"Répétition espacée : chaque élément revient au bon moment, plus souvent s'il est difficile."}
          </div>
        </div>
        <div style={{ background: "var(--hero)", color: "#FAF7F0", borderRadius: "24px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#FCC35C" }}>
            {"Session du jour"}
          </div>
          <div style={{ fontSize: "22px", fontWeight: "700" }}>
            {v.rv.headline}
          </div>
          <div style={{ fontSize: "14px", color: "rgba(250,247,240,.82)" }}>
            {v.rv.sub}
          </div>
          <button onClick={v.rv.start} style={{ minHeight: "52px", border: "none", borderRadius: "14px", background: "#FCC35C", color: "#03453C", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>
            {v.rv.btn}
          </button>
        </div>
        {v.rv.hasHard ? (
          <>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontWeight: "700", fontSize: "15px" }}>
                {"Lettres difficiles"}
              </div>
              <div dir="rtl" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {(v.rv.hard || []).map((h: any, $index: number) => (
                  <React.Fragment key={$index}>
                    <button onClick={h.open} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 12px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--bad-soft)", color: "var(--ink)", cursor: "pointer" }}>
                      <span lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(26px * var(--ar))" }}>
                        {h.c}
                      </span>
                      <span dir="ltr" style={{ fontSize: "12px", color: "var(--bad)", fontWeight: "700" }}>
                        {h.e}{" err."}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </>
        ) : null}
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
          <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "6px" }}>
            {"À retravailler"}
          </div>
          {(v.rv.items || []).map((r: any, $index: number) => (
            <React.Fragment key={$index}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderTop: "1px solid var(--line)" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontWeight: "600", fontSize: "14px" }}>
                    {r.label}
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--ink2)" }}>
                    {r.sub}
                  </span>
                </div>
                <span lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(24px * var(--ar))" }}>
                  {r.ar}
                </span>
              </div>
            </React.Fragment>
          ))}
          {v.rv.empty ? (
            <>
              <div style={{ fontSize: "14px", color: "var(--ink2)", lineHeight: "1.5" }}>
                {"Rien à retravailler pour l'instant. Les erreurs faites dans les leçons apparaîtront ici."}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
