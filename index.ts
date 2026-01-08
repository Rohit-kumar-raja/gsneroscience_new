import { createApp } from 'vue';
import App from './App.vue';
import router from './router.ts';
import { App as CapicitorApp } from '@capacitor/app';
import './index.css';

const app = createApp(App);
app.use(router);
app.mount('#app');



CapicitorApp.addListener('backButton', ({ canGoBack }) => {
  if (canGoBack) {
    window.history.back();
  } else {
    App.exitApp();
  }
});
