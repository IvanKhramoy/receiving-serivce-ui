interface ImportMetaEnv { // TS types for *.module.scss, *.svg, *.jpg
  readonly VITE_API_BASE_URL: string;
}

interface ImportMeta { // TS types for env-vars.
  readonly env: ImportMetaEnv;
}