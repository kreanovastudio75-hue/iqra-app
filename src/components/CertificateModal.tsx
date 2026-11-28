// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';


export default function CertificateModal({ v }: { v: any }) {
  return (
    <>
      <div onClick={v.closeCert} style={{ position: "fixed", inset: "0", zIndex: "50", background: "rgba(10,25,21,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div style={{ background: "#FAF7F0", color: "#03453C", borderRadius: "20px", padding: "10px", maxWidth: "380px", width: "100%" }}>
          <div style={{ border: "2px solid #FCC35C", borderRadius: "14px", padding: "28px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textAlign: "center" }}>
            <div lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "30px", color: "#035247" }}>
              {"شَهَادَة"}
            </div>
            <div style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: "700", color: "#875A0C" }}>
              {"Certificat de progression"}
            </div>
            <div style={{ fontSize: "14px", marginTop: "10px" }}>
              {"Iqra atteste la réussite du"}
            </div>
            <div style={{ fontSize: "22px", fontWeight: "700" }}>
              {"Niveau "}{v.certView.n}{" · "}{v.certView.t}
            </div>
            <div style={{ fontSize: "14px", color: "#5A6964" }}>
              {"le "}{v.certView.date}
            </div>
            <img src="/icons/iqra-icon.png" alt="Iqra" style={{ width: "48px", height: "48px", borderRadius: "12px", marginTop: "10px" }} />
            <div style={{ fontSize: "12px", color: "#5A6964" }}>
              {"Chaque lettre éclaire ton chemin"}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
