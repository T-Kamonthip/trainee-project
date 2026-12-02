import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/home",
      name: "Home",
      component: () => import("../views/main-vue.vue"),
    },
    {
      path: "/example",
      name: "Example",
      component: () => import("../views/example.vue"),
    },
    {
      path: "/palm",
      name: "Palm",
      component: () => import("../views/Palm/palm.vue"),
    },
    {
            path: '/chart',
            name: 'chart',
            component: () => import('../views/chart/chart.vue')
    },
    {
            path: '/login_c',
            name: 'login',
            component: () => import('../views/chart/login_c.vue')
    },{
            path:  '/drawer',
            name: 'drawer',
            component: () => import('../views/chart/drawer.vue')
    }
  ],
});


export default router;
