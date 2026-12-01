import { createApp } from "vue";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource/barlow-condensed/900-italic.css";
import App from "./App.vue";
import { applyTheme, theme } from "./theme";

applyTheme(theme.value);
createApp(App).mount("#app");
