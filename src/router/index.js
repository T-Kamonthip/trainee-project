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
            component: () => import('../views/chart.vue')
        }
  ],
});


export default router;
