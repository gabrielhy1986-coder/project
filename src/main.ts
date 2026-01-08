import { createApp } from 'vue';
import App from './App.vue';
import './assets/index.css';
import router from './router';
import { createPinia } from 'pinia'; 
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

import { faBars,
    faUserGroup,
    faChartSimple,
    faDownload,
    faWrench,
    faListUl,
    faArrowRightFromBracket, 
    faFileLines, 
    faCirclePause, 
    faCircleCheck, 
    faCircleXmark, 
    faPencil, 
    faFileCirclePlus
} from "@fortawesome/free-solid-svg-icons";

import { faClipboard, faBell, faCalendar, faUser, faCircleUser,faTrashCan, faStar } from "@fortawesome/free-regular-svg-icons";

library.add(
    faBars,
    faUserGroup,
    faClipboard,
    faChartSimple,
    faCalendar,
    faBell,
    faDownload,
    faWrench,
    faListUl,
    faArrowRightFromBracket, 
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
const pinia = createPinia();


app.component("FontAwesomeIcon", FontAwesomeIcon);
app.use(router);
app.use(pinia); 
app.mount('#app');
