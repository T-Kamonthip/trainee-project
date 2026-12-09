import { createApp } from "vue";
import "primeicons/primeicons.css";
import "./styles/main.scss";
import App from "./App.vue";
import router from "./router";
import ToggleButton from "primevue/togglebutton";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import Divider from "primevue/divider";
import Panel from "primevue/panel";
import Tabs from "primevue/tabs";
import TabList from "primevue/tablist";
import Tab from "primevue/tab";
import TabPanels from "primevue/tabpanels";
import TabPanel from "primevue/tabpanel";
import Drawer from "primevue/drawer";
// Palm
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";
import ConfirmDialog from "primevue/confirmdialog";
import ConfirmationService from "primevue/confirmationservice";
import ToastService from "primevue/toastservice";
import Toast from "primevue/toast";
import Knob from "primevue/knob";
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Dialog from "primevue/dialog";
import Textarea from "primevue/textarea";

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
app.component("ButtonText", Button);
app.component("ToggleSwitch", ToggleSwitch);
app.component("Listbox", Listbox);
app.component("Rating", Rating);
app.component("ToggleButton", ToggleButton);
app.component("Divider", Divider);
app.component("Panel", Panel);
app.component("Tabs", Tabs);
app.component("TabList", TabList);
app.component("Tab", Tab);
app.component("TabPanels", TabPanels);
app.component("TabPanel", TabPanel);
app.component("Drawer", Drawer);
app.component("Knob", Knob);
app.component("Card", Card);
app.component("InputText", InputText);
app.component("ConfirmDialog", ConfirmDialog);
app.component("Dialog", Dialog);
app.component("Textarea", Textarea);
app.component("Toast", Toast);

app.component("DataTable", DataTable);
app.component("Column", Column);

app.use(ConfirmationService);
app.use(ToastService);
app.use(router);

app.mount("#app");
