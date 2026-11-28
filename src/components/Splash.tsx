// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Splash({ v }: { v: any }) {
  return (
    <>
      <div onClick={v.hideSplash} style={{ position: "fixed", inset: "0", zIndex: "60", background: "#03453C", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "18px", padding: "32px", textAlign: "center", color: "#FAF7F0" }}>
        <img src="/icons/iqra-icon.png" alt="Iqra" style={{ width: "132px", height: "132px", borderRadius: "32px", boxShadow: "0 18px 48px rgba(0,0,0,.25)" }} />
        <div style={{ fontSize: "20px", fontWeight: "600", lineHeight: "1.35" }}>
          {"Chaque lettre éclaire ton chemin"}
        </div>
        <div style={{ fontSize: "13px", fontWeight: "600", color: "#FCC35C", letterSpacing: ".04em" }}>
          {"Apprendre · Lire · Écrire · Comprendre"}
        </div>
      </div>
    </>
  );
}
