// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function Toast({ v }: { v: any }) {
  return (
    <>
      <div role="status" style={{ position: "fixed", left: "50%", transform: "translateX(-50%)", bottom: "88px", zIndex: "40", maxWidth: "min(420px,calc(100% - 32px))", padding: "12px 16px", borderRadius: "14px", background: "#03453C", color: "#FAF7F0", fontSize: "14px", lineHeight: "1.4", boxShadow: "0 8px 24px rgba(0,0,0,.18)" }}>
        {v.toast}
      </div>
    </>
  );
}
