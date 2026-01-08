
import LoginPage from '@/auth/pages/LoginPage.vue';
import Dashboard from '@/core/Dashboard.vue';
import Export from '@/export/Export.vue';
import Metrics from '@/metrics/Metrics.vue';
import CreateAlert from '@/notifications/CreateAlert.vue';
import ViewAlerts from '@/notifications/ViewAlerts.vue';
import AboutToClose from '@/schedule/AboutToClose.vue';
import AboutToStart from '@/schedule/AboutToStart.vue';
import ClosedSurvey from '@/schedule/ClosedSurvey.vue';
import ScheduleSurvey from '@/schedule/ScheduleSurvey.vue';
import StartedSurvey from '@/schedule/StartedSurvey.vue';
import DesignSurvey from '@/surveys/DesignSurvey.vue';
import SelectSurvey from '@/surveys/SelectSurvey.vue';
import CreateUser from '@/users/pages/CreateUser.vue';
import MyData from '@/users/pages/MyData.vue';
import SelectUser from '@/users/pages/SelectUser.vue';
import Settings from '@/users/pages/Settings.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
        path: "/",
        name: "home",
        component: LoginPage
    },
    {
        path: "/dashboard",
        name: "dashboard",
        component: Dashboard
    },
    {
        path: "/createUser",
        name: "createUser",
        component: CreateUser
    },
    {
        path: "/selectUser",
        name: "selectUser",
        component: SelectUser
    },
    {
        path: "/selectSurvey",
        name: "selectSurvey",
        component: SelectSurvey
    },
    {
        path: "/designSurvey",
        name: "designSurvey",
        component: DesignSurvey
    },
    {
        path: "/metrics",
        name: "metrics",
        component: Metrics
    },
    {
      path: "/scheduleSurvey",
      name: "scheduleSurvey",
      component: ScheduleSurvey
    },
    {
      path: "/aboutToStart",
      name: "aboutToStart",
      component: AboutToStart
    },
    {
      path: "/startedSurvey",
      name: "startedSurvey",
      component: StartedSurvey
    },
    {
      path: "/aboutToClose",
      name: "aboutToClose",
      component: AboutToClose
    },
    {
      path: "/closedSurvey",
      name: "closedSurvey",
      component: ClosedSurvey
    },
    {
      path: "/createAlert",
      name: "createAlert",
      component: CreateAlert
    },
    {
      path: "/viewAlerts",
      name: "viewAlerts",
      component: ViewAlerts
    },
    {
        path: "/exportData",
        name: "exportData",
        component: Export
    },
    {
        path: "/myData",
        name: "myData",
        component: MyData
    },
    {
        path: "/settings",
        name: "settings",
        component: Settings
    }
  ]
});

export default router;