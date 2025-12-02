import { createApp } from 'vue'
import App from './App.vue'

import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { faCircleUser } from "@fortawesome/free-regular-svg-icons";

library.add(faBars, faUser, faCircleUser);

const app = createApp(App);

app.component("FontAwesomeIcon", FontAwesomeIcon);

createApp(App).mount('#app')
