// Écran de connexion / inscription / mot de passe oublié (Supabase Auth).
import React from 'react';

const input: React.CSSProperties = { minHeight: '52px', borderRadius: '14px', border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)', padding: '0 14px', fontSize: '16px', fontFamily: 'inherit', width: '100%' };
const label: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', fontWeight: 600 };
const link: React.CSSProperties = { border: 'none', background: 'transparent', color: 'var(--em)', fontWeight: 600, fontSize: '14px', cursor: 'pointer', padding: '8px 0', fontFamily: 'inherit' };

export default function Auth({ v }: { v: any }) {
  const a = v.au;
  return (
    <div style={{ padding: '16px 20px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={a.back} aria-label="Retour" style={{ width: '44px', height: '44px', borderRadius: '14px', border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }}><path d="m15 18-6-6 6-6"></path></svg>
        </button>
        <div style={{ fontSize: '14px', color: 'var(--ink2)', fontWeight: 500 }}>Compte</div>
      </div>
      <div style={{ background: 'var(--hero)', color: '#FAF7F0', borderRadius: '24px', padding: '22px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <img src="/icons/iqra-icon.png" alt="Iqra" style={{ width: '56px', height: '56px', borderRadius: '14px', flex: 'none' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ fontSize: '22px', fontWeight: 700 }}>{a.title}</div>
          <div style={{ fontSize: '14px', color: 'rgba(250,247,240,.82)', lineHeight: 1.4 }}>{a.sub}</div>
        </div>
      </div>
      <form onSubmit={a.submit} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '20px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {a.showEmail ? (
          <label style={label}>E-mail
            <input type="email" autoComplete="email" required value={a.email} onChange={a.setEmail} style={input} />
          </label>
        ) : null}
        {a.showPass ? (
          <label style={label}>Mot de passe
            <input type="password" autoComplete={a.isLogin ? 'current-password' : 'new-password'} required minLength={6} value={a.password} onChange={a.setPassword} style={input} />
          </label>
        ) : null}
        {a.err ? <div role="alert" style={{ fontSize: '14px', color: 'var(--bad)', background: 'var(--bad-soft)', borderRadius: '12px', padding: '10px 12px', lineHeight: 1.45 }}>{a.err}</div> : null}
        {a.msg ? <div role="status" style={{ fontSize: '14px', color: 'var(--em)', background: 'var(--ok-soft)', borderRadius: '12px', padding: '10px 12px', lineHeight: 1.45 }}>{a.msg}</div> : null}
        <button type="submit" disabled={a.busy} style={{ minHeight: '54px', borderRadius: '16px', border: 'none', background: 'var(--em)', color: '#fff', fontWeight: 700, fontSize: '16px', cursor: 'pointer', opacity: a.busy ? 0.6 : 1 }}>{a.btn}</button>
      </form>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {a.isLogin ? (
          <>
            <button onClick={a.toSignup} style={link}>Pas encore de compte ? Créer un compte</button>
            <button onClick={a.toReset} style={link}>Mot de passe oublié</button>
          </>
        ) : null}
        {a.isSignup || a.isReset ? <button onClick={a.toLogin} style={link}>J'ai déjà un compte : me connecter</button> : null}
      </div>
    </div>
  );
}
