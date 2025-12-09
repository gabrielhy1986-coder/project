import { createApp } from 'vue'
import App from './App.vue'
import './assets/index.css'

import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

import { faBars, faCirclePause } from "@fortawesome/free-solid-svg-icons";
import { faUser, faCircleUser } from "@fortawesome/free-regular-svg-icons";

library.add(faBars, faUser, faCircleUser, faCirclePause);

const app = createApp(App);

app.component("FontAwesomeIcon", FontAwesomeIcon);
app.mount('#app');
