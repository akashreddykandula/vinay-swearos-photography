/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string;
  readonly VITE_PHONE_NUMBER: string;
  readonly VITE_WHATSAPP_NUMBER: string;
  readonly VITE_GOOGLE_MAPS_URL: string;
  readonly VITE_GOOGLE_ANALYTICS_ID: string;
  readonly VITE_INSTAGRAM_URL: string;
  readonly VITE_FACEBOOK_URL: string;
  readonly VITE_YOUTUBE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
