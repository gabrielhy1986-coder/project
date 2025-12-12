
import LoginPage from '@/auth/pages/LoginPage.vue';
import Dashboard from '@/core/Dashboard.vue';
import Export from '@/export/Export.vue';
import Metrics from '@/metrics/Metrics.vue';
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
        path: "/myData",
        name: "myData",
        component: MyData
    },
    {
        path: "/settings",
        name: "settings",
        component: Settings
    },
    {
        path: "/metrics",
        name: "metrics",
        component: Metrics
    },
    {
        path: "/exportData",
        name: "exportData",
        component: Export
    }
  ]
});

export default router;