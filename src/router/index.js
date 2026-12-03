import { createRouter, createWebHistory } from "vue-router";
import emptyLayout from "../component/layout/emptyLayout.vue";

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

    // Palm
    {
      path: "/login",
      name: "Login",
      component: () => import("../views/Palm/login.vue"),
      meta: { title: "เข้าสู่ระบบ" },
    },
    {
      path: "/product",
      name: "Product",
      component: () => import("../views/Palm/product.vue"),
      meta: { title: "หน้าแรก" },
    },
    {
      path: "/shopping",
      name: "shopping",
      component: () => import("../views/Palm/shoppingCart.vue"),
      meta: { title: "ตะกร้าสินค้า" },
    },
    {
      path: "/about",
      name: "About",
      component: () => import("../views/Palm/aboutme.vue"),
      meta: { title: "เกี่ยวกับเรา" },
    },

    // Chart
    {
      path: "/chart",
      component: emptyLayout,
      children: [
        {
          path: "",
          name: "chart",
          component: () => import("../views/chart/chart.vue"),
        },
        {
          path: "ex1",
          name: "ex1",
          component: () => import("../views/chart/Ex1/numbermom.vue"),
        },
      ],
    },
    {
      path: "/login_c",
      name: "login",
      component: () => import("../views/chart/login_c.vue"),
    },
    {
      path: "/drawer",
      name: "drawer",
      component: () => import("../views/chart/drawer.vue"),
    },
  ],
});

router.afterEach((to) => {
  document.title = `${to.meta.title || "หน้าแรก"} | Gaming Store`;
});

export default router;
