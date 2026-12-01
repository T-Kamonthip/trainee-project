import { createApp } from 'vue'
import './styles/main.scss'
import App from './App.vue'

import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

import InputNumber from 'primevue/inputnumber';

const app = createApp(App);
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});

app.component('InputNumber', InputNumber);

app.mount('#app')