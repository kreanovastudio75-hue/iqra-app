// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Home({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "20px 20px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img src="/icons/iqra-icon.png" alt="Iqra" style={{ width: "40px", height: "40px", borderRadius: "10px", display: "block" }} />
          <div style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
            <span style={{ fontWeight: "700", fontSize: "17px", letterSpacing: "-0.01em" }}>
              {"Iqra"}
            </span>
            <span style={{ fontSize: "12px", color: "var(--ink2)" }}>
              {"Chaque lettre éclaire ton chemin"}
            </span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <div style={{ fontSize: "24px", fontWeight: "700", letterSpacing: "-0.02em" }}>
              {v.greetFr}
            </div>
            <div style={{ fontSize: "14px", color: "var(--ink2)", textTransform: "capitalize" }}>
              {v.dateFr}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderRadius: "999px", background: "var(--surface)", border: "1px solid var(--line)", fontWeight: "700", fontSize: "15px", color: "var(--gold-ink)", flex: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
            </svg>
            <span>
              {v.streak}
            </span>
          </div>
        </div>
        <div style={{ background: "var(--hero)", color: "#FAF7F0", borderRadius: "24px", padding: "22px", display: "flex", flexDirection: "column", gap: "14px", position: "relative", overflow: "hidden" }}>
          <div dir="rtl" lang="ar" style={{ position: "absolute", left: "-6px", top: "-18px", fontFamily: "'Noto Naskh Arabic',serif", fontSize: "130px", lineHeight: "1", color: "rgba(252,195,92,.14)", pointerEvents: "none" }}>
            {v.heroGlyph}
          </div>
          <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#FCC35C" }}>
            {"Leçon du jour · Niveau "}{v.today.levelN}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", position: "relative" }}>
            <div style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.01em" }}>
              {v.today.title}
            </div>
            <div style={{ fontSize: "14px", color: "rgba(250,247,240,.82)" }}>
              {v.today.levelTitle}{" · "}{v.today.sub}
            </div>
          </div>
          <button onClick={v.continueLesson} style={{ position: "relative", minHeight: "52px", border: "none", borderRadius: "14px", background: "#FCC35C", color: "#03453C", fontWeight: "700", fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            {"Continuer mon apprentissage"}
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round" }}>
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "12px" }}>
          <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ fontSize: "13px", color: "var(--ink2)", fontWeight: "500" }}>
              {"Progression globale"}
            </div>
            <div style={{ fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em" }}>
              {v.globalPct}{"%"}
            </div>
            <div style={{ height: "6px", borderRadius: "6px", background: "var(--surface2)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: v.globalW, background: "var(--em)", borderRadius: "6px", transition: "width .5s" }}></div>
            </div>
          </div>
          <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ fontSize: "13px", color: "var(--ink2)", fontWeight: "500" }}>
              {"Niveau actuel"}
            </div>
            <div style={{ fontSize: "28px", fontWeight: "700", letterSpacing: "-0.02em" }}>
              {v.curLevel.n}
              <span style={{ fontSize: "15px", color: "var(--ink2)", fontWeight: "500" }}>
                {" / 12"}
              </span>
            </div>
            <div style={{ fontSize: "13px", color: "var(--ink2)", lineHeight: "1.3" }}>
              {v.curLevel.t}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "12px" }}>
          <button onClick={v.goLetters} style={{ textAlign: "left", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px", cursor: "pointer", color: "var(--ink)" }}>
            <div style={{ fontSize: "13px", color: "var(--ink2)", fontWeight: "500" }}>
              {"Lettres maîtrisées"}
            </div>
            <div style={{ fontSize: "24px", fontWeight: "700" }}>
              {v.masteredCount}
              <span style={{ fontSize: "14px", color: "var(--ink2)", fontWeight: "500" }}>
                {" / 28"}
              </span>
            </div>
          </button>
          <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ fontSize: "13px", color: "var(--ink2)", fontWeight: "500" }}>
              {"Jours consécutifs"}
            </div>
            <div style={{ fontSize: "24px", fontWeight: "700" }}>
              {v.streak}
              <span style={{ fontSize: "14px", color: "var(--ink2)", fontWeight: "500" }}>
                {" "}{v.streakUnit}
              </span>
            </div>
          </div>
          <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontSize: "13px", color: "var(--ink2)", fontWeight: "500" }}>
              {"Aujourd'hui"}
            </div>
            <div style={{ fontSize: "24px", fontWeight: "700" }}>
              {v.todayMin}
              <span style={{ fontSize: "14px", color: "var(--ink2)", fontWeight: "500" }}>
                {" / "}{v.goalMin}{" min"}
              </span>
            </div>
            <div style={{ height: "6px", borderRadius: "6px", background: "var(--surface2)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: v.todayW, background: "var(--gold)", borderRadius: "6px" }}></div>
            </div>
          </div>
          <button onClick={v.goReview} style={{ textAlign: "left", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px", cursor: "pointer", color: "var(--ink)" }}>
            <div style={{ fontSize: "13px", color: "var(--ink2)", fontWeight: "500" }}>
              {"Erreurs à réviser"}
            </div>
            <div style={{ fontSize: "24px", fontWeight: "700", color: "var(--bad)" }}>
              {v.errorsCount}
            </div>
            <div style={{ fontSize: "12px", color: "var(--em)", fontWeight: "600" }}>
              {"Réviser →"}
            </div>
          </button>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div style={{ fontWeight: "700", fontSize: "16px" }}>
              {"Objectifs de la semaine"}
            </div>
            <div style={{ fontSize: "13px", color: "var(--ink2)" }}>
              {v.xp}{" XP au total"}
            </div>
          </div>
          {(v.weekly || []).map((g: any, $index: number) => (
            <React.Fragment key={$index}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                  <span>
                    {g.t}
                  </span>
                  <span style={{ color: "var(--ink2)", fontVariantNumeric: "tabular-nums" }}>
                    {g.v}{" / "}{g.max}
                  </span>
                </div>
                <div style={{ height: "6px", borderRadius: "6px", background: "var(--surface2)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: g.w, background: "var(--em)", borderRadius: "6px" }}></div>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
