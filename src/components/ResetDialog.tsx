// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function ResetDialog({ v }: { v: any }) {
  return (
    <>
      <div style={{ position: "fixed", inset: "0", zIndex: "50", background: "rgba(10,25,21,.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div style={{ background: "var(--surface)", color: "var(--ink)", borderRadius: "24px", padding: "22px", maxWidth: "360px", width: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ fontWeight: "700", fontSize: "18px" }}>
            {"Réinitialiser la progression ?"}
          </div>
          <div style={{ fontSize: "14px", color: "var(--ink2)", lineHeight: "1.5" }}>
            {"XP, badges, leçons, révisions et lettres maîtrisées seront effacés. Les réglages sont conservés."}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "10px" }}>
            <button onClick={v.cancelReset} style={{ minHeight: "48px", borderRadius: "14px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", fontWeight: "600", cursor: "pointer" }}>
              {"Annuler"}
            </button>
            <button onClick={v.doReset} style={{ minHeight: "48px", borderRadius: "14px", border: "none", background: "var(--bad)", color: "#fff", fontWeight: "700", cursor: "pointer" }}>
              {"Réinitialiser"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
