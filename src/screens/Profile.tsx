// Écran généré fidèlement depuis la maquette Iqra (design-reference/Iqra.dc.html).
// Les valeurs affichées viennent de App.renderVals() via la prop `v`.
import React from 'react';
import AccountCard from '../components/AccountCard';

export default function Profile({ v }: { v: any }) {
  return (
    <>
      <div style={{ padding: "28px 20px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ fontSize: "26px", fontWeight: "700", letterSpacing: "-0.02em" }}>
          {"Profil"}
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "22px", padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <div style={{ fontSize: "13px", color: "var(--ink2)" }}>
                {"Rang"}
              </div>
              <div style={{ fontSize: "20px", fontWeight: "700" }}>
                {v.rank.name}
              </div>
            </div>
            <div lang="ar" dir="rtl" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(26px * var(--ar))", color: "var(--gold-ink)" }}>
              {v.rank.ar}
            </div>
          </div>
          <div style={{ height: "8px", borderRadius: "8px", background: "var(--surface2)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: v.rank.w, background: "var(--gold)" }}></div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--ink2)" }}>
            <span>
              {v.xp}{" XP"}
            </span>
            <span>
              {v.rank.next}
            </span>
          </div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "22px", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ fontWeight: "700", fontSize: "15px" }}>
            {"Badges"}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "10px" }}>
            {(v.badges || []).map((b: any, $index: number) => (
              <React.Fragment key={$index}>
                <div style={{ borderRadius: "16px", padding: "12px 6px", background: "var(--surface2)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", opacity: b.op }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: b.bg, color: b.col, display: "grid", placeItems: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }}>
                      <circle cx="12" cy="8" r="6"></circle>
                      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
                    </svg>
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: "700", lineHeight: "1.2" }}>
                    {b.t}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--ink2)", lineHeight: "1.3" }}>
                    {b.d}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "22px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontWeight: "700", fontSize: "15px" }}>
            {"Certificats"}
          </div>
          {(v.certs || []).map((c: any, $index: number) => (
            <React.Fragment key={$index}>
              <button onClick={c.open} style={{ textAlign: "left", borderRadius: "14px", padding: "12px 14px", border: "1.5px solid var(--gold)", background: "var(--surface)", color: "var(--ink)", cursor: "pointer", display: "flex", justifyContent: "space-between", gap: "10px" }}>
                <span style={{ fontWeight: "600", fontSize: "14px" }}>
                  {"Niveau "}{c.n}{" · "}{c.t}
                </span>
                <span style={{ fontSize: "12px", color: "var(--ink2)" }}>
                  {c.date}
                </span>
              </button>
            </React.Fragment>
          ))}
          {v.noCerts ? (
            <>
              <div style={{ fontSize: "14px", color: "var(--ink2)", lineHeight: "1.5" }}>
                {"Réussis un test de fin de niveau avec 80 % ou plus pour obtenir un certificat."}
              </div>
            </>
          ) : null}
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "22px", padding: "6px 18px", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 0", display: "flex", flexDirection: "column", gap: "10px", borderBottom: "1px solid var(--line)" }}>
            <div style={{ fontWeight: "600", fontSize: "15px" }}>
              {"Objectif quotidien"}
            </div>
            <div style={{ display: "flex", gap: "4px", padding: "4px", background: "var(--surface2)", borderRadius: "12px" }}>
              {(v.st.goal || []).map((o: any, $index: number) => (
                <React.Fragment key={$index}>
                  <button onClick={o.pick} style={{ flex: "1", minHeight: "38px", border: "none", borderRadius: "9px", background: o.bg, color: o.col, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
                    {o.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div style={{ padding: "14px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", borderBottom: "1px solid var(--line)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <span style={{ fontWeight: "600", fontSize: "15px" }}>
                {"Heure du rappel"}
              </span>
              <span style={{ fontSize: "12px", color: "var(--ink2)" }}>
                {"Notifications actives une fois l'app installée (PWA)"}
              </span>
            </div>
            <input type="time" value={v.st.reminder} onChange={v.st.setReminder} style={{ minHeight: "40px", padding: "0 10px", borderRadius: "10px", border: "1px solid var(--line)", background: "var(--surface2)", color: "var(--ink)", fontFamily: "inherit", fontSize: "15px" }} />
          </div>
          <div style={{ padding: "14px 0", display: "flex", flexDirection: "column", gap: "10px", borderBottom: "1px solid var(--line)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: "600", fontSize: "15px" }}>
                {"Taille des caractères arabes"}
              </span>
              <span lang="ar" style={{ fontFamily: "'Noto Naskh Arabic',serif", fontSize: "calc(24px * var(--ar))", color: "var(--em)" }}>
                {"بِسْمِ"}
              </span>
            </div>
            <div style={{ display: "flex", gap: "4px", padding: "4px", background: "var(--surface2)", borderRadius: "12px" }}>
              {(v.st.size || []).map((o: any, $index: number) => (
                <React.Fragment key={$index}>
                  <button onClick={o.pick} style={{ flex: "1", minHeight: "38px", border: "none", borderRadius: "9px", background: o.bg, color: o.col, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
                    {o.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
          <button onClick={v.st.togglePh} style={{ padding: "14px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", border: "none", borderBottom: "1px solid var(--line)", background: "transparent", color: "var(--ink)", cursor: "pointer", textAlign: "left" }}>
            <span style={{ fontWeight: "600", fontSize: "15px" }}>
              {"Afficher la phonétique"}
            </span>
            <span style={{ width: "50px", height: "30px", borderRadius: "999px", background: v.st.phBg, display: "flex", alignItems: "center", padding: "3px", justifyContent: v.st.phJ, transition: "all .2s" }}>
              <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.2)" }}></span>
            </span>
          </button>
          <button onClick={v.st.toggleTr} style={{ padding: "14px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", border: "none", borderBottom: "1px solid var(--line)", background: "transparent", color: "var(--ink)", cursor: "pointer", textAlign: "left" }}>
            <span style={{ fontWeight: "600", fontSize: "15px" }}>
              {"Afficher les traductions"}
            </span>
            <span style={{ width: "50px", height: "30px", borderRadius: "999px", background: v.st.trBg, display: "flex", alignItems: "center", padding: "3px", justifyContent: v.st.trJ, transition: "all .2s" }}>
              <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.2)" }}></span>
            </span>
          </button>
          <div style={{ padding: "14px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", borderBottom: "1px solid var(--line)" }}>
            <span style={{ fontWeight: "600", fontSize: "15px" }}>
              {"Vitesse audio"}
            </span>
            <div style={{ display: "flex", gap: "4px", padding: "4px", background: "var(--surface2)", borderRadius: "12px" }}>
              {(v.st.speed || []).map((o: any, $index: number) => (
                <React.Fragment key={$index}>
                  <button onClick={o.pick} style={{ minHeight: "36px", padding: "0 12px", border: "none", borderRadius: "9px", background: o.bg, color: o.col, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
                    {o.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div style={{ padding: "14px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", borderBottom: "1px solid var(--line)" }}>
            <span style={{ fontWeight: "600", fontSize: "15px" }}>
              {"Thème"}
            </span>
            <div style={{ display: "flex", gap: "4px", padding: "4px", background: "var(--surface2)", borderRadius: "12px" }}>
              {(v.st.theme || []).map((o: any, $index: number) => (
                <React.Fragment key={$index}>
                  <button onClick={o.pick} style={{ minHeight: "36px", padding: "0 14px", border: "none", borderRadius: "9px", background: o.bg, color: o.col, fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
                    {o.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
          <button onClick={v.askReset} style={{ padding: "16px 0", border: "none", background: "transparent", color: "var(--bad)", fontWeight: "600", fontSize: "15px", cursor: "pointer", textAlign: "left" }}>
            {"Réinitialiser ma progression"}
          </button>
        </div>
        <AccountCard v={v} />
        <div style={{ background: "var(--hero)", borderRadius: "22px", padding: "20px", display: "flex", alignItems: "center", gap: "16px", color: "#FAF7F0" }}>
          <img src="/icons/iqra-icon.png" alt="Iqra" style={{ width: "64px", height: "64px", borderRadius: "16px", display: "block", flex: "none" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontWeight: "700", fontSize: "18px" }}>
              {"Iqra"}
            </span>
            <span style={{ fontSize: "14px" }}>
              {"Chaque lettre éclaire ton chemin"}
            </span>
            <span style={{ fontSize: "12px", color: "#FCC35C", fontWeight: "600", letterSpacing: ".02em" }}>
              {"Apprendre · Lire · Écrire · Comprendre"}
            </span>
          </div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "22px", padding: "18px", display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontWeight: "700", fontSize: "15px" }}>
            {"Sources et audio"}
          </div>
          <div style={{ fontSize: "13px", lineHeight: "1.55", color: "var(--ink2)" }}>
            {"Lettres, mots et phrases : voix arabe de synthèse de votre appareil (une voix native enregistrée nécessite des fichiers audio à ajouter). Coran : récitation de Mishary Rashid Alafasy (EveryAyah.com), texte selon la lecture Hafs, traduction de Muhammad Hamidullah. Les règles de Tajwid présentées sont une initiation : la récitation s'apprend auprès d'un enseignant qualifié."}
          </div>
        </div>
      </div>
    </>
  );
}
