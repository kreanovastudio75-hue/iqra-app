// Carte « Compte et synchronisation » du Profil (même style que les autres cartes).
import React from 'react';

const card: React.CSSProperties = { background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '22px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' };
const note: React.CSSProperties = { fontSize: '14px', color: 'var(--ink2)', lineHeight: 1.5 };
const btn2: React.CSSProperties = { minHeight: '48px', borderRadius: '14px', border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: '15px', cursor: 'pointer' };
const btn1: React.CSSProperties = { ...btn2, border: 'none', background: 'var(--em)', color: '#fff', fontWeight: 700 };

export default function AccountCard({ v }: { v: any }) {
  const a = v.acct;
  return (
    <div style={card}>
      <div style={{ fontWeight: 700, fontSize: '15px' }}>Compte et synchronisation</div>
      {a.off ? (
        <div style={note}>Mode local : la progression est enregistrée sur cet appareil uniquement.</div>
      ) : null}
      {a.guest ? (
        <>
          <div style={note}>Crée un compte pour sauvegarder ta progression et la retrouver sur tous tes appareils.</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '10px' }}>
            <button onClick={a.login} style={btn2}>Se connecter</button>
            <button onClick={a.signup} style={btn1}>Créer un compte</button>
          </div>
        </>
      ) : null}
      {a.logged ? (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontWeight: 600, fontSize: '15px', wordBreak: 'break-all' }}>{a.email}</span>
            <span style={{ fontSize: '13px', color: 'var(--ink2)' }}>{a.sync}</span>
          </div>
          <button onClick={a.logout} style={{ ...btn2, color: 'var(--bad)' }}>Se déconnecter</button>
        </>
      ) : null}
    </div>
  );
}
