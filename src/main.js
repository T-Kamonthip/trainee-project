import { createApp } from 'vue'
import './styles/main.scss'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

import InputNumber from 'primevue/inputnumber';
import Select from 'primevue/select';
import OrganizationChart from 'primevue/organizationchart';
import Button from 'primevue/button';
import ToggleSwitch from 'primevue/toggleswitch';
import Listbox from 'primevue/listbox';
import Rating from 'primevue/rating';
const app = createApp(App);
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});

app.component('InputNumber', InputNumber);
app.component('Select', Select);
app.component('OrganizationChart', OrganizationChart);
app.component('Button', Button);
app.component('ToggleSwitch', ToggleSwitch);
app.component('Listbox', Listbox);
app.component('Rating', Rating);

app.use(router);

app.mount('#app')