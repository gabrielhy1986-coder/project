import { createRouter, createWebHistory } from "vue-router";
import AuthService from "@/core/services/AuthService";

const routes = [
  {
    path: "/",
    redirect: "/login"
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/auth/pages/LoginPage.vue")
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: () => import("@/auth/pages/LoginPage.vue"),
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Guardia de navegación (sin tipos)
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !AuthService.isAuthenticated()) {
    next("/login");
  } else {
    next();
  }
});

export default router;
