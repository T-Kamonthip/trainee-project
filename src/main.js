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
import Knob from "primevue/knob";
import InputPassword from "primevue/inputpassword";
import Skeleton from "primevue/skeleton";
import DataView from "primevue/dataview";
import Toolbar from "primevue/toolbar";

import Card from "primevue/card";
import Select from "primevue/select";
import OrganizationChart from "primevue/organizationchart";
import Button from "primevue/button";
import ToggleSwitch from "primevue/toggleswitch";
import Listbox from "primevue/listbox";
import Rating from "primevue/rating";
const app = createApp(App);
app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
});

app.component("InputNumber", InputNumber);
app.component("Select", Select);
app.component("OrganizationChart", OrganizationChart);
app.component("Button", Button);
app.component("ToggleSwitch", ToggleSwitch);
app.component("Listbox", Listbox);
app.component("Rating", Rating);
app.component("DataView", DataView);
app.component("Toolbar", Toolbar);
app.component("Card", Card);
app.component("InputText", InputText);
app.component("ConfirmDialog", ConfirmDialog);
app.component("Knob", Knob);
app.component("InputPassword", InputPassword);
app.component("Skeleton", Skeleton);
app.use(ConfirmationService);
app.use(ToastService);
app.use(router);

app.mount("#app");
