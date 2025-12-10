import { createApp } from 'vue'
import App from './App.vue'
import './assets/index.css'

import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

import { faBars, faPencil } from "@fortawesome/free-solid-svg-icons";
import { faUser, faCircleUser, faTrashCan, faStar } from "@fortawesome/free-regular-svg-icons";

library.add(faBars, faUser, faCircleUser, faTrashCan, faPencil, faStar);

const app = createApp(App);

app.component("FontAwesomeIcon", FontAwesomeIcon);
app.mount('#app');
