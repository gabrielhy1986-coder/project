import { createApp } from 'vue'
import App from './App.vue'
import './assets/index.css'
import router from './router';

import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

import { faBars, 
    faFileLines, 
    faCirclePause, 
    faCircleCheck, 
    faCircleXmark, 
    faPencil, 
    faFileCirclePlus
} from "@fortawesome/free-solid-svg-icons";

import { faUser, faCircleUser,faTrashCan, faStar } from "@fortawesome/free-regular-svg-icons";

library.add(
    faBars, 
    faUser, 
    faFileLines, 
    faCirclePause, 
    faCircleCheck, 
    faCircleXmark, 
    faCircleUser, 
    faTrashCan, 
    faPencil, 
    faStar,
    faFileCirclePlus
);

const app = createApp(App);

app.component("FontAwesomeIcon", FontAwesomeIcon);
app.use(router);
app.mount('#app');
