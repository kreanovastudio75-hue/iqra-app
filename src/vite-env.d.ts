/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />
import 'react';

declare global {
  interface ImportMetaEnv {
    readonly VITE_SUPABASE_URL?: string;
    readonly VITE_SUPABASE_ANON_KEY?: string;
  }
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

declare module 'react' {
  interface CSSProperties {
    textWrap?: string;
  }
}
