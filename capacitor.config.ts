import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.neuroscience.app',
  appName: 'g.s-neuroscience',
  webDir: 'dist',
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      backgroundColor: '#ffffff', // Set your desired status bar color
      style: 'DARK'
    }
  }
};

export default config;
