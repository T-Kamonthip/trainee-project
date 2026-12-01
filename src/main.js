import { createApp } from "vue";
import "./styles/main.scss";
import App from "./App.vue";
import router from "./router";

import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";

// Palm
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";
import ConfirmDialog from "primevue/confirmdialog";
import ConfirmationService from "primevue/confirmationservice";
import ToastService from "primevue/toastservice";
import Knob from 'primevue/knob';

import Card from "primevue/card";

const app = createApp(App);
app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
});

app.component("InputNumber", InputNumber);
// Palm
app.component("Card", Card);
app.component("InputText", InputText);
app.component("ConfirmDialog", ConfirmDialog);

app.use(ConfirmationService);
app.use(ToastService);
app.use(router);

app.mount("#app");
