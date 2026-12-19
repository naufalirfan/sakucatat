import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sakucatat.app',
  appName: 'Catatan Keuangan - SakuCatat',
  webDir: 'www',
  backgroundColor: '#059669',
  android: {
    backgroundColor: '#059669',
    allowMixedContent: false,
  },
};

export default config;
